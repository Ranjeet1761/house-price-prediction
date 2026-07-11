"""
Model evaluation, interpretation, and visualization utilities.
Includes SHAP analysis, residual plots, and comparison reports.
"""

import numpy as np
import pandas as pd
import matplotlib.pyplot as plt
import seaborn as sns
from typing import Dict, List, Any, Optional
import shap

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)


class ModelExplainer:
    """
    Model interpretation using SHAP values and feature importance analysis.
    """
    
    def __init__(self, model, X_train: pd.DataFrame, feature_names: List[str]):
        self.model = model
        self.X_train = X_train
        self.feature_names = feature_names
        self.explainer = None
        self.shap_values = None
    
    def compute_shap_values(self, X_sample: Optional[pd.DataFrame] = None):
        """
        Compute SHAP values for model explainability.
        """
        if X_sample is None:
            X_sample = self.X_train.sample(min(100, len(self.X_train)), random_state=42)
        
        try:
            self.explainer = shap.Explainer(self.model, X_sample)
            self.shap_values = self.explainer(X_sample)
            logger.info("SHAP values computed successfully")
        except Exception as e:
            logger.warning(f"Tree explainer failed, trying linear explainer: {e}")
            try:
                self.explainer = shap.LinearExplainer(self.model, X_sample)
                self.shap_values = self.explainer.shap_values(X_sample)
                logger.info("Linear SHAP explainer used")
            except Exception as e2:
                logger.error(f"SHAP computation failed: {e2}")
    
    def plot_feature_importance(self, save_path: Optional[str] = None):
        """Generate feature importance bar plot."""
        if self.shap_values is None:
            self.compute_shap_values()
        
        plt.figure(figsize=(10, 6))
        shap.summary_plot(self.shap_values, self.X_train, 
                         feature_names=self.feature_names,
                         plot_type="bar", show=False)
        plt.title("Feature Importance (SHAP)", fontsize=14, fontweight="bold")
        plt.tight_layout()
        
        if save_path:
            plt.savefig(save_path, dpi=150, bbox_inches="tight")
            logger.info(f"Feature importance plot saved to {save_path}")
        plt.show()
    
    def plot_summary(self, save_path: Optional[str] = None):
        """Generate SHAP summary plot."""
        if self.shap_values is None:
            self.compute_shap_values()
        
        plt.figure(figsize=(10, 8))
        shap.summary_plot(self.shap_values, self.X_train,
                         feature_names=self.feature_names,
                         show=False)
        plt.title("SHAP Summary Plot", fontsize=14, fontweight="bold")
        plt.tight_layout()
        
        if save_path:
            plt.savefig(save_path, dpi=150, bbox_inches="tight")
        plt.show()


def plot_residuals(y_true: np.ndarray, y_pred: np.ndarray, 
                   model_name: str = "Model",
                   save_path: Optional[str] = None):
    """
    Plot residual analysis: residuals vs fitted, histogram, Q-Q plot.
    """
    residuals = y_true - y_pred
    
    fig, axes = plt.subplots(1, 3, figsize=(15, 4))
    
    # Residuals vs Fitted
    axes[0].scatter(y_pred, residuals, alpha=0.5, s=30)
    axes[0].axhline(y=0, color="red", linestyle="--", alpha=0.7)
    axes[0].set_xlabel("Fitted Values")
    axes[0].set_ylabel("Residuals")
    axes[0].set_title(f"{model_name}: Residuals vs Fitted")
    axes[0].grid(True, alpha=0.3)
    
    # Histogram of residuals
    axes[1].hist(residuals, bins=30, edgecolor="white", alpha=0.7)
    axes[1].set_xlabel("Residuals")
    axes[1].set_ylabel("Frequency")
    axes[1].set_title("Distribution of Residuals")
    axes[1].grid(True, alpha=0.3)
    
    # Q-Q plot
    from scipy import stats
    stats.probplot(residuals, dist="norm", plot=axes[2])
    axes[2].set_title("Q-Q Plot")
    axes[2].grid(True, alpha=0.3)
    
    plt.tight_layout()
    
    if save_path:
        plt.savefig(save_path, dpi=150, bbox_inches="tight")
    plt.show()


def generate_model_report(all_results: Dict[str, Dict], 
                          save_path: Optional[str] = None) -> pd.DataFrame:
    """
    Generate comprehensive comparison report for all trained models.
    
    Returns:
        DataFrame with all metrics sorted by R²
    """
    rows = []
    for model_name, metrics in all_results.items():
        rows.append({
            "Model": model_name.replace("_", " ").title(),
            "R²": metrics.get("test_r2", 0),
            "RMSE": metrics.get("test_rmse", 0),
            "MAE": metrics.get("test_mae", 0),
            "MAPE (%)": metrics.get("test_mape", 0),
            "CV R² (Mean)": metrics.get("cv_r2_mean", 0),
            "CV R² (Std)": metrics.get("cv_r2_std", 0),
            "Training Time (s)": metrics.get("training_time_seconds", 0)
        })
    
    df = pd.DataFrame(rows)
    df = df.sort_values("R²", ascending=False).reset_index(drop=True)
    
    # Highlight best model
    logger.info(f"\n{'='*60}")
    logger.info(f"MODEL COMPARISON REPORT")
    logger.info(f"{'='*60}")
    logger.info(f"\n{df.to_string(index=False)}")
    logger.info(f"\n🏆 Best Model: {df.iloc[0]['Model']} (R² = {df.iloc[0]['R²']:.4f})")
    
    if save_path:
        df.to_csv(save_path, index=False)
        logger.info(f"Report saved to {save_path}")
    
    return df


if __name__ == "__main__":
    from data.load_data import load_boston_dataset
    from data.preprocessing import PreprocessingPipeline
    from models.train import train_all_models
    
    X, y = load_boston_dataset()
    pipeline = PreprocessingPipeline()
    X_train, X_test, y_train, y_test = pipeline.fit_transform(X, y)
    
    # Train models
    results = train_all_models(X_train, y_train, X_test, y_test, log_mlflow=False)
    
    # Generate report
    metrics_only = {name: metrics for name, (_, metrics) in results.items()}
    report = generate_model_report(metrics_only)
    
    # Explain best model (random forest as example)
    if "random_forest" in results:
        rf_model, _ = results["random_forest"]
        explainer = ModelExplainer(rf_model, X_train, list(X_train.columns))
        explainer.compute_shap_values()
        explainer.plot_feature_importance()
