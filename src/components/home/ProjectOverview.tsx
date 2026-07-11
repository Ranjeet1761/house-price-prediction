import { Database, BarChart3, Brain, Rocket, GitBranch, TestTube } from "lucide-react";

const timeline = [
  {
    step: "01",
    title: "Data Collection & Engineering",
    desc: "Boston Housing Dataset with 506 samples, 13 features. Includes crime rate, room count, property tax, and proximity to employment centers.",
    icon: Database,
    color: "from-blue-500 to-blue-600",
    bgColor: "bg-blue-50",
    textColor: "text-blue-600"
  },
  {
    step: "02",
    title: "Exploratory Data Analysis",
    desc: "Correlation analysis, price distribution, feature importance ranking, and statistical insights derived from comprehensive EDA.",
    icon: BarChart3,
    color: "from-emerald-500 to-emerald-600",
    bgColor: "bg-emerald-50",
    textColor: "text-emerald-600"
  },
  {
    step: "03",
    title: "Machine Learning Modeling",
    desc: "8 algorithms trained and compared: Linear Regression, Ridge, Lasso, Random Forest, XGBoost, LightGBM, CatBoost, and Stacking Ensemble.",
    icon: Brain,
    color: "from-violet-500 to-violet-600",
    bgColor: "bg-violet-50",
    textColor: "text-violet-600"
  },
  {
    step: "04",
    title: "Model Evaluation & Tuning",
    desc: "5-fold cross-validation, hyperparameter tuning with Optuna, RMSE/MAE/R² metrics, and SHAP-based feature importance analysis.",
    icon: GitBranch,
    color: "from-amber-500 to-amber-600",
    bgColor: "bg-amber-50",
    textColor: "text-amber-600"
  },
  {
    step: "05",
    title: "Testing & Code Quality",
    desc: "Unit tests with pytest, pre-commit hooks, type hints, proper Python modules, and CI/CD pipeline with GitHub Actions.",
    icon: TestTube,
    color: "from-rose-500 to-rose-600",
    bgColor: "bg-rose-50",
    textColor: "text-rose-600"
  },
  {
    step: "06",
    title: "Deployment & Monitoring",
    desc: "FastAPI backend, React frontend, Docker containerization, deployed on cloud with model drift monitoring via Evidently AI.",
    icon: Rocket,
    color: "from-cyan-500 to-cyan-600",
    bgColor: "bg-cyan-50",
    textColor: "text-cyan-600"
  }
];

export default function ProjectOverview() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Project Pipeline
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600">
            End-to-end ML lifecycle — from raw data to deployed model — following industry best practices.
          </p>
        </div>

        <div className="mt-16 space-y-8">
          {timeline.map((item, index) => (
            <div key={item.step} className="group relative">
              {/* Connector line */}
              {index < timeline.length - 1 && (
                <div className="absolute left-8 top-16 hidden h-16 w-0.5 bg-slate-200 md:block" />
              )}
              <div className={`flex flex-col gap-4 md:flex-row ${index % 2 === 1 ? "md:flex-row-reverse" : ""}`}>
                {/* Icon */}
                <div className={`flex-shrink-0 ${index % 2 === 1 ? "md:ml-auto" : ""}`}>
                  <div className={`inline-flex h-16 w-16 items-center justify-center rounded-2xl ${item.bgColor} shadow-sm transition-transform group-hover:scale-105`}>
                    <item.icon className={`h-7 w-7 ${item.textColor}`} />
                  </div>
                </div>

                {/* Content */}
                <div className={`flex-1 ${index % 2 === 1 ? "md:text-right" : ""}`}>
                  <div className="inline-flex items-center gap-2">
                    <span className={`rounded-full ${item.bgColor} px-2.5 py-0.5 text-xs font-semibold ${item.textColor}`}>
                      Step {item.step}
                    </span>
                  </div>
                  <h3 className="mt-2 text-lg font-semibold text-slate-900">{item.title}</h3>
                  <p className="mt-1 max-w-xl text-sm leading-relaxed text-slate-500">
                    {item.desc}
                  </p>
                </div>

                {/* Number */}
                <div className={`hidden flex-shrink-0 md:block ${index % 2 === 1 ? "md:order-first" : ""}`}>
                  <div className="flex h-16 w-16 items-center justify-center">
                    <span className="text-3xl font-bold text-slate-200">0{index + 1}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
