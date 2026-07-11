"""
Model training pipeline with multiple algorithms, cross-validation,
and experiment tracking via MLflow.
"""

import numpy as np
import pandas as pd
from typing import Dict, List, Tuple, Any, Optional
from sklearn.linear_model import LinearRegression, Ridge, Lasso
from sklearn.ensemble import RandomForestRegressor, StackingRegressor
from sklearn.model_selection import cross_val_score, KFold
from sklearn.metrics import r2_score, mean_squared_error, mean_absolute_error
import xgboost as xgb
import lightgbm as lgb
import catboost as cb
import mlflow
import mlflow.sklearn
import logging
import time
import joblib
from pathlib import Path

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Model registry with configurations
MODEL_REGISTRY = {
    "linear_regression": {
        "model": LinearRegression(),
        "params": {"fit_intercept": True}
    },
    "ridge": {
        "model": Ridge(),
        "params": {"alpha": 1.0}
    },
    "lasso": {
        "model": Lasso(),
        "params": {"alpha": 0.1, "max_iter": 10000}
    },
    "random_forest": {
        "model": RandomForestRegressor(),
        "params": {
            "n_estimators": 100,
            "max_depth": 15,
            "min_samples_split": 5,
            "random_state": 42
        }
    },
    "xgboost": {
        "model": xgb.XGBRegressor(),
        "params": {
            "n_estimators": 500,
            "learning_rate": 0.05,
            "max_depth": 6,
            "subsample": 0.8,
            "colsample_bytree": 0.8,
            "random_state": 42
        }
    },
    "lightgbm": {
        "model": lgb.LGBMRegressor(),
        "params": {
            "n_estimators": 500,
            "learning_rate": 0.05,
            "num_leaves": 31,
            "subsample": 0.8,
            "colsample_bytree": 0.8,
            "random_state": 42,
            "verbose": -1
        }
    },
    "catboost": {
        "model": cb.CatBoostRegressor(),
        "params": {
            "iterations": 500,
            "learning_rate": 0.05,
            "depth": 6,
            "subsample": 0.8,
            "random_seed": 42,
            "verbose": 0
        }
    }
}


def evaluate_model(y_true: np.ndarray, y_pred: np.ndarray) -> Dict[str, float]:
    """
    Calculate comprehensive evaluation metrics.
    
    Returns:
        Dictionary with R², RMSE, MAE, MAPE metrics
    """
    mse = mean_squared_error(y_true, y_pred)
    rmse = np.sqrt(mse)
    mae = mean_absolute_error(y_true, y_pred)
    r2 = r2_score(y_true, y_pred)
    
    # MAPE calculation (avoid division by zero)
    mask = y_true != 0
    mape = np.mean(np.abs((y_true[mask] - y_pred[mask]) / y_true[mask])) * 100
    
    return {
        "r2": r2,
        "rmse": rmse,
        "mae": mae,
        "mape": mape
    }


def cross_validate_model(model, X: pd.DataFrame, y: pd.Series, 
                         n_folds: int = 5) -> Dict[str, float]:
    """
    Perform k-fold cross-validation.
    
    Returns:
        Dictionary with mean and std of R² scores
    """
    kfold = KFold(n_splits=n_folds, shuffle=True, random_state=42)
    cv_scores = cross_val_score(model, X, y, cv=kfold, scoring="r2")
    
    return {
        "cv_mean": cv_scores.mean(),
        "cv_std": cv_scores.std(),
        "cv_scores": cv_scores.tolist()
    }


def train_model(model_name: str, X_train: pd.DataFrame, y_train: pd.Series,
                X_test: pd.DataFrame, y_test: pd.Series,
                params: Optional[Dict] = None,
                log_mlflow: bool = True) -> Tuple[Any, Dict]:
    """
    Train a single model with specified parameters.
    
    Args:
        model_name: Key from MODEL_REGISTRY
        X_train, y_train: Training data
        X_test, y_test: Test data
        params: Optional override parameters
        log_mlflow: Whether to log to MLflow
    
    Returns:
        Tuple of (trained_model, metrics_dict)
    """
    if model_name not in MODEL_REGISTRY:
        raise ValueError(f"Unknown model: {model_name}. Available: {list(MODEL_REGISTRY.keys())}")
    
    config = MODEL_REGISTRY[model_name]
    model_config = config["params"].copy()
    if params:
        model_config.update(params)
    
    model = config["model"].__class__(**model_config)
    
    start_time = time.time()
    
    with mlflow.start_run(run_name=model_name, nested=True) if log_mlflow else _noop():
        model.fit(X_train, y_train)
        training_time = time.time() - start_time
        
        # Predictions
        y_pred_train = model.predict(X_train)
        y_pred_test = model.predict(X_test)
        
        # Evaluation
        train_metrics = evaluate_model(y_train.values, y_pred_train)
        test_metrics = evaluate_model(y_test.values, y_pred_test)
        
        # Cross-validation
        cv_results = cross_validate_model(model, X_train, y_train)
        
        metrics = {
            **{f"train_{k}": v for k, v in train_metrics.items()},
            **{f"test_{k}": v for k, v in test_metrics.items()},
            **{"cv_r2_mean": cv_results["cv_mean"], "cv_r2_std": cv_results["cv_std"]},
            "training_time_seconds": training_time
        }
        
        if log_mlflow:
            mlflow.log_params(model_config)
            mlflow.log_metrics(metrics)
            mlflow.sklearn.log_model(model, model_name)
        
        logger.info(f"{model_name}: R²={test_metrics['r2']:.4f}, "
                   f"RMSE={test_metrics['rmse']:.4f}, "
                   f"MAE={test_metrics['mae']:.4f}, "
                   f"Time={training_time:.2f}s")
    
    return model, metrics


def train_stacking_ensemble(X_train: pd.DataFrame, y_train: pd.Series,
                            X_test: pd.DataFrame, y_test: pd.Series,
                            log_mlflow: bool = True) -> Tuple[Any, Dict]:
    """
    Train a stacking ensemble using the best performing base models.
    """
    base_models = [
        ("xgb", xgb.XGBRegressor(n_estimators=300, learning_rate=0.05, 
                                  max_depth=6, random_state=42, verbosity=0)),
        ("lgbm", lgb.LGBMRegressor(n_estimators=300, learning_rate=0.05,
                                    num_leaves=31, random_state=42, verbose=-1)),
        ("rf", RandomForestRegressor(n_estimators=100, max_depth=15,
                                      random_state=42))
    ]
    
    meta_learner = Ridge(alpha=1.0)
    
    ensemble = StackingRegressor(
        estimators=base_models,
        final_estimator=meta_learner,
        cv=5
    )
    
    start_time = time.time()
    
    with mlflow.start_run(run_name="stacking_ensemble", nested=True) if log_mlflow else _noop():
        ensemble.fit(X_train, y_train)
        training_time = time.time() - start_time
        
        y_pred = ensemble.predict(X_test)
        metrics = evaluate_model(y_test.values, y_pred)
        cv_results = cross_validate_model(ensemble, X_train, y_train)
        
        full_metrics = {
            **{f"test_{k}": v for k, v in metrics.items()},
            "cv_r2_mean": cv_results["cv_mean"],
            "cv_r2_std": cv_results["cv_std"],
            "training_time_seconds": training_time
        }
        
        if log_mlflow:
            mlflow.log_metrics(full_metrics)
            mlflow.sklearn.log_model(ensemble, "stacking_ensemble")
        
        logger.info(f"Stacking Ensemble: R²={metrics['r2']:.4f}, "
                   f"RMSE={metrics['rmse']:.4f}, Time={training_time:.2f}s")
    
    return ensemble, full_metrics


def train_all_models(X_train: pd.DataFrame, y_train: pd.Series,
                     X_test: pd.DataFrame, y_test: pd.Series,
                     log_mlflow: bool = True) -> Dict[str, Tuple[Any, Dict]]:
    """
    Train all models in the registry and return results.
    
    Returns:
        Dictionary mapping model_name -> (model, metrics)
    """
    results = {}
    
    mlflow.set_experiment("house_price_prediction")
    
    for model_name in MODEL_REGISTRY:
        try:
            model, metrics = train_model(
                model_name, X_train, y_train, X_test, y_test,
                log_mlflow=log_mlflow
            )
            results[model_name] = (model, metrics)
        except Exception as e:
            logger.error(f"Failed to train {model_name}: {e}")
    
    # Train stacking ensemble
    try:
        ensemble, ensemble_metrics = train_stacking_ensemble(
            X_train, y_train, X_test, y_test, log_mlflow=log_mlflow
        )
        results["stacking_ensemble"] = (ensemble, ensemble_metrics)
    except Exception as e:
        logger.error(f"Failed to train stacking ensemble: {e}")
    
    return results


def save_model(model, path: str):
    """Save trained model to disk."""
    path = Path(path)
    path.parent.mkdir(parents=True, exist_ok=True)
    joblib.dump(model, path)
    logger.info(f"Model saved to {path}")


def load_model(path: str):
    """Load trained model from disk."""
    model = joblib.load(path)
    logger.info(f"Model loaded from {path}")
    return model


class _noop:
    """Context manager that does nothing (used when MLflow logging is disabled)."""
    def __enter__(self):
        return self
    def __exit__(self, *args):
        pass


if __name__ == "__main__":
    from data.load_data import load_boston_dataset
    from data.preprocessing import PreprocessingPipeline
    
    print("=" * 60)
    print("HOUSE PRICE PREDICTION - MODEL TRAINING")
    print("=" * 60)
    
    # Load and preprocess data
    X, y = load_boston_dataset()
    pipeline = PreprocessingPipeline()
    X_train, X_test, y_train, y_test = pipeline.fit_transform(X, y)
    
    # Train all models
    results = train_all_models(X_train, y_train, X_test, y_test, log_mlflow=False)
    
    # Print comparison table
    print(f"\n{'Model':<20} {'R²':<10} {'RMSE':<10} {'MAE':<10} {'Time':<10}")
    print("-" * 60)
    for name, (_, metrics) in sorted(results.items(), 
                                      key=lambda x: x[1][1].get("test_r2", 0), 
                                      reverse=True):
        print(f"{name:<20} {metrics.get('test_r2', 0):<10.4f} "
              f"{metrics.get('test_rmse', 0):<10.4f} "
              f"{metrics.get('test_mae', 0):<10.4f} "
              f"{metrics.get('training_time_seconds', 0):<10.2f}")
