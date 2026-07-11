import { useState } from "react";
import {
  LineChart, Line, AreaChart, Area,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from "recharts";
import {
  Activity, AlertTriangle, CheckCircle, RefreshCw,
  TrendingDown, BarChart3, Shield, Eye
} from "lucide-react";

// ---- Data Generators for Drift Monitoring ----

// Monthly data drift metrics
function generateDriftData() {
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  let drift = 0.05;
  return months.map((m) => {
    drift += (Math.random() - 0.45) * 0.04;
    drift = Math.max(0.01, Math.min(0.5, drift));
    return {
      month: m,
      dataDrift: +(drift * 100).toFixed(1),
      modelDrift: +(drift * 0.8 * 100).toFixed(1),
      accuracy: +(95 - drift * 60).toFixed(1),
      featureDrift: +(drift * 0.6 * 100).toFixed(1),
    };
  });
}

// Feature-level drift
function generateFeatureDrift() {
  return [
    { name: "Avg Rooms", psi: 0.12, status: "stable" as const },
    { name: "LSTAT %", psi: 0.08, status: "stable" as const },
    { name: "Crime Rate", psi: 0.35, status: "warning" as const },
    { name: "Tax Rate", psi: 0.05, status: "stable" as const },
    { name: "Pupil-Teacher", psi: 0.42, status: "drifted" as const },
    { name: "NOx Conc.", psi: 0.15, status: "stable" as const },
    { name: "Distance", psi: 0.55, status: "drifted" as const },
    { name: "Age", psi: 0.09, status: "stable" as const },
    { name: "Charles River", psi: 0.02, status: "stable" as const },
    { name: "Highway Access", psi: 0.28, status: "warning" as const },
  ];
}

// Alerts timeline
function generateAlerts() {
  const now = new Date();
  const alerts = [
    { level: "critical" as const, message: "Feature drift detected in 'Distance' — PSI = 0.55", time: new Date(now.getTime() - 1000 * 60 * 30) },
    { level: "warning" as const, message: "Crime Rate feature distribution shifted > 2σ", time: new Date(now.getTime() - 1000 * 60 * 120) },
    { level: "info" as const, message: "Model retraining completed — R² improved by 0.012", time: new Date(now.getTime() - 1000 * 60 * 240) },
    { level: "warning" as const, message: "Pupil-Teacher ratio drift detected — PSI = 0.42", time: new Date(now.getTime() - 1000 * 60 * 360) },
    { level: "info" as const, message: "Weekly data quality check passed — 0 anomalies", time: new Date(now.getTime() - 1000 * 60 * 720) },
    { level: "critical" as const, message: "Prediction confidence dropped below 70% threshold", time: new Date(now.getTime() - 1000 * 60 * 1440) },
  ];
  return alerts;
}

const DRIFT_DATA = generateDriftData();
const FEATURE_DRIFT = generateFeatureDrift();
const ALERTS = generateAlerts();

function formatTime(date: Date) {
  return date.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" });
}

export default function MonitoringPage() {
  const [refreshing, setRefreshing] = useState(false);

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1500);
  };

  const latestDrift = DRIFT_DATA[DRIFT_DATA.length - 1];
  const overallHealth = latestDrift.dataDrift < 10 ? "healthy" : latestDrift.dataDrift < 25 ? "warning" : "critical";
  const driftedFeatures = FEATURE_DRIFT.filter((f) => f.status === "drifted").length;
  const warningFeatures = FEATURE_DRIFT.filter((f) => f.status === "warning").length;

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8 flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="mb-2 inline-flex items-center rounded-full border border-rose-200 bg-rose-50 px-4 py-1.5 text-xs font-medium text-rose-700">
              <Activity className="mr-1.5 h-3.5 w-3.5" />
              Model Monitoring
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Evidently AI-Style Drift Monitoring
            </h1>
            <p className="mt-1 max-w-2xl text-sm text-slate-500">
              Real-time monitoring of data drift, model performance degradation, and feature distribution shifts.
              Inspired by <span className="font-semibold text-slate-700">Evidently AI</span>.
            </p>
          </div>
          <button
            onClick={handleRefresh}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-medium text-slate-600 shadow-sm hover:bg-slate-50"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${refreshing ? "animate-spin" : ""}`} />
            Refresh
          </button>
        </div>

        {/* Status Cards */}
        <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className={`rounded-xl border p-4 shadow-sm ${
            overallHealth === "healthy" ? "border-emerald-200 bg-emerald-50" :
            overallHealth === "warning" ? "border-amber-200 bg-amber-50" :
            "border-rose-200 bg-rose-50"
          }`}>
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">System Health</span>
              {overallHealth === "healthy" ? <CheckCircle className="h-4 w-4 text-emerald-600" /> :
               overallHealth === "warning" ? <AlertTriangle className="h-4 w-4 text-amber-600" /> :
               <AlertTriangle className="h-4 w-4 text-rose-600" />}
            </div>
            <div className={`mt-2 text-lg font-bold capitalize ${
              overallHealth === "healthy" ? "text-emerald-700" :
              overallHealth === "warning" ? "text-amber-700" : "text-rose-700"
            }`}>{overallHealth}</div>
            <div className="mt-0.5 text-[10px] text-slate-500">Data Drift: {latestDrift.dataDrift.toFixed(1)}%</div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">Data Drift</span>
              <BarChart3 className="h-4 w-4 text-indigo-500" />
            </div>
            <div className="mt-2 text-lg font-bold text-indigo-700">{latestDrift.dataDrift.toFixed(1)}%</div>
            <div className="mt-0.5 text-[10px] text-slate-500">PSI-based drift (threshold: 10%)</div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">Drifted Features</span>
              <Eye className="h-4 w-4 text-rose-500" />
            </div>
            <div className="mt-2 text-lg font-bold text-rose-700">{driftedFeatures}</div>
            <div className="mt-0.5 text-[10px] text-slate-500">Features exceeding drift threshold</div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">Warnings</span>
              <AlertTriangle className="h-4 w-4 text-amber-500" />
            </div>
            <div className="mt-2 text-lg font-bold text-amber-700">{warningFeatures}</div>
            <div className="mt-0.5 text-[10px] text-slate-500">Features approaching drift threshold</div>
          </div>
        </div>

        {/* Main Charts Row */}
        <div className="mb-8 grid gap-6 lg:grid-cols-2">
          {/* Data & Model Drift Over Time */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h3 className="mb-1 text-sm font-semibold text-slate-800">Drift Metrics Over Time</h3>
            <p className="mb-4 text-xs text-slate-400">Population Stability Index (PSI) tracking — red zone indicates drift</p>
            <ResponsiveContainer width="100%" height={280}>
              <AreaChart data={DRIFT_DATA}>
                <defs>
                  <linearGradient id="driftGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.15} />
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="month" tick={{ fontSize: 10, fill: "#94a3b8" }} tickLine={false} axisLine={{ stroke: "#e2e8f0" }} />
                <YAxis tick={{ fontSize: 10, fill: "#94a3b8" }} tickLine={false} axisLine={false} unit="%" />
                <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8, border: "1px solid #e2e8f0" }} formatter={(value: unknown) => [`${Number(value).toFixed(1)}%`]} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Area type="monotone" dataKey="dataDrift" name="Data Drift" stroke="#ef4444" fill="url(#driftGrad)" strokeWidth={2} />
                <Line type="monotone" dataKey="modelDrift" name="Model Drift" stroke="#f59e0b" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="featureDrift" name="Feature Drift" stroke="#8b5cf6" strokeWidth={2} dot={false} strokeDasharray="4 4" />
              </AreaChart>
            </ResponsiveContainer>
            {/* Threshold indicator */}
            <div className="mt-3 flex items-center gap-3 text-[10px] text-slate-400">
              <span className="flex items-center gap-1"><span className="inline-block h-2 w-2 rounded-sm bg-red-500" /> Drift Threshold (10%)</span>
              <span className="flex items-center gap-1"><span className="inline-block h-2 w-2 rounded-sm bg-amber-500" /> Warning Threshold (5%)</span>
            </div>
          </div>

          {/* Model Accuracy Over Time */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h3 className="mb-1 text-sm font-semibold text-slate-800">Model Performance Over Time</h3>
            <p className="mb-4 text-xs text-slate-400">R² score and accuracy monitored across production deployment</p>
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={DRIFT_DATA}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="month" tick={{ fontSize: 10, fill: "#94a3b8" }} tickLine={false} axisLine={{ stroke: "#e2e8f0" }} />
                <YAxis yAxisId="left" tick={{ fontSize: 10, fill: "#94a3b8" }} tickLine={false} axisLine={false} domain={[80, 100]} unit="%" />
                <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 10, fill: "#94a3b8" }} tickLine={false} axisLine={false} domain={[0, 15]} unit="%" />
                <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8 }} formatter={(value: unknown) => [`${Number(value).toFixed(1)}%`]} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Line yAxisId="left" type="monotone" dataKey="accuracy" name="Model Accuracy" stroke="#10b981" strokeWidth={2} dot={{ r: 3 }} />
                <Line yAxisId="right" type="monotone" dataKey="dataDrift" name="Data Drift %" stroke="#ef4444" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
            <div className="mt-3 flex items-center gap-4 text-[10px] text-slate-400">
              <span className="flex items-center gap-1"><TrendingDown className="h-3 w-3 text-rose-500" /> Accuracy decline correlates with drift</span>
            </div>
          </div>
        </div>

        {/* Feature Drift Table + Alerts */}
        <div className="mb-8 grid gap-6 lg:grid-cols-2">
          {/* Feature Drift */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h3 className="mb-1 text-sm font-semibold text-slate-800">Feature-Level Drift Analysis</h3>
            <p className="mb-4 text-xs text-slate-400">PSI values for each feature — values exceeding 0.2 indicate significant drift</p>
            <div className="space-y-2">
              {FEATURE_DRIFT.map((f) => {
                const barWidth = Math.min((f.psi / 0.6) * 100, 100);
                const barColor = f.status === "drifted" ? "bg-rose-500" : f.status === "warning" ? "bg-amber-500" : "bg-emerald-500";
                const textColor = f.status === "drifted" ? "text-rose-700" : f.status === "warning" ? "text-amber-700" : "text-emerald-700";
                const badgeColor = f.status === "drifted" ? "bg-rose-50 text-rose-700" : f.status === "warning" ? "bg-amber-50 text-amber-700" : "bg-emerald-50 text-emerald-700";

                return (
                  <div key={f.name}>
                    <div className="mb-1 flex items-center justify-between text-xs">
                      <span className="font-medium text-slate-700">{f.name}</span>
                      <div className="flex items-center gap-2">
                        <span className={`font-semibold ${textColor}`}>{f.psi.toFixed(2)}</span>
                        <span className={`rounded-full px-1.5 py-0.5 text-[9px] font-medium capitalize ${badgeColor}`}>{f.status}</span>
                      </div>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                      <div className={`h-full rounded-full ${barColor} transition-all`} style={{ width: `${barWidth}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="mt-3 flex items-center gap-4 text-[10px] text-slate-400">
              <span className="flex items-center gap-1"><span className="inline-block h-2 w-2 rounded-sm bg-rose-500" /> Drifted (PSI {'>'} 0.2)</span>
              <span className="flex items-center gap-1"><span className="inline-block h-2 w-2 rounded-sm bg-amber-500" /> Warning (PSI {'>'} 0.1)</span>
              <span className="flex items-center gap-1"><span className="inline-block h-2 w-2 rounded-sm bg-emerald-500" /> Stable</span>
            </div>
          </div>

          {/* Alerts Timeline */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="mb-3 flex items-center justify-between">
              <div>
                <h3 className="text-sm font-semibold text-slate-800">Alert Timeline</h3>
                <p className="text-xs text-slate-400">Recent drift alerts and system notifications</p>
              </div>
              <span className="rounded-full bg-rose-50 px-2 py-0.5 text-[10px] font-semibold text-rose-600">
                {ALERTS.filter(a => a.level === "critical").length} Critical
              </span>
            </div>
            <div className="space-y-3">
              {ALERTS.map((alert, i) => {
                const Icon = alert.level === "critical" ? AlertTriangle : alert.level === "warning" ? Activity : CheckCircle;
                const borderColor = alert.level === "critical" ? "border-l-rose-500" : alert.level === "warning" ? "border-l-amber-500" : "border-l-emerald-500";
                const iconColor = alert.level === "critical" ? "text-rose-600" : alert.level === "warning" ? "text-amber-600" : "text-emerald-600";

                return (
                  <div key={i} className={`flex items-start gap-3 border-l-2 ${borderColor} pl-3`}>
                    <Icon className={`mt-0.5 h-4 w-4 flex-shrink-0 ${iconColor}`} />
                    <div className="min-w-0 flex-1">
                      <p className="text-xs text-slate-700">{alert.message}</p>
                      <p className="mt-0.5 text-[10px] text-slate-400">{formatTime(alert.time)}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Model Comparison + Retraining Recommendation */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Model Comparison */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h3 className="mb-1 text-sm font-semibold text-slate-800">Model Version Comparison</h3>
            <p className="mb-4 text-xs text-slate-400">Current production model vs candidate retrained versions</p>
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="border-b border-slate-200">
                    <th className="pb-2 text-left text-[10px] font-semibold uppercase text-slate-400">Version</th>
                    <th className="pb-2 text-right text-[10px] font-semibold uppercase text-slate-400">R²</th>
                    <th className="pb-2 text-right text-[10px] font-semibold uppercase text-slate-400">RMSE</th>
                    <th className="pb-2 text-right text-[10px] font-semibold uppercase text-slate-400">Drift %</th>
                    <th className="pb-2 text-right text-[10px] font-semibold uppercase text-slate-400">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { version: "v2.3 (current)", r2: 0.912, rmse: 2.89, drift: 8.5, status: "degrading" as const },
                    { version: "v2.4 (candidate)", r2: 0.918, rmse: 2.78, drift: 2.1, status: "ready" as const },
                    { version: "v2.5 (retrain)", r2: 0.921, rmse: 2.71, drift: 0.8, status: "recommended" as const },
                  ].map((v) => (
                    <tr key={v.version} className="border-b border-slate-100">
                      <td className="py-2 text-left font-medium text-slate-700">{v.version}</td>
                      <td className="py-2 text-right font-semibold text-slate-700">{v.r2.toFixed(3)}</td>
                      <td className="py-2 text-right text-slate-600">{v.rmse.toFixed(2)}</td>
                      <td className="py-2 text-right text-slate-600">{v.drift.toFixed(1)}%</td>
                      <td className="py-2 text-right">
                        <span className={`rounded-full px-2 py-0.5 text-[9px] font-medium ${
                          v.status === "degrading" ? "bg-rose-50 text-rose-700" :
                          v.status === "ready" ? "bg-emerald-50 text-emerald-700" :
                          "bg-indigo-50 text-indigo-700"
                        }`}>{v.status}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Retraining Recommendation */}
          <div className="rounded-2xl border border-indigo-200 bg-gradient-to-br from-indigo-50 to-violet-50 p-5 shadow-sm">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 shadow-sm">
                <RefreshCw className="h-5 w-5 text-white" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-indigo-900">Model Retraining Recommended</h3>
                <p className="mt-1 text-xs leading-relaxed text-indigo-700/80">
                  The current production model (v2.3) is showing signs of performance degradation with a 
                  <span className="font-semibold"> data drift of 8.5%</span>. Retraining with recent data 
                  (v2.5) could improve R² by <span className="font-semibold">+0.009</span> and reduce drift to 0.8%.
                </p>
                <div className="mt-4 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-indigo-700">Current R²</span>
                    <span className="font-semibold text-indigo-900">0.912</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-indigo-700">Projected R² after retrain</span>
                    <span className="font-semibold text-emerald-700">0.921</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-indigo-700">Expected drift reduction</span>
                    <span className="font-semibold text-emerald-700">-90.6%</span>
                  </div>
                </div>
                <button className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-indigo-600 to-violet-600 px-4 py-2 text-xs font-semibold text-white shadow-sm hover:from-indigo-700 hover:to-violet-700">
                  <RefreshCw className="h-3.5 w-3.5" />
                  Trigger Auto-Retrain
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Evidently AI Integration Info */}
        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-start gap-3">
            <Shield className="mt-0.5 h-5 w-5 flex-shrink-0 text-indigo-500" />
            <div>
              <h3 className="text-sm font-semibold text-slate-800">Evidently AI Integration</h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-500">
                In production, this monitoring dashboard is powered by <span className="font-semibold text-slate-700">Evidently AI</span> — 
                an open-source ML monitoring library. It calculates:
              </p>
              <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  { metric: "Data Drift", desc: "Population Stability Index (PSI) and Kolmogorov-Smirnov (KS) test for each feature" },
                  { metric: "Model Drift", desc: "Performance decay detection using sliding window R², RMSE, MAE tracking" },
                  { metric: "Target Drift", desc: "Distribution shift in the target variable over time" },
                  { metric: "Data Quality", desc: "Missing values, outliers, feature range violations, and schema checks" },
                ].map((item) => (
                  <div key={item.metric} className="rounded-lg border border-slate-100 bg-slate-50 p-3">
                    <h4 className="text-xs font-semibold text-slate-700">{item.metric}</h4>
                    <p className="mt-0.5 text-[10px] leading-relaxed text-slate-500">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
