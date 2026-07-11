import { useState } from "react";
import PredictionForm from "../components/prediction/PredictionForm";
import PredictionResultCard from "../components/prediction/PredictionResult";
import { HouseFeatures, PredictionResult } from "../types";
import { getPrediction } from "../data/model";
import { Brain, DollarSign, Info } from "lucide-react";

export default function PredictionPage() {
  const [result, setResult] = useState<PredictionResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handlePredict = (features: HouseFeatures) => {
    setIsLoading(true);
    
    // Simulate processing time for realistic UX
    setTimeout(() => {
      const prediction = getPrediction(features);
      setResult(prediction);
      setIsLoading(false);
    }, 800);
  };

  const handleNewPrediction = () => {
    setResult(null);
    // Scroll to form
    document.getElementById("prediction-form")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-10 text-center">
          <div className="mb-4 inline-flex items-center rounded-full border border-indigo-200 bg-indigo-50 px-4 py-1.5 text-xs font-medium text-indigo-700">
            <Brain className="mr-1.5 h-3.5 w-3.5" />
            ML-Powered Prediction
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            House Price Predictor
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-base text-slate-600">
            Enter your property details below and our Linear Regression model (trained on the Boston Housing Dataset)
            will estimate the market value.
          </p>
        </div>

        {/* Info box */}
        <div className="mb-8 rounded-xl border border-blue-200 bg-blue-50 p-4">
          <div className="flex items-start gap-3">
            <Info className="mt-0.5 h-4 w-4 flex-shrink-0 text-blue-600" />
            <div className="text-sm text-blue-800">
              <p className="font-medium">About the Model</p>
              <p className="mt-1 text-blue-600/80">
                This predictor uses a Multiple Linear Regression model trained on 506 samples from the Boston Housing Dataset.
                The model achieves an R² score of 0.741. Predictions are in USD and represent estimated median house values
                in thousands of dollars (circa 1970s Boston-area pricing).
              </p>
            </div>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-5">
          {/* Form */}
          <div className={`${result ? "lg:col-span-3" : "lg:col-span-5 lg:max-w-4xl lg:mx-auto"}`}>
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <PredictionForm onPredict={handlePredict} isLoading={isLoading} />
            </div>
          </div>

          {/* Result */}
          {result && (
            <div className="lg:col-span-2">
              <div className="sticky top-24">
                <div className="mb-3 flex items-center gap-2">
                  <DollarSign className="h-4 w-4 text-emerald-600" />
                  <span className="text-sm font-semibold text-emerald-700">Prediction Result</span>
                </div>
                <PredictionResultCard result={result} onNewPrediction={handleNewPrediction} />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
