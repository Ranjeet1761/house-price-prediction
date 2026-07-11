import BostonMap from "../components/map/BostonMap";
import { MapPin } from "lucide-react";
import { BOSTON_NEIGHBORHOODS, BOSTON_PROPERTIES, getNeighborhoodAverages } from "../data/geoData";

export default function MapPage() {
  const averages = getNeighborhoodAverages();
  const totalValue = BOSTON_PROPERTIES.reduce((s, p) => s + p.price, 0);
  const avgPriceOverall = Math.round(totalValue / BOSTON_PROPERTIES.length);

  const formatPrice = (p: number) =>
    new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(p);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8 text-center">
          <div className="mb-4 inline-flex items-center rounded-full border border-emerald-200 bg-emerald-50 px-4 py-1.5 text-xs font-medium text-emerald-700">
            <MapPin className="mr-1.5 h-3.5 w-3.5" />
            Geospatial Analysis
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Boston Property Map
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-500">
            Interactive map of {BOSTON_PROPERTIES.length} properties across {BOSTON_NEIGHBORHOODS.length} Boston neighborhoods.
            Color-coded by price, crime level, rooms, or school ratings. Click markers for details.
          </p>
        </div>

        {/* Quick Stats */}
        <div className="mb-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {[
            { label: "Properties Mapped", value: BOSTON_PROPERTIES.length.toString() },
            { label: "Neighborhoods", value: BOSTON_NEIGHBORHOODS.length.toString() },
            { label: "Avg Property Price", value: formatPrice(avgPriceOverall) },
            { label: "Total Market Value", value: formatPrice(totalValue) },
          ].map((stat) => (
            <div key={stat.label} className="rounded-xl border border-slate-200 bg-white p-3 text-center shadow-sm">
              <div className="text-lg font-bold text-emerald-600">{stat.value}</div>
              <div className="text-[10px] font-medium text-slate-500">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Map */}
        <BostonMap />

        {/* Neighborhood Comparison Table */}
        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="mb-4 text-sm font-semibold text-slate-900">Neighborhood Comparison</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-slate-200">
                  <th className="pb-3 text-left text-[10px] font-semibold uppercase tracking-wider text-slate-400">Neighborhood</th>
                  <th className="pb-3 text-right text-[10px] font-semibold uppercase tracking-wider text-slate-400">Avg Price</th>
                  <th className="pb-3 text-right text-[10px] font-semibold uppercase tracking-wider text-slate-400">Properties</th>
                  <th className="pb-3 text-right text-[10px] font-semibold uppercase tracking-wider text-slate-400">Avg Rooms</th>
                  <th className="pb-3 text-right text-[10px] font-semibold uppercase tracking-wider text-slate-400">Avg Sqft</th>
                </tr>
              </thead>
              <tbody>
                {averages.sort((a, b) => b.avgPrice - a.avgPrice).map((hood, i) => (
                  <tr key={hood.name} className="border-b border-slate-100 transition-colors hover:bg-slate-50">
                    <td className="py-2.5 text-left">
                      <div className="flex items-center gap-2">
                        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-indigo-100 text-[9px] font-bold text-indigo-600">{i + 1}</span>
                        <span className="font-medium text-slate-700">{hood.name}</span>
                      </div>
                    </td>
                    <td className="py-2.5 text-right font-semibold text-slate-900">{formatPrice(hood.avgPrice)}</td>
                    <td className="py-2.5 text-right text-slate-600">{hood.propertyCount}</td>
                    <td className="py-2.5 text-right text-slate-600">{hood.avgRooms}</td>
                    <td className="py-2.5 text-right text-slate-600">{hood.avgSqft.toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
