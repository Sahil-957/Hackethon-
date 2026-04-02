import {
  CategoryScale,
  Chart as ChartJS,
  Filler,
  Legend,
  LineElement,
  LinearScale,
  PointElement,
  Tooltip,
} from "chart.js";
import { Line } from "react-chartjs-2";
import { useMemo } from "react";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend, Filler);

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  interaction: {
    mode: "index",
    intersect: false,
  },
  plugins: {
    legend: {
      labels: {
        usePointStyle: true,
        color: "#94a3b8",
      },
    },
  },
  scales: {
    x: {
      ticks: {
        color: "#94a3b8",
      },
      grid: {
        display: false,
      },
    },
    y: {
      min: 0,
      max: 140,
      ticks: {
        color: "#94a3b8",
      },
      grid: {
        color: "rgba(148, 163, 184, 0.12)",
      },
    },
  },
};

export default function ChartPanel({ history, bins, selectedBin, onSelectBin }) {
  const binIds = Object.keys(history);
  const activeBin = history[selectedBin] ? selectedBin : binIds[0] ?? "";
  const activeSeries = history[activeBin] ?? [];
  const activeMetrics = activeBin ? bins[activeBin] : null;

  const chartData = useMemo(() => {
    return {
      labels: activeSeries.map((entry) =>
        new Intl.DateTimeFormat("en-IN", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        }).format(entry.timestamp),
      ),
      datasets: [
        {
          label: "Fill level",
          data: activeSeries.map((entry) => entry.level),
          borderColor: "#10b981",
          backgroundColor: "rgba(16, 185, 129, 0.16)",
          fill: true,
          borderWidth: 3,
          tension: 0.35,
          pointRadius: 0,
        },
        {
          label: "Gas level",
          data: activeSeries.map((entry) => entry.gas),
          borderColor: "#f43f5e",
          backgroundColor: "rgba(244, 63, 94, 0.10)",
          fill: true,
          borderWidth: 3,
          tension: 0.35,
          pointRadius: 0,
        },
      ],
    };
  }, [activeSeries]);

  return (
    <section className="panel p-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Charts</p>
          <h2 className="mt-1 font-display text-2xl font-bold text-slate-950 dark:text-white">Selected bin trend</h2>
        </div>

        <div className="inline-flex w-full items-center rounded-2xl border border-slate-200/80 bg-white/70 p-1 dark:border-white/10 dark:bg-white/5 sm:w-auto">
          {binIds.map((binId) => (
            <button
              key={binId}
              type="button"
              onClick={() => onSelectBin(binId)}
              className={`flex-1 rounded-[14px] px-4 py-2 text-sm font-semibold transition sm:flex-none ${
                activeBin === binId
                  ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900"
                  : "text-slate-500 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
              }`}
            >
              {binId}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        <div className="rounded-2xl bg-slate-900/5 p-4 dark:bg-white/5">
          <p className="text-sm text-slate-500 dark:text-slate-400">Bin ID</p>
          <p className="mt-2 font-display text-2xl font-bold text-slate-950 dark:text-white">
            {activeBin ? activeBin.replace("bin", "Bin ") : "--"}
          </p>
        </div>
        <div className="rounded-2xl bg-slate-900/5 p-4 dark:bg-white/5">
          <p className="text-sm text-slate-500 dark:text-slate-400">Current fill</p>
          <p className="mt-2 font-display text-2xl font-bold text-slate-950 dark:text-white">
            {activeMetrics ? `${activeMetrics.level}%` : "--"}
          </p>
        </div>
        <div className="rounded-2xl bg-slate-900/5 p-4 dark:bg-white/5">
          <p className="text-sm text-slate-500 dark:text-slate-400">Current gas</p>
          <p className="mt-2 font-display text-2xl font-bold text-slate-950 dark:text-white">
            {activeMetrics ? activeMetrics.gas : "--"}
          </p>
        </div>
      </div>

      <div className="mt-6 h-[320px]">
        {activeSeries.length > 0 ? (
          <Line data={chartData} options={chartOptions} />
        ) : (
          <div className="flex h-full items-center justify-center rounded-2xl border border-dashed border-slate-300 text-sm text-slate-500 dark:border-slate-700 dark:text-slate-400">
            Waiting for enough live data to draw charts.
          </div>
        )}
      </div>
    </section>
  );
}
