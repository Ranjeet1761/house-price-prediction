import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Legend
} from "recharts";
import { MODEL_METRICS } from "../../data/model";

export default function ModelComparisonChart() {
  const data = MODEL_METRICS.map(m => ({
    name: m.name.split(" ")[0],
    R2: +(m.r2 * 100).toFixed(1),
    RMSE: +(m.rmse).toFixed(1),
    MAE: +(m.mae).toFixed(1),
    fill: m.color
  }));

  return (
    <ResponsiveContainer width="100%" height={400}>
      <BarChart data={data} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
        <XAxis
          dataKey="name"
          tick={{ fontSize: 10, fill: "#94a3b8" }}
          tickLine={false}
          axisLine={{ stroke: "#e2e8f0" }}
        />
        <YAxis
          yAxisId="left"
          tick={{ fontSize: 10, fill: "#94a3b8" }}
          tickLine={false}
          axisLine={{ stroke: "#e2e8f0" }}
          domain={[0, 100]}
          tickFormatter={(v) => `${v}%`}
        />
        <YAxis
          yAxisId="right"
          orientation="right"
          tick={{ fontSize: 10, fill: "#94a3b8" }}
          tickLine={false}
          axisLine={{ stroke: "#e2e8f0" }}
          domain={[0, 6]}
        />
        <Tooltip
          contentStyle={{
            backgroundColor: "#fff",
            border: "1px solid #e2e8f0",
            borderRadius: "8px",
            fontSize: "12px",
            boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)"
          }}
        />
        <Legend
          wrapperStyle={{ fontSize: "11px", color: "#64748b" }}
        />
        <Bar yAxisId="left" dataKey="R2" name="R² Score (%)" fill="#6366f1" radius={[4, 4, 0, 0]} maxBarSize={30} />
        <Bar yAxisId="right" dataKey="RMSE" name="RMSE" fill="#f59e0b" radius={[4, 4, 0, 0]} maxBarSize={30} />
        <Bar yAxisId="right" dataKey="MAE" name="MAE" fill="#10b981" radius={[4, 4, 0, 0]} maxBarSize={30} />
      </BarChart>
    </ResponsiveContainer>
  );
}
