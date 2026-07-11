"""
Data loading utilities for the House Price Prediction Pipeline.
Supports multiple data sources: sklearn dataset, CSV files, and custom data.
"""

import pandas as pd
import numpy as np
from sklearn.datasets import load_boston
from typing import Tuple, Optional
import logging

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

def load_boston_dataset() -> Tuple[pd.DataFrame, pd.Series]:
    """
    Load the Boston Housing dataset from sklearn.
    
    Returns:
        X (pd.DataFrame): Feature matrix with 13 columns
        y (pd.Series): Target variable (median house value in $1000s)
    """
    try:
        data = load_boston()
        X = pd.DataFrame(data.data, columns=data.feature_names)
        y = pd.Series(data.target, name="MEDV")
        
        logger.info(f"Loaded Boston dataset: {X.shape[0]} samples, {X.shape[1]} features")
        logger.info(f"Feature names: {list(X.columns)}")
        logger.info(f"Target range: ${y.min()*1000:.0f} - ${y.max()*1000:.0f}")
        
        return X, y
    except Exception as e:
        logger.error(f"Failed to load Boston dataset: {e}")
        raise

def load_from_csv(path: str) -> Tuple[pd.DataFrame, pd.Series]:
    """
    Load housing data from a CSV file.
    
    Expected columns: CRIM, ZN, INDUS, CHAS, NOX, RM, AGE, 
                      DIS, RAD, TAX, PTRATIO, B, LSTAT, MEDV
    
    Args:
        path: Path to CSV file
    
    Returns:
        X, y tuple
    """
    df = pd.read_csv(path)
    feature_cols = ["CRIM", "ZN", "INDUS", "CHAS", "NOX", "RM", 
                    "AGE", "DIS", "RAD", "TAX", "PTRATIO", "B", "LSTAT"]
    
    X = df[feature_cols]
    y = df["MEDV"]
    
    logger.info(f"Loaded data from {path}: {X.shape[0]} samples")
    return X, y

def get_data_summary(X: pd.DataFrame, y: pd.Series) -> dict:
    """
    Generate summary statistics for the dataset.
    
    Returns:
        Dictionary with data summary information
    """
    return {
        "total_samples": len(X),
        "num_features": X.shape[1],
        "feature_names": list(X.columns),
        "missing_values": X.isnull().sum().sum(),
        "target_mean": y.mean(),
        "target_median": y.median(),
        "target_std": y.std(),
        "target_min": y.min(),
        "target_max": y.max(),
        "feature_ranges": {col: {"min": X[col].min(), "max": X[col].max(), 
                                 "mean": X[col].mean(), "std": X[col].std()}
                          for col in X.columns}
    }

if __name__ == "__main__":
    X, y = load_boston_dataset()
    summary = get_data_summary(X, y)
    print(f"\nDataset Summary:")
    print(f"  Samples: {summary['total_samples']}")
    print(f"  Features: {summary['num_features']}")
    print(f"  Avg Price: ${summary['target_mean']*1000:.2f}")
    print(f"  Missing Values: {summary['missing_values']}")
