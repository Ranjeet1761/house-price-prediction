import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ZAxis } from "recharts";
import { generateScatterData } from "../../data/bostonData";

export default function ScatterPlotChart() {
  const data = generateScatterData(80).map(d => ({
    ...d,
    z: Math.floor(Math.random() * 50) + 10
  }));

  return (
    <ResponsiveContainer width="100%" height={300}>
      <ScatterChart margin={{ top: 10, right: 20, left: 0, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
        <XAxis
          dataKey="x"
          name="Avg Rooms"
          tick={{ fontSize: 10, fill: "#94a3b8" }}
          tickLine={false}
          axisLine={{ stroke: "#e2e8f0" }}
          label={{
            value: "Average Rooms per Dwelling",
            position: "insideBottom",
            offset: -5,
            style: { fontSize: 10, fill: "#94a3b8" }
          }}
        />
        <YAxis
          dataKey="y"
          name="Price ($1000)"
          tick={{ fontSize: 10, fill: "#94a3b8" }}
          tickLine={false}
          axisLine={{ stroke: "#e2e8f0" }}
          tickFormatter={(v) => `$${v}k`}
          label={{
            value: "Median Value ($1000s)",
            angle: -90,
            position: "insideLeft",
            style: { fontSize: 10, fill: "#94a3b8" }
          }}
        />
        <ZAxis dataKey="z" range={[30, 200]} />
        <Tooltip
          contentStyle={{
            backgroundColor: "#fff",
            border: "1px solid #e2e8f0",
            borderRadius: "8px",
            fontSize: "12px",
            boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)"
          }}
          formatter={(value: unknown, name: unknown) => {
            const v = Number(value);
            const n = String(name);
            return [
              n === "x" ? `${v} rooms` : `$${v.toFixed(0)}k`,
              n === "x" ? "Avg Rooms" : "Price"
            ];
          }}
        />
        <Scatter
          data={data}
          fill="#6366f1"
          fillOpacity={0.6}
          stroke="none"
        />
      </ScatterChart>
    </ResponsiveContainer>
  );
}
