import { useEffect, useRef, useState } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { BOSTON_PROPERTIES, GeoProperty, getNeighborhoodAverages } from "../../data/geoData";
import { DollarSign, Home, School, Shield } from "lucide-react";

type MapLayer = "price" | "crime" | "rooms" | "school";

export default function BostonMap() {
  const mapRef = useRef<L.Map | null>(null);
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const markersRef = useRef<L.CircleMarker[]>([]);
  const [activeLayer, setActiveLayer] = useState<MapLayer>("price");
  const [selectedProperty, setSelectedProperty] = useState<GeoProperty | null>(null);
  const [viewMode, setViewMode] = useState<"points" | "heatmap">("points");

  const formatPrice = (p: number) =>
    new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(p);

  const getColorByLayer = (p: GeoProperty): string => {
    switch (activeLayer) {
      case "price":
        return p.price > 400000 ? "#ef4444" : p.price > 300000 ? "#f59e0b" : p.price > 200000 ? "#10b981" : "#6b7280";
      case "crime":
        return p.crimeLevel === "Low" ? "#10b981" : p.crimeLevel === "Medium" ? "#f59e0b" : "#ef4444";
      case "rooms":
        return p.rooms >= 7 ? "#8b5cf6" : p.rooms >= 5 ? "#6366f1" : p.rooms >= 4 ? "#818cf8" : "#a5b4fc";
      case "school":
        return p.schoolRating >= 8 ? "#10b981" : p.schoolRating >= 6 ? "#f59e0b" : p.schoolRating >= 4 ? "#f97316" : "#ef4444";
    }
  };

  const getRadiusByLayer = (p: GeoProperty): number => {
    switch (activeLayer) {
      case "price": return 6 + (p.price / 500000) * 10;
      case "crime": return 8;
      case "rooms": return 4 + p.rooms * 1.5;
      case "school": return 6 + p.schoolRating * 1.2;
    }
  };

  const getTooltipText = (p: GeoProperty): string => {
    return `<b>${p.address}</b><br/>
      <b>${p.neighborhood}</b><br/>
      Price: ${formatPrice(p.price)}<br/>
      Rooms: ${p.rooms} | Sqft: ${p.sqft.toLocaleString()}<br/>
      School: ${p.schoolRating}/10 | Crime: ${p.crimeLevel}`;
  };

  const getLegendItems = () => {
    switch (activeLayer) {
      case "price":
        return [
          { color: "#ef4444", label: "$400k+" },
          { color: "#f59e0b", label: "$300k-$400k" },
          { color: "#10b981", label: "$200k-$300k" },
          { color: "#6b7280", label: "< $200k" },
        ];
      case "crime":
        return [
          { color: "#10b981", label: "Low Crime" },
          { color: "#f59e0b", label: "Medium Crime" },
          { color: "#ef4444", label: "High Crime" },
        ];
      case "rooms":
        return [
          { color: "#8b5cf6", label: "7+ Rooms" },
          { color: "#6366f1", label: "5-6 Rooms" },
          { color: "#818cf8", label: "4 Rooms" },
          { color: "#a5b4fc", label: "< 4 Rooms" },
        ];
      case "school":
        return [
          { color: "#10b981", label: "8-10 Rating" },
          { color: "#f59e0b", label: "6-8 Rating" },
          { color: "#f97316", label: "4-6 Rating" },
          { color: "#ef4444", label: "< 4 Rating" },
        ];
    }
  };

  // Initialize map
  useEffect(() => {
    if (mapContainerRef.current && !mapRef.current) {
      const map = L.map(mapContainerRef.current, {
        center: [42.340, -71.090],
        zoom: 12,
        zoomControl: true,
      });

      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
        maxZoom: 18,
      }).addTo(map);

      mapRef.current = map;
    }

    return () => {
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, []);

  // Update markers when layer or view mode changes
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    // Clear existing markers
    markersRef.current.forEach((m) => map.removeLayer(m));
    markersRef.current = [];

    if (viewMode === "points") {
      BOSTON_PROPERTIES.forEach((p) => {
        const marker = L.circleMarker([p.lat, p.lng], {
          radius: getRadiusByLayer(p),
          fillColor: getColorByLayer(p),
          color: "#ffffff",
          weight: 1.5,
          opacity: 0.9,
          fillOpacity: 0.75,
        });

        marker.bindTooltip(getTooltipText(p), { direction: "top", offset: L.point(0, -10) });
        marker.on("click", () => setSelectedProperty(p));
        marker.addTo(map);
        markersRef.current.push(marker);
      });
    } else {
      // Heatmap-style: show neighborhood averages as larger circles
      const averages = getNeighborhoodAverages();
      averages.forEach((a) => {
        const avgProperty = BOSTON_PROPERTIES.find((p) => p.neighborhood === a.name);
        if (!avgProperty) return;

        const avgObj: GeoProperty = {
          ...avgProperty,
          price: a.avgPrice,
          rooms: a.avgRooms,
          sqft: a.avgSqft,
        };

        const marker = L.circleMarker([a.lat, a.lng], {
          radius: 12 + (a.avgPrice / 500000) * 20,
          fillColor: getColorByLayer(avgObj),
          color: "#ffffff",
          weight: 2,
          opacity: 0.9,
          fillOpacity: 0.65,
        });

        marker.bindTooltip(
          `<b>${a.name}</b><br/>
           Avg Price: ${formatPrice(a.avgPrice)}<br/>
           Properties: ${a.propertyCount}<br/>
           Avg Rooms: ${a.avgRooms}<br/>
           Avg Sqft: ${a.avgSqft.toLocaleString()}`,
          { direction: "top" }
        );

        marker.addTo(map);
        markersRef.current.push(marker);
      });
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeLayer, viewMode]);

  const layerConfigs: { key: MapLayer; label: string; icon: React.ElementType; color: string }[] = [
    { key: "price", label: "Price", icon: DollarSign, color: "bg-emerald-500" },
    { key: "crime", label: "Crime", icon: Shield, color: "bg-rose-500" },
    { key: "rooms", label: "Rooms", icon: Home, color: "bg-violet-500" },
    { key: "school", label: "Schools", icon: School, color: "bg-amber-500" },
  ];

  return (
    <div className="space-y-4">
      {/* Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        {/* Layer selector */}
        <div className="flex flex-wrap gap-1.5">
          {layerConfigs.map((cfg) => {
            const Icon = cfg.icon;
            return (
              <button
                key={cfg.key}
                onClick={() => setActiveLayer(cfg.key)}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-all ${
                  activeLayer === cfg.key
                    ? `${cfg.color} text-white shadow-sm`
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {cfg.label}
              </button>
            );
          })}
        </div>

        {/* View toggle */}
        <div className="flex gap-1.5 rounded-lg bg-slate-100 p-1">
          <button
            onClick={() => setViewMode("points")}
            className={`rounded-md px-3 py-1.5 text-xs font-medium transition-all ${
              viewMode === "points" ? "bg-white text-slate-800 shadow-sm" : "text-slate-500 hover:text-slate-700"
            }`}
          >
            Points
          </button>
          <button
            onClick={() => setViewMode("heatmap")}
            className={`rounded-md px-3 py-1.5 text-xs font-medium transition-all ${
              viewMode === "heatmap" ? "bg-white text-slate-800 shadow-sm" : "text-slate-500 hover:text-slate-700"
            }`}
          >
            By Neighborhood
          </button>
        </div>
      </div>

      {/* Map */}
      <div className="relative overflow-hidden rounded-xl border border-slate-200 shadow-sm">
        <div ref={mapContainerRef} className="h-[500px] w-full z-0" />
      </div>

      {/* Legend + Selected Property Info */}
      <div className="grid gap-4 sm:grid-cols-2">
        {/* Legend */}
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-400">Legend</h4>
          <div className="flex flex-wrap gap-x-6 gap-y-1.5">
            {getLegendItems().map((item) => (
              <div key={item.label} className="flex items-center gap-2">
                <span className="inline-block h-3 w-3 rounded-full" style={{ backgroundColor: item.color }} />
                <span className="text-xs text-slate-600">{item.label}</span>
              </div>
            ))}
          </div>
          <p className="mt-2 text-[10px] text-slate-400">
            Click any marker to see property details. Toggle between layers to explore different dimensions.
          </p>
        </div>

        {/* Selected Property */}
        {selectedProperty && (
          <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex items-start justify-between">
              <div>
                <h4 className="text-sm font-semibold text-slate-900">{selectedProperty.address}</h4>
                <p className="text-xs text-slate-500">{selectedProperty.neighborhood}</p>
              </div>
              <button
                onClick={() => setSelectedProperty(null)}
                className="rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
              >
                ✕
              </button>
            </div>
            <div className="mt-3 grid grid-cols-3 gap-3">
              <div className="rounded-lg bg-emerald-50 p-2 text-center">
                <div className="text-xs font-semibold text-emerald-700">{formatPrice(selectedProperty.price)}</div>
                <div className="text-[10px] text-emerald-500">Price</div>
              </div>
              <div className="rounded-lg bg-indigo-50 p-2 text-center">
                <div className="text-xs font-semibold text-indigo-700">{selectedProperty.rooms}</div>
                <div className="text-[10px] text-indigo-500">Rooms</div>
              </div>
              <div className="rounded-lg bg-amber-50 p-2 text-center">
                <div className="text-xs font-semibold text-amber-700">{selectedProperty.sqft.toLocaleString()}</div>
                <div className="text-[10px] text-amber-500">Sq Ft</div>
              </div>
            </div>
            <div className="mt-2 flex gap-2 text-[10px] text-slate-500">
              <span>Age: {selectedProperty.age} yrs</span>
              <span>•</span>
              <span>School: {selectedProperty.schoolRating}/10</span>
              <span>•</span>
              <span>Crime: {selectedProperty.crimeLevel}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
