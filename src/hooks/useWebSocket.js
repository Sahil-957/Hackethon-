import { useEffect, useMemo, useRef, useState } from "react";

const SOCKET_URL = "ws://localhost:8080";
const MAX_POINTS = 30;
const MAX_BACKOFF = 10000;

function buildAlerts(bins) {
  return Object.entries(bins).flatMap(([binId, values]) => {
    const nextAlerts = [];

    if (values.level > 80) {
      nextAlerts.push({
        id: `${binId}-full`,
        binId,
        title: "Bin Full",
        message: `${binId.replace("bin", "Bin ")} is above 80% capacity.`,
      });
    }

    if (values.gas >= 80) {
      nextAlerts.push({
        id: `${binId}-gas`,
        binId,
        title: "Gas Detected",
        message: `${binId.replace("bin", "Bin ")} reported unsafe gas levels.`,
      });
    }

    return nextAlerts;
  });
}

function appendHistory(currentHistory, payload, timestamp) {
  const nextHistory = { ...currentHistory };

  Object.entries(payload).forEach(([binId, values]) => {
    const existing = nextHistory[binId] ?? [];
    nextHistory[binId] = [...existing, { timestamp, ...values }].slice(-MAX_POINTS);
  });

  return nextHistory;
}

export function useWebSocket(url = SOCKET_URL) {
  const [state, setState] = useState({
    bins: {},
    history: {},
    alerts: [],
    connectionStatus: "connecting",
    lastUpdated: null,
  });

  const socketRef = useRef(null);
  const reconnectTimerRef = useRef(null);
  const retryRef = useRef(0);

  useEffect(() => {
    let active = true;

    const clearReconnect = () => {
      if (reconnectTimerRef.current) {
        window.clearTimeout(reconnectTimerRef.current);
        reconnectTimerRef.current = null;
      }
    };

    const connect = () => {
      if (!active) {
        return;
      }

      clearReconnect();
      setState((current) => ({
        ...current,
        connectionStatus: retryRef.current > 0 ? "reconnecting" : "connecting",
      }));

      const socket = new WebSocket(url);
      socketRef.current = socket;

      socket.onopen = () => {
        retryRef.current = 0;
        setState((current) => ({
          ...current,
          connectionStatus: "connected",
        }));
      };

      socket.onmessage = (event) => {
        try {
          const payload = JSON.parse(event.data);
          const timestamp = new Date();

          setState((current) => {
            const bins = { ...current.bins, ...payload };
            return {
              ...current,
              bins,
              history: appendHistory(current.history, payload, timestamp),
              alerts: buildAlerts(bins),
              lastUpdated: timestamp,
            };
          });
        } catch {
          setState((current) => ({
            ...current,
            connectionStatus: "error",
          }));
        }
      };

      socket.onclose = () => {
        if (!active) {
          return;
        }

        retryRef.current += 1;
        setState((current) => ({
          ...current,
          connectionStatus: "disconnected",
        }));

        const timeout = Math.min(1000 * 2 ** (retryRef.current - 1), MAX_BACKOFF);
        reconnectTimerRef.current = window.setTimeout(connect, timeout);
      };
    };

    connect();

    return () => {
      active = false;
      clearReconnect();
      socketRef.current?.close();
    };
  }, [url]);

  return useMemo(
    () => ({
      ...state,
      totalBins: Object.keys(state.bins).length,
    }),
    [state],
  );
}
