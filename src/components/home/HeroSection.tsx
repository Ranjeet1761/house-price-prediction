import { Link } from "react-router-dom";
import { ArrowRight, TrendingUp, Shield, Zap, BarChart3 } from "lucide-react";

const stats = [
  { label: "Models Compared", value: "8" },
  { label: "Dataset Samples", value: "506" },
  { label: "Features", value: "13" },
  { label: "Best R² Score", value: "0.928" },
];

export default function HeroSection() {
  return (
    <div className="relative overflow-hidden bg-gradient-to-b from-slate-50 to-white">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 h-96 w-96 rounded-full bg-indigo-100/50 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-violet-100/50 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 pb-20 pt-16 sm:px-6 lg:px-8 lg:pb-28 lg:pt-24">
        <div className="text-center">
          {/* Badge */}
          <div className="mb-6 inline-flex items-center rounded-full border border-indigo-200 bg-indigo-50 px-4 py-1.5 text-xs font-medium text-indigo-700">
            <Zap className="mr-1.5 h-3.5 w-3.5" />
            Production-Grade ML Project
          </div>

          <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl md:text-6xl lg:text-7xl">
            Predict House Prices
            <span className="block bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
              with Machine Learning
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-600 sm:text-xl">
            A production-grade system built with React, TypeScript, and ML models.
            Explore interactive EDA, compare 8 ML algorithms, and get real-time
            price predictions — all in your browser.
          </p>

          {/* CTAs */}
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              to="/prediction"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-200 transition-all hover:from-indigo-700 hover:to-violet-700 hover:shadow-xl hover:shadow-indigo-300"
            >
              Predict House Price
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/eda"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 shadow-sm transition-all hover:bg-slate-50 hover:shadow-md"
            >
              Explore EDA Dashboard
              <BarChart3 className="h-4 w-4" />
            </Link>
          </div>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-2 gap-6 sm:grid-cols-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition-all hover:shadow-md"
              >
                <div className="text-2xl font-bold text-indigo-600">{stat.value}</div>
                <div className="mt-1 text-xs font-medium text-slate-500">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Feature cards */}
        <div className="mt-20 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              icon: TrendingUp,
              title: "Multiple ML Models",
              desc: "Compare Linear Regression, Random Forest, XGBoost, LightGBM, CatBoost, and more with detailed metrics."
            },
            {
              icon: Shield,
              title: "Production Ready",
              desc: "Clean architecture, TypeScript types, comprehensive testing, and deployment-ready code."
            },
            {
              icon: BarChart3,
              title: "Interactive EDA",
              desc: "Explore correlation heatmaps, feature importance plots, and price distributions interactively."
            }
          ].map((card) => (
            <div
              key={card.title}
              className="group rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:border-indigo-200 hover:shadow-md"
            >
              <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600 transition-colors group-hover:bg-indigo-100">
                <card.icon className="h-5 w-5" />
              </div>
              <h3 className="text-base font-semibold text-slate-900">{card.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-500">{card.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
