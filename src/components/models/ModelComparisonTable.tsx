import { MODEL_METRICS } from "../../data/model";
import { Trophy, Zap, Clock, Target, Gauge, Layers } from "lucide-react";

const metricConfig = [
  { key: "r2", label: "R² Score", icon: Target, suffix: "", higher: true, decimals: 3, color: "text-indigo-600" },
  { key: "rmse", label: "RMSE", icon: Gauge, suffix: "", higher: false, decimals: 3, color: "text-rose-600" },
  { key: "mae", label: "MAE", icon: Zap, suffix: "", higher: false, decimals: 3, color: "text-amber-600" },
  { key: "mape", label: "MAPE", icon: Layers, suffix: "%", higher: false, decimals: 1, color: "text-violet-600" },
  { key: "cvScore", label: "CV Score", icon: Target, suffix: "", higher: true, decimals: 3, color: "text-emerald-600" },
  { key: "trainingTime", label: "Train Time", icon: Clock, suffix: "s", higher: false, decimals: 2, color: "text-sky-600" },
];

export default function ModelComparisonTable() {
  // Sort by R² descending
  const sorted = [...MODEL_METRICS].sort((a, b) => b.r2 - a.r2);

  const getBestValue = (key: string) => {
    const config = metricConfig.find(m => m.key === key);
    if (!config) return 0;
    const values = MODEL_METRICS.map(m => m[key as keyof typeof m] as number);
    return config.higher ? Math.max(...values) : Math.min(...values);
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-xs">
        <thead>
          <tr className="border-b border-slate-200">
            <th className="p-3 text-left text-[10px] font-semibold uppercase tracking-wider text-slate-400">
              Model
            </th>
            {metricConfig.map(({ key, label }) => (
              <th
                key={key}
                className="p-3 text-center text-[10px] font-semibold uppercase tracking-wider text-slate-400"
              >
                {label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {sorted.map((model, index) => (
            <tr
              key={model.name}
              className={`border-b border-slate-100 transition-colors hover:bg-slate-50 ${
                index === 0 ? "bg-indigo-50/50" : ""
              }`}
            >
              <td className="p-3">
                <div className="flex items-center gap-2">
                  {index === 0 && <Trophy className="h-3.5 w-3.5 text-amber-500" />}
                  <div
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: model.color }}
                  />
                  <span className={`text-xs font-semibold ${index === 0 ? "text-indigo-700" : "text-slate-700"}`}>
                    {model.name}
                  </span>
                  {index === 0 && (
                    <span className="rounded-full bg-amber-100 px-1.5 py-0.5 text-[9px] font-semibold text-amber-700">
                      BEST
                    </span>
                  )}
                </div>
              </td>
              {metricConfig.map(({ key, suffix, decimals, higher }) => {
                const value = model[key as keyof typeof model] as number;
                const best = getBestValue(key);
                const isBest = higher ? value >= best : value <= best;
                return (
                  <td key={key} className="p-3 text-center">
                    <span
                      className={`font-semibold ${
                        isBest ? "text-emerald-600" : "text-slate-600"
                      }`}
                    >
                      {value.toFixed(decimals)}{suffix}
                    </span>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
