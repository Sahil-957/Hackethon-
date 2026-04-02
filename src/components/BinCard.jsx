import { memo } from "react";
import { AlertTriangle, FlaskConical, Trash2 } from "lucide-react";

function getLevelColor(level) {
  if (level > 80) return "bg-rose-500";
  if (level >= 50) return "bg-amber-400";
  return "bg-emerald-500";
}

function getBadge(level) {
  if (level > 80) return "Critical";
  if (level >= 50) return "Warning";
  return "Healthy";
}

function BinCardComponent({ binId, metrics, selected, onSelect }) {
  const isFull = metrics.level > 80;
  const gasAlert = metrics.gas >= 80;

  return (
    <button
      type="button"
      onClick={onSelect}
      className={`panel w-full p-5 text-left transition duration-300 hover:-translate-y-1 ${
        selected ? "ring-2 ring-emerald-400/70" : "ring-1 ring-transparent"
      } ${isFull ? "animate-alert-flash" : ""}`}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">
            {binId.replace("bin", "Bin ")}
          </p>
          <h3 className="mt-2 font-display text-2xl font-bold text-slate-950 dark:text-white">Live sensor data</h3>
        </div>
        <div className="rounded-2xl bg-slate-900/5 p-3 dark:bg-white/5">
          <Trash2 size={22} className="text-emerald-500" />
        </div>
      </div>

      <div className="mt-6">
        <div className="flex items-center justify-between text-sm">
          <span className="text-slate-500 dark:text-slate-400">Fill level</span>
          <span className="font-semibold text-slate-900 dark:text-white">{metrics.level}%</span>
        </div>
        <div className="mt-2 h-3 overflow-hidden rounded-full bg-slate-200/80 dark:bg-slate-800">
          <div
            className={`h-full rounded-full transition-all duration-700 ${getLevelColor(metrics.level)}`}
            style={{ width: `${Math.min(metrics.level, 100)}%` }}
          />
        </div>
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <div className="rounded-2xl bg-slate-900/5 p-4 dark:bg-white/5">
          <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
            <FlaskConical size={16} />
            Gas level
          </div>
          <p className={`mt-2 font-display text-2xl font-bold ${gasAlert ? "text-rose-500" : "text-slate-950 dark:text-white"}`}>
            {metrics.gas}
          </p>
        </div>
        <div className="rounded-2xl bg-slate-900/5 p-4 dark:bg-white/5">
          <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
            <AlertTriangle size={16} />
            Status
          </div>
          <p className={`mt-2 font-display text-2xl font-bold ${isFull || gasAlert ? "text-rose-500" : "text-emerald-500"}`}>
            {gasAlert ? "Gas Detected" : getBadge(metrics.level)}
          </p>
        </div>
      </div>
    </button>
  );
}

export default memo(BinCardComponent);
