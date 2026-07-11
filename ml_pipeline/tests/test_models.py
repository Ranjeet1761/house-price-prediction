"""
Unit tests for model training and evaluation.
"""

import pytest
import numpy as np
import pandas as pd
from sklearn.linear_model import LinearRegression
from models.train import evaluate_model, cross_validate_model, train_model
from models.evaluate import generate_model_report


@pytest.fixture
def sample_training_data():
    """Create small dataset for quick model testing."""
    np.random.seed(42)
    n = 100
    X = pd.DataFrame({
        "RM": np.random.uniform(4, 8, n),
        "LSTAT": np.random.uniform(2, 35, n),
        "CRIM": np.random.uniform(0, 50, n),
        "AGE": np.random.uniform(10, 100, n),
    })
    # Generate target with known relationship
    y = 30 + 5 * X["RM"] - 0.5 * X["LSTAT"] - 0.1 * X["CRIM"] + np.random.normal(0, 2, n)
    y = pd.Series(y, name="MEDV")
    return X, y


class TestModelEvaluation:
    
    def test_evaluate_metrics_shape(self):
        y_true = np.array([20, 25, 30, 35, 40])
        y_pred = np.array([21, 24, 31, 34, 39])
        
        metrics = evaluate_model(y_true, y_pred)
        
        assert "r2" in metrics
        assert "rmse" in metrics
        assert "mae" in metrics
        assert "mape" in metrics
        assert all(v >= 0 for v in metrics.values())
    
    def test_perfect_prediction(self):
        y_true = np.array([20, 25, 30])
        y_pred = np.array([20, 25, 30])
        
        metrics = evaluate_model(y_true, y_pred)
        assert metrics["r2"] == 1.0
        assert metrics["rmse"] == 0.0
        assert metrics["mae"] == 0.0
        assert metrics["mape"] == 0.0
    
    def test_cross_validation(self, sample_training_data):
        X, y = sample_training_data
        model = LinearRegression()
        cv_results = cross_validate_model(model, X, y, n_folds=3)
        
        assert "cv_mean" in cv_results
        assert "cv_std" in cv_results
        assert "cv_scores" in cv_results
        assert len(cv_results["cv_scores"]) == 3
        assert -1 <= cv_results["cv_mean"] <= 1


class TestModelTraining:
    
    def test_train_linear_regression(self, sample_training_data):
        X, y = sample_training_data
        X_train, X_test = X.iloc[:80], X.iloc[80:]
        y_train, y_test = y.iloc[:80], y.iloc[80:]
        
        model, metrics = train_model(
            "linear_regression", X_train, y_train, X_test, y_test,
            log_mlflow=False
        )
        
        assert model is not None
        assert metrics["test_r2"] > 0.5  # Should perform reasonably
        assert metrics["test_rmse"] < 10
        assert metrics["test_mae"] < 8
    
    def test_train_random_forest(self, sample_training_data):
        X, y = sample_training_data
        X_train, X_test = X.iloc[:80], X.iloc[80:]
        y_train, y_test = y.iloc[:80], y.iloc[80:]
        
        model, metrics = train_model(
            "random_forest", X_train, y_train, X_test, y_test,
            params={"n_estimators": 20, "max_depth": 5},
            log_mlflow=False
        )
        
        assert model is not None
        assert metrics["test_r2"] > 0.5
        assert "training_time_seconds" in metrics


class TestModelReport:
    
    def test_generate_report(self):
        results = {
            "model_a": {"test_r2": 0.85, "test_rmse": 3.5, "test_mae": 2.5, 
                       "test_mape": 12.0, "cv_r2_mean": 0.82, 
                       "cv_r2_std": 0.03, "training_time_seconds": 1.5},
            "model_b": {"test_r2": 0.90, "test_rmse": 2.8, "test_mae": 2.0,
                       "test_mape": 9.5, "cv_r2_mean": 0.88,
                       "cv_r2_std": 0.02, "training_time_seconds": 3.2},
        }
        
        report = generate_model_report(results)
        
        assert isinstance(report, pd.DataFrame)
        assert len(report) == 2
        # Should be sorted by R² descending
        assert report.iloc[0]["R²"] == 0.90
        assert report.iloc[1]["R²"] == 0.85
