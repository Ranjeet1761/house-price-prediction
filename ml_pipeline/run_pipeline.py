#!/usr/bin/env python3
"""
End-to-end pipeline runner for House Price Prediction.
Orchestrates data loading, preprocessing, model training, evaluation, and deployment.

Usage:
    python run_pipeline.py              # Full pipeline
    python run_pipeline.py --skip-tune  # Skip hyperparameter tuning
    python run_pipeline.py --quick      # Quick run (fewer models)
"""

import argparse
import logging
from pathlib import Path

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s | %(levelname)s | %(message)s",
    datefmt="%H:%M:%S"
)
logger = logging.getLogger(__name__)


def main():
    parser = argparse.ArgumentParser(description="House Price Prediction Pipeline")
    parser.add_argument("--skip-tune", action="store_true", help="Skip hyperparameter tuning")
    parser.add_argument("--quick", action="store_true", help="Quick run with default settings")
    parser.add_argument("--log-mlflow", action="store_true", help="Enable MLflow logging")
    args = parser.parse_args()
    
    print("\n" + "=" * 60)
    print("🏠 HOUSE PRICE PREDICTION — END-TO-END PIPELINE")
    print("=" * 60 + "\n")
    
    # Step 1: Data Loading
    print("📥 Step 1: Loading Data")
    print("-" * 40)
    from data.load_data import load_boston_dataset, get_data_summary
    X, y = load_boston_dataset()
    summary = get_data_summary(X, y)
    print(f"   ✓ Loaded {summary['total_samples']} samples with {summary['num_features']} features")
    print(f"   ✓ Price range: ${summary['target_min']*1000:.0f} - ${summary['target_max']*1000:.0f}")
    print(f"   ✓ Missing values: {summary['missing_values']}\n")
    
    # Step 2: Preprocessing
    print("🔧 Step 2: Preprocessing & Feature Engineering")
    print("-" * 40)
    from data.preprocessing import PreprocessingPipeline
    pipeline = PreprocessingPipeline(scaler_type="standard")
    X_train, X_test, y_train, y_test = pipeline.fit_transform(
        X, y, engineer_features=not args.quick
    )
    print(f"   ✓ Training set: {X_train.shape}")
    print(f"   ✓ Test set: {X_test.shape}")
    print(f"   ✓ Features after engineering: {X_train.shape[1]}\n")
    
    # Step 3: Hyperparameter Tuning (optional)
    if not args.skip_tune and not args.quick:
        print("🎯 Step 3: Hyperparameter Tuning (Optuna)")
        print("-" * 40)
        # This would take time; in quick mode we skip it
        print("   Running hyperparameter optimization...")
        from models.tune import tune_random_forest, tune_xgboost
        rf_best = tune_random_forest(X_train, y_train, n_trials=20)
        xgb_best = tune_xgboost(X_train, y_train, n_trials=20)
        print(f"   ✓ Random Forest best params: {rf_best}")
        print(f"   ✓ XGBoost best params: {xgb_best}\n")
    else:
        print("🎯 Step 3: Hyperparameter Tuning (skipped)\n")
    
    # Step 4: Model Training
    print("🤖 Step 4: Model Training")
    print("-" * 40)
    from models.train import train_all_models
    results = train_all_models(
        X_train, y_train, X_test, y_test,
        log_mlflow=args.log_mlflow
    )
    print(f"   ✓ Trained {len(results)} models\n")
    
    # Step 5: Evaluation & Report
    print("📊 Step 5: Model Evaluation")
    print("-" * 40)
    from models.evaluate import generate_model_report, ModelExplainer, plot_residuals
    metrics_only = {name: metrics for name, (_, metrics) in results.items()}
    report = generate_model_report(metrics_only)
    
    # Save report
    output_dir = Path("outputs")
    output_dir.mkdir(exist_ok=True)
    report.to_csv(output_dir / "model_comparison.csv", index=False)
    
    # Explain the best model
    best_model_name = report.iloc[0]["Model"].lower().replace(" ", "_")
    if best_model_name in results:
        best_model, _ = results[best_model_name]
        print(f"\n🔍 Generating SHAP explanations for {best_model_name}...")
        try:
            explainer = ModelExplainer(best_model, X_train, list(X_train.columns))
            explainer.compute_shap_values()
            explainer.plot_feature_importance(
                save_path=str(output_dir / "feature_importance.png")
            )
            print(f"   ✓ SHAP analysis saved to outputs/")
        except Exception as e:
            print(f"   ⚠ SHAP analysis skipped: {e}")
    
    # Step 6: Save best model
    print(f"\n💾 Saving best model...")
    from models.train import save_model
    best_model_path = "models/artifacts/best_model.pkl"
    save_model(best_model, best_model_path)
    print(f"   ✓ Model saved to {best_model_path}")
    
    print("\n" + "=" * 60)
    print("✅ PIPELINE COMPLETE!")
    print("=" * 60)
    print(f"\n📈 Best Model: {report.iloc[0]['Model']}")
    print(f"   R² Score: {report.iloc[0]['R²']:.4f}")
    print(f"   RMSE: ${report.iloc[0]['RMSE']*1000:.2f}")
    print(f"   MAE: ${report.iloc[0]['MAE']*1000:.2f}")
    print(f"\n📁 Outputs saved to:")
    print(f"   - outputs/model_comparison.csv")
    print(f"   - outputs/feature_importance.png")
    print(f"   - models/artifacts/best_model.pkl")
    print(f"\n🚀 Start the API with: uvicorn api.main:app --reload\n")


if __name__ == "__main__":
    main()
