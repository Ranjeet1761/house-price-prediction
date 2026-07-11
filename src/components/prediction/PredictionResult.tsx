import { PredictionResult as PredictionResultType } from "../../types";
import { FEATURE_NAMES } from "../../data/bostonData";
import { TrendingUp, TrendingDown, Shield, BarChart3 } from "lucide-react";

interface Props {
  result: PredictionResultType;
  onNewPrediction: () => void;
}

export default function PredictionResultCard({ result, onNewPrediction }: Props) {
  const { predictedPrice, confidence, featureImportance, comparablePrice } = result;

  // Sort feature importance to find top positive and negative contributors
  const sortedImportance = Object.entries(featureImportance)
    .sort(([, a], [, b]) => Math.abs(b) - Math.abs(a))
    .slice(0, 8);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(price);
  };

  const getConfidenceColor = () => {
    if (confidence >= 80) return "text-emerald-600 bg-emerald-50 border-emerald-200";
    if (confidence >= 60) return "text-amber-600 bg-amber-50 border-amber-200";
    return "text-rose-600 bg-rose-50 border-rose-200";
  };

  return (
    <div className="space-y-6">
      {/* Predicted Price */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-slate-500">Predicted House Value</p>
            <p className="mt-1 text-4xl font-bold tracking-tight text-slate-900">
              {formatPrice(predictedPrice)}
            </p>
          </div>
          <div className={`flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold ${getConfidenceColor()}`}>
            <Shield className="h-3.5 w-3.5" />
            {confidence}% Confidence
          </div>
        </div>

        {comparablePrice && (
          <div className="mt-4 flex items-center gap-2 rounded-lg bg-slate-50 p-3 text-sm">
            <BarChart3 className="h-4 w-4 text-slate-400" />
            <span className="text-slate-600">Comparable market value:</span>
            <span className="font-semibold text-slate-900">{formatPrice(comparablePrice)}</span>
          </div>
        )}
      </div>

      {/* Feature Contribution */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-400">
          Feature Contributions
        </h3>
        <div className="space-y-3">
          {sortedImportance.map(([key, value]) => {
            const positive = value >= 0;
            const absValue = Math.abs(value);
            const maxAbsValue = Math.max(...sortedImportance.map(([, v]) => Math.abs(v)));
            const barWidth = Math.min((absValue / maxAbsValue) * 100, 100);

            return (
              <div key={key}>
                <div className="mb-1 flex items-center justify-between text-xs">
                  <span className="font-medium text-slate-700">
                    {FEATURE_NAMES[key as keyof typeof FEATURE_NAMES] || key}
                  </span>
                  <span className={`flex items-center gap-1 font-semibold ${positive ? "text-emerald-600" : "text-rose-600"}`}>
                    {positive ? (
                      <TrendingUp className="h-3 w-3" />
                    ) : (
                      <TrendingDown className="h-3 w-3" />
                    )}
                    {formatPrice(absValue)}
                  </span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      positive ? "bg-emerald-500" : "bg-rose-500"
                    }`}
                    style={{ width: `${barWidth}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Action */}
      <button
        onClick={onNewPrediction}
        className="w-full rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 shadow-sm transition-all hover:bg-slate-50 hover:shadow-md"
      >
        New Prediction
      </button>
    </div>
  );
}
