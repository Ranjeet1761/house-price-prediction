import { BarChart3, TrendingUp, PieChart, ScatterChart } from "lucide-react";
import CorrelationHeatmap from "../components/eda/CorrelationHeatmap";
import PriceDistributionChart from "../components/eda/PriceDistribution";
import FeatureImportanceChart from "../components/eda/FeatureImportanceChart";
import ScatterPlotChart from "../components/eda/ScatterPlot";
import { EDASummaryData } from "../data/bostonData";

const sections = [
  {
    id: "distribution",
    title: "Price Distribution",
    desc: "The distribution of median house values shows a right-skewed pattern with most properties clustering between $150k-$250k.",
    icon: TrendingUp,
    component: "priceDistribution"
  },
  {
    id: "correlation",
    title: "Correlation Matrix",
    desc: "Rooms per dwelling (0.70) and lower status percentage (-0.74) show the strongest correlations with house prices.",
    icon: PieChart,
    component: "correlation"
  },
  {
    id: "importance",
    title: "Feature Importance",
    desc: "Random Forest analysis reveals that average room count and LSTAT are the dominant predictors of house value.",
    icon: BarChart3,
    component: "featureImportance"
  },
  {
    id: "scatter",
    title: "Rooms vs Price",
    desc: "A clear positive correlation exists between the number of rooms and median house value, though with significant variance.",
    icon: ScatterChart,
    component: "scatterPlot"
  }
];

export default function EDAPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-10 text-center">
          <div className="mb-4 inline-flex items-center rounded-full border border-violet-200 bg-violet-50 px-4 py-1.5 text-xs font-medium text-violet-700">
            <BarChart3 className="mr-1.5 h-3.5 w-3.5" />
            Exploratory Data Analysis
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            EDA Dashboard
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-base text-slate-600">
            Comprehensive exploratory analysis of the Boston Housing Dataset with interactive visualizations
            and statistical insights.
          </p>
        </div>

        {/* Summary Stats */}
        <div className="mb-10 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-8">
          {[
            { label: "Total Samples", value: EDASummaryData.totalSamples },
            { label: "Features", value: EDASummaryData.features },
            { label: "Avg Price", value: `$${(EDASummaryData.avgPrice / 1000).toFixed(0)}k` },
            { label: "Median Price", value: `$${(EDASummaryData.medianPrice / 1000).toFixed(0)}k` },
            { label: "Min Price", value: `$${(EDASummaryData.minPrice / 1000).toFixed(0)}k` },
            { label: "Max Price", value: `$${(EDASummaryData.maxPrice / 1000).toFixed(0)}k` },
            { label: "Avg Rooms", value: EDASummaryData.avgRooms.toFixed(1) },
            { label: "Avg Age", value: `${EDASummaryData.avgAge.toFixed(0)}%` },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-slate-200 bg-white p-3 text-center shadow-sm"
            >
              <div className="text-lg font-bold text-indigo-600">{stat.value}</div>
              <div className="mt-0.5 text-[10px] font-medium text-slate-500">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Charts */}
        <div className="space-y-8">
          {/* Price Distribution */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-4">
              <h2 className="text-lg font-semibold text-slate-900">Price Distribution</h2>
              <p className="mt-1 text-sm text-slate-500">
                {sections.find(s => s.id === "distribution")?.desc}
              </p>
            </div>
            <PriceDistributionChart />
          </div>

          {/* Correlation Heatmap */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-4">
              <h2 className="text-lg font-semibold text-slate-900">Correlation Matrix</h2>
              <p className="mt-1 text-sm text-slate-500">
                {sections.find(s => s.id === "correlation")?.desc}
              </p>
            </div>
            <CorrelationHeatmap />
          </div>

          {/* Two column layout for smaller charts */}
          <div className="grid gap-8 lg:grid-cols-2">
            {/* Feature Importance */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="mb-4">
                <h2 className="text-lg font-semibold text-slate-900">Feature Importance</h2>
                <p className="mt-1 text-sm text-slate-500">
                  {sections.find(s => s.id === "importance")?.desc}
                </p>
              </div>
              <FeatureImportanceChart />
            </div>

            {/* Scatter Plot */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="mb-4">
                <h2 className="text-lg font-semibold text-slate-900">Rooms vs Price</h2>
                <p className="mt-1 text-sm text-slate-500">
                  {sections.find(s => s.id === "scatter")?.desc}
                </p>
              </div>
              <ScatterPlotChart />
            </div>
          </div>
        </div>

        {/* Statistical Insights */}
        <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-lg font-semibold text-slate-900">Key Statistical Insights</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: "Strongest Predictors",
                insight: "Avg Rooms (r=0.70) and LSTAT (r=-0.74) are the most influential features, explaining ~55% of price variance combined."
              },
              {
                title: "Multicollinearity",
                insight: "High correlation between TAX and RAD (r=0.91) suggests redundancy. Dimensionality reduction could improve model stability."
              },
              {
                title: "Non-Linear Relationships",
                insight: "Price distribution is right-skewed. Log transformation of the target variable may improve linear model performance."
              },
              {
                title: "Outlier Presence",
                insight: "Maximum price ($508k) is 2.3x the median ($212k), indicating potential outliers in affluent neighborhoods."
              },
              {
                title: "Spatial Dependencies",
                insight: "CRIM (crime rate) shows moderate negative correlation with price, suggesting neighborhood safety premiums."
              },
              {
                title: "Data Quality",
                insight: "The dataset has no missing values. However, features like CHAS (binary) may benefit from specialized treatment."
              }
            ].map((item) => (
              <div key={item.title} className="rounded-xl border border-slate-100 bg-slate-50 p-4">
                <h3 className="text-sm font-semibold text-slate-800">{item.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-500">{item.insight}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
