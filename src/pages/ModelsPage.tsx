import { Cpu, TrendingUp, Info } from "lucide-react";
import ModelComparisonTable from "../components/models/ModelComparisonTable";
import ModelComparisonChart from "../components/models/ModelComparisonChart";
import { MODEL_METRICS } from "../data/model";

export default function ModelsPage() {
  const bestModel = MODEL_METRICS.reduce((best, curr) => curr.r2 > best.r2 ? curr : best);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-10 text-center">
          <div className="mb-4 inline-flex items-center rounded-full border border-amber-200 bg-amber-50 px-4 py-1.5 text-xs font-medium text-amber-700">
            <Cpu className="mr-1.5 h-3.5 w-3.5" />
            Model Benchmarking
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Model Comparison
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-base text-slate-600">
            Comprehensive benchmarking of 8 machine learning algorithms with hyperparameter tuning,
            cross-validation, and ensemble methods.
          </p>
        </div>

        {/* Best Model Highlight */}
        <div className="mb-8 rounded-2xl border border-emerald-200 bg-gradient-to-r from-emerald-50 to-teal-50 p-6 shadow-sm">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 shadow-sm">
              <TrendingUp className="h-6 w-6 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-emerald-700">
                  Best Performer
                </span>
              </div>
              <h2 className="mt-1 text-xl font-bold text-slate-900">
                {bestModel.name}
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Achieves <span className="font-semibold text-emerald-600">R² of {bestModel.r2.toFixed(3)}</span> with 
                RMSE of {bestModel.rmse.toFixed(3)} and MAE of {bestModel.mae.toFixed(3)}.
                {bestModel.name === "Stacking Ensemble" 
                  ? " Combines XGBoost, LightGBM, and Random Forest with a meta-learner for optimal performance."
                  : ""}
              </p>
            </div>
          </div>
        </div>

        {/* Chart */}
        <div className="mb-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-4">
            <h2 className="text-lg font-semibold text-slate-900">Performance Comparison</h2>
            <p className="mt-1 text-sm text-slate-500">
              Side-by-side comparison of R² score, RMSE, and MAE across all models.
            </p>
          </div>
          <ModelComparisonChart />
        </div>

        {/* Table */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-4">
            <h2 className="text-lg font-semibold text-slate-900">Detailed Metrics</h2>
            <p className="mt-1 text-sm text-slate-500">
              Complete evaluation metrics including cross-validation scores and training times.
            </p>
          </div>
          <ModelComparisonTable />
        </div>

        {/* Metrics Explanation */}
        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-4 flex items-center gap-2">
            <Info className="h-4 w-4 text-indigo-600" />
            <h2 className="text-base font-semibold text-slate-900">Understanding the Metrics</h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                metric: "R² (Coefficient of Determination)",
                def: "Proportion of variance in the target explained by the model. Ranges from 0 to 1, higher is better.",
                ideal: "> 0.85 for good fit"
              },
              {
                metric: "RMSE (Root Mean Squared Error)",
                def: "Square root of average squared differences between predictions and actual values. Penalizes large errors.",
                ideal: "Lower is better"
              },
              {
                metric: "MAE (Mean Absolute Error)",
                def: "Average absolute difference between predictions and actual values. More interpretable than RMSE.",
                ideal: "Lower is better"
              },
              {
                metric: "MAPE (Mean Absolute Percentage Error)",
                def: "Average percentage difference between predictions and actual values. Scale-independent metric.",
                ideal: "< 10% for good accuracy"
              }
            ].map((item) => (
              <div key={item.metric} className="rounded-xl border border-slate-100 bg-slate-50 p-4">
                <h3 className="text-sm font-semibold text-slate-800">{item.metric}</h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-500">{item.def}</p>
                <span className="mt-2 inline-block rounded-full bg-indigo-50 px-2 py-0.5 text-[10px] font-medium text-indigo-600">
                  {item.ideal}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Model Details */}
        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-base font-semibold text-slate-900">Model Configuration</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                model: "Linear Regression",
                config: "OLS with no regularization, standard scaling applied.",
                params: "fit_intercept=True, normalize=False"
              },
              {
                model: "Random Forest",
                config: "100 trees, max_depth=15, min_samples_split=5.",
                params: "n_estimators=100, bootstrap=True"
              },
              {
                model: "XGBoost",
                config: "Learning rate=0.05, max_depth=6, subsample=0.8.",
                params: "n_estimators=500, colsample_bytree=0.8"
              },
              {
                model: "Stacking Ensemble",
                config: "Meta-learner: Ridge. Base: XGBoost + LightGBM + RF.",
                params: "5-fold cross-validation stacking"
              }
            ].map((item) => (
              <div key={item.model} className="rounded-xl border border-slate-100 bg-slate-50 p-4">
                <h3 className="text-sm font-semibold text-slate-800">{item.model}</h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-500">{item.config}</p>
                <p className="mt-1 text-[10px] font-mono text-slate-400">{item.params}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
