import { useState } from "react";
import { HouseFeatures } from "../../types";
import { FEATURE_RANGES, FEATURE_NAMES, FEATURE_DESCRIPTIONS } from "../../data/bostonData";
import { Info, RotateCcw } from "lucide-react";

const defaultFeatures: HouseFeatures = {
  crim: 3.6, zn: 11.4, indus: 11.1, chas: 0, nox: 0.55,
  rm: 6.3, age: 68.6, dis: 3.8, rad: 9.5, tax: 408,
  ptratio: 18.5, b: 356.7, lstat: 12.7
};

// const featureKeys = Object.keys(defaultFeatures) as (keyof HouseFeatures)[];

interface PredictionFormProps {
  onPredict: (features: HouseFeatures) => void;
  isLoading: boolean;
}

export default function PredictionForm({ onPredict, isLoading }: PredictionFormProps) {
  const [features, setFeatures] = useState<HouseFeatures>({ ...defaultFeatures });
  const [activeInfo, setActiveInfo] = useState<keyof HouseFeatures | null>(null);

  const handleChange = (key: keyof HouseFeatures, value: string) => {
    const range = FEATURE_RANGES[key];
    let numVal = parseFloat(value);
    if (!isNaN(numVal)) {
      numVal = Math.max(range.min, Math.min(range.max, numVal));
    } else {
      numVal = range.default;
    }
    setFeatures(prev => ({ ...prev, [key]: numVal }));
  };

  const handleReset = () => {
    setFeatures({ ...defaultFeatures });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onPredict(features);
  };

  // Categorize features
  const locationFeatures = ["crim", "zn", "indus", "chas", "nox", "dis", "rad"];
  const houseFeatures = ["rm", "age", "tax", "ptratio", "b", "lstat"];

  return (
    <form onSubmit={handleSubmit} className="space-y-8" id="prediction-form">
      {/* Location & Neighborhood */}
      <div>
        <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-400">
          Location &amp; Neighborhood
        </h3>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {locationFeatures.map((key) => {
            const k = key as keyof HouseFeatures;
            const range = FEATURE_RANGES[k];
            return (
              <div key={k} className="group relative">
                <div className="mb-1.5 flex items-center justify-between">
                  <label className="text-xs font-medium text-slate-700">
                    {FEATURE_NAMES[k]}
                  </label>
                  <button
                    type="button"
                    onClick={() => setActiveInfo(activeInfo === k ? null : k)}
                    className="text-slate-300 transition-colors hover:text-indigo-500"
                  >
                    <Info className="h-3.5 w-3.5" />
                  </button>
                </div>
                {activeInfo === k && (
                  <div className="absolute top-8 right-0 z-10 w-64 rounded-lg border border-slate-200 bg-white p-3 shadow-lg">
                    <p className="text-xs leading-relaxed text-slate-600">
                      {FEATURE_DESCRIPTIONS[k]}
                    </p>
                  </div>
                )}
                <input
                  type="number"
                  step={range.step}
                  min={range.min}
                  max={range.max}
                  value={features[k]}
                  onChange={(e) => handleChange(k, e.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 transition-all placeholder:text-slate-400 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100"
                />
                <div className="mt-1 flex justify-between text-[10px] text-slate-400">
                  <span>Min: {range.min}</span>
                  <span>Max: {range.max}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* House Features */}
      <div>
        <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-400">
          House Characteristics
        </h3>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {houseFeatures.map((key) => {
            const k = key as keyof HouseFeatures;
            const range = FEATURE_RANGES[k];
            return (
              <div key={k} className="group relative">
                <div className="mb-1.5 flex items-center justify-between">
                  <label className="text-xs font-medium text-slate-700">
                    {FEATURE_NAMES[k]}
                  </label>
                  <button
                    type="button"
                    onClick={() => setActiveInfo(activeInfo === k ? null : k)}
                    className="text-slate-300 transition-colors hover:text-indigo-500"
                  >
                    <Info className="h-3.5 w-3.5" />
                  </button>
                </div>
                {activeInfo === k && (
                  <div className="absolute top-8 right-0 z-10 w-64 rounded-lg border border-slate-200 bg-white p-3 shadow-lg">
                    <p className="text-xs leading-relaxed text-slate-600">
                      {FEATURE_DESCRIPTIONS[k]}
                    </p>
                  </div>
                )}
                <input
                  type="number"
                  step={range.step}
                  min={range.min}
                  max={range.max}
                  value={features[k]}
                  onChange={(e) => handleChange(k, e.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 transition-all placeholder:text-slate-400 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100"
                />
                <div className="mt-1 flex justify-between text-[10px] text-slate-400">
                  <span>Min: {range.min}</span>
                  <span>Max: {range.max}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center justify-between gap-4 border-t border-slate-100 pt-6">
        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-medium text-slate-600 transition-all hover:bg-slate-50"
        >
          <RotateCcw className="h-4 w-4" />
          Reset to Defaults
        </button>
        <button
          type="submit"
          disabled={isLoading}
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-200 transition-all hover:from-indigo-700 hover:to-violet-700 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isLoading ? (
            <>
              <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              Predicting...
            </>
          ) : (
            <>
              Predict Price
            </>
          )}
        </button>
      </div>
    </form>
  );
}
