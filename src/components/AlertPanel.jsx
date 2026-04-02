import { AlertTriangle, Siren } from "lucide-react";

export default function AlertPanel({ alerts }) {
  return (
    <section className="panel p-5">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Alerts</p>
          <h2 className="mt-1 font-display text-2xl font-bold text-slate-950 dark:text-white">Live alert panel</h2>
        </div>
        <Siren size={22} className="text-rose-500" />
      </div>

      <div className="mt-6 space-y-3">
        {alerts.length === 0 ? (
          <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/10 p-5 text-sm text-emerald-600 dark:text-emerald-300">
            No active alerts. All bins are currently in a safe range.
          </div>
        ) : (
          alerts.map((alert) => (
            <div
              key={alert.id}
              className="animate-slide-up rounded-2xl border border-rose-500/20 bg-rose-500/10 p-4 text-rose-600 dark:text-rose-300"
            >
              <div className="flex items-start gap-3">
                <AlertTriangle size={18} className="mt-0.5 shrink-0" />
                <div>
                  <p className="font-semibold">
                    {alert.binId.replace("bin", "Bin ")} · {alert.title}
                  </p>
                  <p className="mt-1 text-sm opacity-90">{alert.message}</p>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </section>
  );
}
