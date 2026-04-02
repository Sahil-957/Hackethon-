import { useEffect, useMemo, useState } from "react";
import { Activity, MoonStar, SunMedium, Trash2, Wifi, WifiOff } from "lucide-react";
import AlertPanel from "./components/AlertPanel";
import BinCard from "./components/BinCard";
import ChartPanel from "./components/ChartPanel";
import { useWebSocket } from "./hooks/useWebSocket";

function formatTime(timestamp) {
  if (!timestamp) {
    return "Waiting for live data";
  }

  return new Intl.DateTimeFormat("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  }).format(timestamp);
}

function useThemeMode() {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem("waste-dashboard-theme");
    if (saved) {
      return saved === "dark";
    }

    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
    localStorage.setItem("waste-dashboard-theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  return [darkMode, setDarkMode];
}

function Header({ connectionStatus, lastUpdated, darkMode, toggleDarkMode }) {
  const connected = connectionStatus === "connected";

  return (
    <header className="panel p-6 sm:p-8">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/10 px-3 py-1 text-sm font-semibold text-emerald-600 dark:text-emerald-300">
            <Trash2 size={16} />
            Smart Waste Management Dashboard
          </div>
          <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-5xl">
            Real-time monitoring for every connected dustbin.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600 dark:text-slate-300">
            Live fill level tracking, gas alerts, and per-bin charts powered directly by WebSocket updates.
          </p>
        </div>

        <button
          type="button"
          onClick={toggleDarkMode}
          className="inline-flex items-center justify-center gap-2 self-start rounded-full border border-white/60 bg-white/70 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:-translate-y-0.5 dark:border-white/10 dark:bg-white/5 dark:text-slate-200"
        >
          {darkMode ? <SunMedium size={16} /> : <MoonStar size={16} />}
          {darkMode ? "Light mode" : "Dark mode"}
        </button>
      </div>

      <div className="mt-8 grid gap-3 border-t border-slate-200/70 pt-6 text-sm text-slate-600 dark:border-white/10 dark:text-slate-300 md:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-2xl bg-slate-900/5 px-4 py-3 dark:bg-white/5">
          <div className="flex items-center gap-2 font-semibold">
            {connected ? <Wifi size={16} className="text-emerald-500" /> : <WifiOff size={16} className="text-rose-500" />}
            {connected ? "Connected" : connectionStatus}
          </div>
          <p className="mt-1 text-slate-500 dark:text-slate-400">Socket: `ws://localhost:8080`</p>
        </div>

        <div className="rounded-2xl bg-slate-900/5 px-4 py-3 dark:bg-white/5">
          <div className="flex items-center gap-2 font-semibold">
            <Activity size={16} className="text-sky-500" />
            Last updated
          </div>
          <p className="mt-1 text-slate-500 dark:text-slate-400">{formatTime(lastUpdated)}</p>
        </div>
      </div>
    </header>
  );
}

function StatCard({ label, value, hint }) {
  return (
    <div className="panel p-5">
      <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{label}</p>
      <p className="mt-3 font-display text-3xl font-bold text-slate-950 dark:text-white">{value}</p>
      <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{hint}</p>
    </div>
  );
}

export default function App() {
  const [darkMode, setDarkMode] = useThemeMode();
  const { bins, history, alerts, connectionStatus, lastUpdated, totalBins } = useWebSocket();
  const [selectedBin, setSelectedBin] = useState("");

  const entries = useMemo(() => Object.entries(bins), [bins]);

  useEffect(() => {
    if (!entries.length) {
      setSelectedBin("");
      return;
    }

    if (!selectedBin || !bins[selectedBin]) {
      setSelectedBin(entries[0][0]);
    }
  }, [bins, entries, selectedBin]);

  const fullBins = useMemo(() => entries.filter(([, value]) => value.level > 80).length, [entries]);
  const unsafeBins = useMemo(() => entries.filter(([, value]) => value.gas >= 80).length, [entries]);

  return (
    <main className="min-h-screen px-4 py-6 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <Header
          connectionStatus={connectionStatus}
          lastUpdated={lastUpdated}
          darkMode={darkMode}
          toggleDarkMode={() => setDarkMode((current) => !current)}
        />

        <section className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard label="Total bins" value={totalBins} hint="All connected smart bins in the live stream." />
          <StatCard label="Full bins" value={fullBins} hint="Bins above 80% fill level." />
          <StatCard label="Gas alerts" value={unsafeBins} hint="Bins with unsafe gas readings." />
          <StatCard label="Active alerts" value={alerts.length} hint="Live alert feed updates instantly." />
        </section>

        <section className="mt-6">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Live bins</p>
              <h2 className="mt-1 font-display text-2xl font-bold text-slate-950 dark:text-white">Smart bin cards</h2>
            </div>
          </div>

          {entries.length === 0 ? (
            <div className="panel flex min-h-[220px] items-center justify-center p-6 text-center text-slate-500 dark:text-slate-400">
              Waiting for data from `ws://localhost:8080`.
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              {entries.map(([binId, metrics]) => (
                <BinCard
                  key={binId}
                  binId={binId}
                  metrics={metrics}
                  selected={selectedBin === binId}
                  onSelect={() => setSelectedBin(binId)}
                />
              ))}
            </div>
          )}
        </section>

        <section className="mt-6 grid gap-4 xl:grid-cols-[1.5fr_0.9fr]">
          <ChartPanel
            history={history}
            bins={bins}
            selectedBin={selectedBin}
            onSelectBin={setSelectedBin}
          />
          <AlertPanel alerts={alerts} />
        </section>
      </div>
    </main>
  );
}
