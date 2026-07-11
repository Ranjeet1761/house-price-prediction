import { CORRELATION_DATA } from "../../data/bostonData";

export default function CorrelationHeatmap() {
  const metrics = ["price", "rm", "age", "lstat", "tax"];

  const getColor = (value: number) => {
    const abs = Math.abs(value);
    if (value > 0) {
      if (abs > 0.7) return "bg-indigo-600 text-white";
      if (abs > 0.5) return "bg-indigo-500 text-white";
      if (abs > 0.3) return "bg-indigo-400 text-white";
      if (abs > 0.1) return "bg-indigo-200 text-indigo-800";
      return "bg-indigo-100 text-indigo-600";
    } else if (value < 0) {
      if (abs > 0.7) return "bg-rose-600 text-white";
      if (abs > 0.5) return "bg-rose-500 text-white";
      if (abs > 0.3) return "bg-rose-400 text-white";
      if (abs > 0.1) return "bg-rose-200 text-rose-800";
      return "bg-rose-100 text-rose-600";
    }
    return "bg-slate-100 text-slate-400";
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[400px] text-xs">
        <thead>
          <tr>
            <th className="p-2 text-left text-[10px] font-semibold uppercase tracking-wider text-slate-400">
              Feature
            </th>
            {metrics.map((m) => (
              <th
                key={m}
                className="p-2 text-center text-[10px] font-semibold uppercase tracking-wider text-slate-400"
              >
                {m === "price" ? "Price" : m === "rm" ? "Rooms" : m === "age" ? "Age" : m === "lstat" ? "LSTAT" : "Tax"}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {CORRELATION_DATA.map((row) => (
            <tr key={row.feature}>
              <td className="p-2 text-left text-[11px] font-medium text-slate-600">
                {row.feature}
              </td>
              {metrics.map((m) => {
                const val = row[m as keyof typeof row] as number;
                return (
                  <td key={m} className="p-1">
                    <div
                      className={`flex items-center justify-center rounded-md px-2 py-1.5 text-center text-[11px] font-semibold transition-all ${getColor(val)}`}
                      title={`${row.feature} vs ${m}: ${val.toFixed(2)}`}
                    >
                      {val.toFixed(2)}
                    </div>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
      <div className="mt-3 flex items-center justify-center gap-4 text-[10px] text-slate-400">
        <div className="flex items-center gap-1.5">
          <span className="inline-block h-3 w-3 rounded-sm bg-rose-500" />
          <span>Negative Correlation</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="inline-block h-3 w-3 rounded-sm bg-indigo-500" />
          <span>Positive Correlation</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="inline-block h-3 w-3 rounded-sm bg-slate-200" />
          <span>Weak</span>
        </div>
      </div>
    </div>
  );
}
