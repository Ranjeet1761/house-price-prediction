import { Heart, ExternalLink } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          {/* Brand */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 shadow-sm">
                <span className="text-xs font-bold text-white">HP</span>
              </div>
              <span className="text-base font-semibold text-slate-900">
                HousePrice<span className="text-indigo-600">Pro</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed text-slate-500">
              A production-grade house price prediction system built with machine learning,
              featuring interactive EDA, model comparison, and real-time predictions.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400">
              Explore
            </h3>
            <ul className="space-y-2">
              <li>
                <a href="/prediction" className="text-sm text-slate-500 transition-colors hover:text-indigo-600">
                  Price Prediction
                </a>
              </li>
              <li>
                <a href="/eda" className="text-sm text-slate-500 transition-colors hover:text-indigo-600">
                  EDA Dashboard
                </a>
              </li>
              <li>
                <a href="/dashboard" className="text-sm text-slate-500 transition-colors hover:text-indigo-600">
                  Analytics Dashboard
                </a>
              </li>
              <li>
                <a href="/map" className="text-sm text-slate-500 transition-colors hover:text-indigo-600">
                  Property Map
                </a>
              </li>
              <li>
                <a href="/models" className="text-sm text-slate-500 transition-colors hover:text-indigo-600">
                  Model Comparison
                </a>
              </li>
              <li>
                <a href="/monitoring" className="text-sm text-slate-500 transition-colors hover:text-indigo-600">
                  Drift Monitoring
                </a>
              </li>
            </ul>
          </div>

          {/* Tech Stack */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400">
              Tech Stack
            </h3>
            <div className="flex flex-wrap gap-2">
              {["React", "TypeScript", "Tailwind CSS", "Recharts", "Vite", "ML.js"].map((tech) => (
                <span
                  key={tech}
                  className="inline-flex items-center rounded-full bg-white px-2.5 py-0.5 text-xs font-medium text-slate-600 shadow-sm ring-1 ring-slate-200"
                >
                  {tech}
                </span>
              ))}
            </div>
            <div className="flex gap-3 pt-2">
              <a href="#" className="text-slate-400 transition-colors hover:text-slate-600" aria-label="GitHub">
                <ExternalLink className="h-4.5 w-4.5" />
              </a>
              <a href="#" className="text-slate-400 transition-colors hover:text-slate-600" aria-label="LinkedIn">
                <ExternalLink className="h-4.5 w-4.5" />
              </a>
              <a href="#" className="text-slate-400 transition-colors hover:text-slate-600" aria-label="Twitter">
                <ExternalLink className="h-4.5 w-4.5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-200 pt-6 text-center">
          <p className="flex items-center justify-center gap-1 text-xs text-slate-400">
            Built with <Heart className="h-3 w-3 text-red-400" /> by Your Name &mdash; 2026 Portfolio Project
          </p>
        </div>
      </div>
    </footer>
  );
}
