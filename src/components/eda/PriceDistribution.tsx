import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { getPriceDistribution } from "../../data/bostonData";

interface DistributionItem {
  range: string;
  count: number;
  shortRange: string;
}

export default function PriceDistributionChart() {
  const rawData = getPriceDistribution();
  
  // Format the x-axis labels
  const data: DistributionItem[] = rawData.map(d => ({
    ...d,
    shortRange: d.range.replace("k", "k").split("-")[0]
  }));

  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data} margin={{ top: 10, right: 10, left: -10, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
        <XAxis
          dataKey="shortRange"
          tick={{ fontSize: 10, fill: "#94a3b8" }}
          tickLine={false}
          axisLine={{ stroke: "#e2e8f0" }}
        />
        <YAxis
          tick={{ fontSize: 10, fill: "#94a3b8" }}
          tickLine={false}
          axisLine={{ stroke: "#e2e8f0" }}
          label={{ value: "Count", angle: -90, position: "insideLeft", style: { fontSize: 10, fill: "#94a3b8" } }}
        />
        <Tooltip
          contentStyle={{
            backgroundColor: "#fff",
            border: "1px solid #e2e8f0",
            borderRadius: "8px",
            fontSize: "12px",
            boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)"
          }}
          formatter={(value: unknown) => [String(value), "Properties"]}
          labelFormatter={(label) => `Price Range: ${data.find(d => d.shortRange === label)?.range || String(label)}`}
        />
        <Bar
          dataKey="count"
          fill="#6366f1"
          radius={[4, 4, 0, 0]}
          maxBarSize={40}
        />
      </BarChart>
    </ResponsiveContainer>
  );
}
