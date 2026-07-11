import { useState, useMemo } from "react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, AreaChart, Area, Cell,
} from "recharts";
import {
  TrendingUp, TrendingDown, BarChart3, DollarSign, Home, Users,
  Download
} from "lucide-react";
import { BOSTON_PROPERTIES, getNeighborhoodAverages } from "../data/geoData";

const COLORS = ["#6366f1", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6", "#06b6d4", "#ec4899", "#14b8a6"];

// Generate monthly sales trend data
function generateMonthlyData() {
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return months.map((m, i) => ({
    month: m,
    sales: 28 + Math.sin(i * 0.5) * 12 + Math.random() * 8,
    avgPrice: 320 + Math.sin(i * 0.3) * 40 + Math.random() * 15,
    inventory: 45 + Math.cos(i * 0.4) * 10 + Math.random() * 5,
  }));
}

const MONTHLY_DATA = generateMonthlyData();

// Price distribution by neighborhood for pie chart
function getNeighborhoodPriceShare() {
  const avgs = getNeighborhoodAverages();
  return avgs
    .sort((a, b) => b.avgPrice - a.avgPrice)
    .slice(0, 8)
    .map((n) => ({ name: n.name, value: n.avgPrice }));
}

// Price bins for histogram
function getPriceBins() {
  const bins: Record<string, number> = {};
  BOSTON_PROPERTIES.forEach((p) => {
    const bin = Math.floor(p.price / 50000) * 50;
    const key = `$${bin}k-${bin + 50}k`;
    bins[key] = (bins[key] || 0) + 1;
  });
  return Object.entries(bins).map(([range, count]) => ({ range, count }));
}

export default function DashboardPage() {
  const [timeRange, setTimeRange] = useState("12m");
  const [selectedNeighborhood, setSelectedNeighborhood] = useState("All");
  const properties = BOSTON_PROPERTIES;

  const filteredProperties = useMemo(() => {
    if (selectedNeighborhood === "All") return properties;
    return properties.filter((p) => p.neighborhood === selectedNeighborhood);
  }, [selectedNeighborhood, properties]);

  const avgPrice = useMemo(
    () => Math.round(filteredProperties.reduce((s, p) => s + p.price, 0) / filteredProperties.length),
    [filteredProperties]
  );

  const totalValue = useMemo(
    () => filteredProperties.reduce((s, p) => s + p.price, 0),
    [filteredProperties]
  );

  const avgRooms = useMemo(
    () => Math.round((filteredProperties.reduce((s, p) => s + p.rooms, 0) / filteredProperties.length) * 10) / 10,
    [filteredProperties]
  );

  const formatPrice = (p: number) =>
    new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", notation: "compact" }).format(p);

  const neighborhoods = ["All", ...new Set(properties.map((p) => p.neighborhood))].sort();

  const priceBins = getPriceBins();
  const pieData = getNeighborhoodPriceShare();

  // Room vs Price scatter
  const roomPriceData = filteredProperties.slice(0, 60).map((p) => ({
    rooms: p.rooms,
    price: p.price / 1000,
    neighborhood: p.neighborhood,
  }));

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="mb-2 inline-flex items-center rounded-full border border-indigo-200 bg-indigo-50 px-4 py-1.5 text-xs font-medium text-indigo-700">
              <BarChart3 className="mr-1.5 h-3.5 w-3.5" />
              Analytics Dashboard
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Property Analytics
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Interactive BI dashboard with {properties.length} properties across {neighborhoods.length - 1} neighborhoods
            </p>
          </div>

          {/* Controls */}
          <div className="flex flex-wrap gap-2">
            <select
              value={selectedNeighborhood}
              onChange={(e) => setSelectedNeighborhood(e.target.value)}
              className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-600 shadow-sm"
            >
              {neighborhoods.map((n) => (
                <option key={n} value={n}>{n}</option>
              ))}
            </select>
            <select
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
              className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-600 shadow-sm"
            >
              <option value="3m">3 Months</option>
              <option value="6m">6 Months</option>
              <option value="12m">12 Months</option>
            </select>
            <button className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-600 shadow-sm hover:bg-slate-50">
              <Download className="h-3.5 w-3.5" />
              Export
            </button>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="mb-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {[
            { label: "Avg Property Price", value: formatPrice(avgPrice), icon: DollarSign, change: "+5.2%", positive: true, color: "from-emerald-500 to-emerald-600", bg: "bg-emerald-50" },
            { label: "Total Market Value", value: formatPrice(totalValue), icon: Home, change: "+3.8%", positive: true, color: "from-indigo-500 to-indigo-600", bg: "bg-indigo-50" },
            { label: "Avg Rooms", value: avgRooms.toString(), icon: Users, change: "+0.3", positive: true, color: "from-violet-500 to-violet-600", bg: "bg-violet-50" },
            { label: "Inventory", value: `${filteredProperties.length}`, icon: BarChart3, change: "-2.1%", positive: false, color: "from-amber-500 to-amber-600", bg: "bg-amber-50" },
          ].map((kpi) => {
            const Icon = kpi.icon;
            return (
              <div key={kpi.label} className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
                <div className="flex items-start justify-between">
                  <div className={`rounded-lg ${kpi.bg} p-2`}>
                    <Icon className="h-4 w-4 text-slate-600" />
                  </div>
                  <div className={`flex items-center gap-0.5 rounded-full px-1.5 py-0.5 text-[10px] font-medium ${
                    kpi.positive ? "bg-emerald-50 text-emerald-600" : "bg-rose-50 text-rose-600"
                  }`}>
                    {kpi.positive ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                    {kpi.change}
                  </div>
                </div>
                <div className="mt-3">
                  <div className="text-lg font-bold text-slate-900">{kpi.value}</div>
                  <div className="text-[11px] text-slate-500">{kpi.label}</div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Charts Grid */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Market Trends */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h3 className="mb-1 text-sm font-semibold text-slate-800">Market Price Trends</h3>
            <p className="mb-4 text-xs text-slate-400">Monthly average price and inventory levels</p>
            <ResponsiveContainer width="100%" height={260}>
              <AreaChart data={MONTHLY_DATA}>
                <defs>
                  <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="month" tick={{ fontSize: 10, fill: "#94a3b8" }} tickLine={false} axisLine={{ stroke: "#e2e8f0" }} />
                <YAxis yAxisId="left" tick={{ fontSize: 10, fill: "#94a3b8" }} tickLine={false} axisLine={false} tickFormatter={(v) => `$${v}k`} />
                <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 10, fill: "#94a3b8" }} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8, border: "1px solid #e2e8f0" }} />
                <Area yAxisId="left" type="monotone" dataKey="avgPrice" stroke="#6366f1" fill="url(#colorPrice)" strokeWidth={2} name="Avg Price ($k)" />
                <Line yAxisId="right" type="monotone" dataKey="inventory" stroke="#10b981" strokeWidth={2} dot={false} name="Inventory" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Price Distribution */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h3 className="mb-1 text-sm font-semibold text-slate-800">Price Distribution</h3>
            <p className="mb-4 text-xs text-slate-400">Property count by price bracket</p>
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={priceBins} margin={{ top: 5, right: 10, left: -10, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="range" tick={{ fontSize: 9, fill: "#94a3b8" }} tickLine={false} axisLine={{ stroke: "#e2e8f0" }} />
                <YAxis tick={{ fontSize: 10, fill: "#94a3b8" }} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8 }} />
                <Bar dataKey="count" fill="#6366f1" radius={[4, 4, 0, 0]} maxBarSize={35} name="Properties" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Top Neighborhoods */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h3 className="mb-1 text-sm font-semibold text-slate-800">Top Neighborhoods by Avg Price</h3>
            <p className="mb-4 text-xs text-slate-400">Beacon Hill and Back Bay lead the market</p>
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={pieData} layout="vertical" margin={{ top: 5, right: 20, left: 70, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" horizontal={false} />
                <XAxis type="number" tick={{ fontSize: 10, fill: "#94a3b8" }} tickFormatter={(v) => `$${(v/1000).toFixed(0)}k`} tickLine={false} axisLine={{ stroke: "#e2e8f0" }} />
                <YAxis type="category" dataKey="name" tick={{ fontSize: 10, fill: "#64748b" }} tickLine={false} axisLine={false} width={80} />
                <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8 }} formatter={(value: unknown) => [`$${Number(value).toLocaleString()}`, "Avg Price"]} />
                <Bar dataKey="value" radius={[0, 4, 4, 0]} maxBarSize={18}>
                  {pieData.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Rooms vs Price Scatter */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h3 className="mb-1 text-sm font-semibold text-slate-800">Rooms vs Price Correlation</h3>
            <p className="mb-4 text-xs text-slate-400">Positive correlation between room count and property value</p>
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={roomPriceData} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="rooms" tick={{ fontSize: 10, fill: "#94a3b8" }} tickLine={false} axisLine={{ stroke: "#e2e8f0" }} />
                <YAxis tick={{ fontSize: 10, fill: "#94a3b8" }} tickLine={false} axisLine={false} tickFormatter={(v) => `$${v}k`} />
                <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8 }} />
                <Bar dataKey="price" fill="#8b5cf6" radius={[2, 2, 0, 0]} maxBarSize={6} name="Price ($k)" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Market Health Summary */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h3 className="mb-3 text-sm font-semibold text-slate-800">Market Health Indicators</h3>
            <div className="space-y-3">
              {[
                { label: "Price to Income Ratio", value: "5.2x", status: "Healthy", color: "text-emerald-600", bar: "w-3/5" },
                { label: "Inventory Months Supply", value: "3.8 mo", status: "Balanced", color: "text-emerald-600", bar: "w-2/5" },
                { label: "Days on Market", value: "28 days", status: "Fast", color: "text-emerald-600", bar: "w-1/4" },
                { label: "Mortgage Rate Impact", value: "+2.1%", status: "Moderate", color: "text-amber-600", bar: "w-3/4" },
                { label: "Rental Yield", value: "4.8%", status: "Above Avg", color: "text-emerald-600", bar: "w-1/2" },
              ].map((item) => (
                <div key={item.label}>
                  <div className="mb-1 flex items-center justify-between text-xs">
                    <span className="text-slate-600">{item.label}</span>
                    <span className={`font-semibold ${item.color}`}>{item.value}</span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                    <div className={`h-full rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 ${item.bar}`} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Crime & School Analysis */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h3 className="mb-3 text-sm font-semibold text-slate-800">School Rating vs Price</h3>
            <p className="mb-4 text-xs text-slate-400">Better schools correlate with higher property values</p>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={[
                { rating: "3-4", avgPrice: 215 },
                { rating: "4-5", avgPrice: 248 },
                { rating: "5-6", avgPrice: 285 },
                { rating: "6-7", avgPrice: 330 },
                { rating: "7-8", avgPrice: 375 },
                { rating: "8-9", avgPrice: 420 },
                { rating: "9-10", avgPrice: 465 },
              ]}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="rating" tick={{ fontSize: 10, fill: "#94a3b8" }} tickLine={false} axisLine={{ stroke: "#e2e8f0" }} />
                <YAxis tick={{ fontSize: 10, fill: "#94a3b8" }} tickLine={false} axisLine={false} tickFormatter={(v) => `$${v}k`} />
                <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8 }} formatter={(value: unknown) => [`$${Number(value)}k`, "Avg Price"]} />
                <Area type="monotone" dataKey="avgPrice" stroke="#10b981" fill="#10b981" fillOpacity={0.1} strokeWidth={2} dot={{ fill: "#10b981", r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
