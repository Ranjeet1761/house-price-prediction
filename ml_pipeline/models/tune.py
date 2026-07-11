"""
Hyperparameter tuning using Optuna optimization framework.
"""

import optuna
import numpy as np
import pandas as pd
from sklearn.model_selection import cross_val_score, KFold
from sklearn.ensemble import RandomForestRegressor
import xgboost as xgb
import lightgbm as lgb
import catboost as cb
import logging

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)


def tune_random_forest(X: pd.DataFrame, y: pd.Series, 
                       n_trials: int = 50) -> dict:
    """
    Tune Random Forest hyperparameters using Optuna.
    
    Returns:
        Best hyperparameters found
    """
    def objective(trial):
        params = {
            "n_estimators": trial.suggest_int("n_estimators", 50, 500),
            "max_depth": trial.suggest_int("max_depth", 3, 25),
            "min_samples_split": trial.suggest_int("min_samples_split", 2, 20),
            "min_samples_leaf": trial.suggest_int("min_samples_leaf", 1, 10),
            "max_features": trial.suggest_categorical("max_features", 
                                                       ["sqrt", "log2", None]),
        }
        
        model = RandomForestRegressor(**params, random_state=42)
        scores = cross_val_score(model, X, y, cv=5, scoring="r2")
        return scores.mean()
    
    study = optuna.create_study(direction="maximize", 
                                 pruner=optuna.pruners.MedianPruner())
    study.optimize(objective, n_trials=n_trials)
    
    logger.info(f"Best Random Forest params: {study.best_params}")
    logger.info(f"Best CV R²: {study.best_value:.4f}")
    
    return study.best_params


def tune_xgboost(X: pd.DataFrame, y: pd.Series,
                 n_trials: int = 50) -> dict:
    """
    Tune XGBoost hyperparameters using Optuna.
    """
    def objective(trial):
        params = {
            "n_estimators": trial.suggest_int("n_estimators", 100, 1000),
            "max_depth": trial.suggest_int("max_depth", 3, 12),
            "learning_rate": trial.suggest_float("learning_rate", 0.01, 0.3, log=True),
            "subsample": trial.suggest_float("subsample", 0.5, 1.0),
            "colsample_bytree": trial.suggest_float("colsample_bytree", 0.5, 1.0),
            "min_child_weight": trial.suggest_int("min_child_weight", 1, 10),
            "gamma": trial.suggest_float("gamma", 0, 5),
            "reg_alpha": trial.suggest_float("reg_alpha", 0, 5),
            "reg_lambda": trial.suggest_float("reg_lambda", 0, 5),
        }
        
        model = xgb.XGBRegressor(**params, random_state=42, verbosity=0)
        scores = cross_val_score(model, X, y, cv=5, scoring="r2")
        return scores.mean()
    
    study = optuna.create_study(direction="maximize")
    study.optimize(objective, n_trials=n_trials, show_progress_bar=False)
    
    logger.info(f"Best XGBoost params: {study.best_params}")
    logger.info(f"Best CV R²: {study.best_value:.4f}")
    
    return study.best_params


def tune_lightgbm(X: pd.DataFrame, y: pd.Series,
                  n_trials: int = 50) -> dict:
    """
    Tune LightGBM hyperparameters using Optuna.
    """
    def objective(trial):
        params = {
            "n_estimators": trial.suggest_int("n_estimators", 100, 1000),
            "num_leaves": trial.suggest_int("num_leaves", 15, 127),
            "max_depth": trial.suggest_int("max_depth", 3, 15),
            "learning_rate": trial.suggest_float("learning_rate", 0.01, 0.3, log=True),
            "subsample": trial.suggest_float("subsample", 0.5, 1.0),
            "colsample_bytree": trial.suggest_float("colsample_bytree", 0.5, 1.0),
            "min_child_samples": trial.suggest_int("min_child_samples", 5, 50),
            "reg_alpha": trial.suggest_float("reg_alpha", 0, 5),
            "reg_lambda": trial.suggest_float("reg_lambda", 0, 5),
        }
        
        model = lgb.LGBMRegressor(**params, random_state=42, verbose=-1)
        scores = cross_val_score(model, X, y, cv=5, scoring="r2")
        return scores.mean()
    
    study = optuna.create_study(direction="maximize")
    study.optimize(objective, n_trials=n_trials, show_progress_bar=False)
    
    logger.info(f"Best LightGBM params: {study.best_params}")
    logger.info(f"Best CV R²: {study.best_value:.4f}")
    
    return study.best_params


def tune_catboost(X: pd.DataFrame, y: pd.Series,
                  n_trials: int = 30) -> dict:
    """
    Tune CatBoost hyperparameters using Optuna.
    """
    def objective(trial):
        params = {
            "iterations": trial.suggest_int("iterations", 100, 1000),
            "depth": trial.suggest_int("depth", 4, 10),
            "learning_rate": trial.suggest_float("learning_rate", 0.01, 0.3, log=True),
            "subsample": trial.suggest_float("subsample", 0.5, 1.0),
            "colsample_bylevel": trial.suggest_float("colsample_bylevel", 0.5, 1.0),
            "min_data_in_leaf": trial.suggest_int("min_data_in_leaf", 1, 30),
            "l2_leaf_reg": trial.suggest_float("l2_leaf_reg", 1, 10),
        }
        
        model = cb.CatBoostRegressor(**params, random_seed=42, verbose=0)
        scores = cross_val_score(model, X, y, cv=5, scoring="r2")
        return scores.mean()
    
    study = optuna.create_study(direction="maximize")
    study.optimize(objective, n_trials=n_trials, show_progress_bar=False)
    
    logger.info(f"Best CatBoost params: {study.best_params}")
    logger.info(f"Best CV R²: {study.best_value:.4f}")
    
    return study.best_params


if __name__ == "__main__":
    from data.load_data import load_boston_dataset
    from data.preprocessing import PreprocessingPipeline
    
    print("=" * 60)
    print("HYPERPARAMETER TUNING WITH OPTUNA")
    print("=" * 60)
    
    X, y = load_boston_dataset()
    pipeline = PreprocessingPipeline()
    X_train, X_test, y_train, y_test = pipeline.fit_transform(X, y)
    
    # Tune Random Forest
    print("\n1. Tuning Random Forest...")
    rf_best = tune_random_forest(X_train, y_train, n_trials=30)
    
    # Tune XGBoost
    print("\n2. Tuning XGBoost...")
    xgb_best = tune_xgboost(X_train, y_train, n_trials=30)
    
    print("\n✅ Tuning complete!")
