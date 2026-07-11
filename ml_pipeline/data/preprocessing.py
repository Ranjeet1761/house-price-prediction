"""
Data preprocessing and feature engineering pipeline.
Includes scaling, encoding, outlier handling, and feature creation.
"""

import pandas as pd
import numpy as np
from sklearn.preprocessing import StandardScaler, MinMaxScaler, RobustScaler
from sklearn.model_selection import train_test_split
from typing import Tuple, Optional, List, Dict
import logging

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)


class FeatureEngineer:
    """Creates derived features from raw housing data."""
    
    @staticmethod
    def add_interaction_features(X: pd.DataFrame) -> pd.DataFrame:
        """Add feature interaction terms that may improve prediction."""
        df = X.copy()
        
        # Room quality index: rooms * (1 - lower_status)
        if "RM" in df.columns and "LSTAT" in df.columns:
            df["RM_LSTAT_interaction"] = df["RM"] * (1 - df["LSTAT"] / 100)
        
        # Housing stock quality: age * rooms
        if "AGE" in df.columns and "RM" in df.columns:
            df["AGE_RM_interaction"] = df["AGE"] * df["RM"] / 100
        
        # Tax burden ratio: tax / rooms
        if "TAX" in df.columns and "RM" in df.columns:
            df["TAX_per_room"] = df["TAX"] / df["RM"]
        
        # Pollution risk: nox * industrial
        if "NOX" in df.columns and "INDUS" in df.columns:
            df["NOX_INDUS_interaction"] = df["NOX"] * df["INDUS"]
        
        # Accessibility score: dis * (1 + rad/10)
        if "DIS" in df.columns and "RAD" in df.columns:
            df["ACCESSIBILITY"] = df["DIS"] * (1 + df["RAD"] / 10)
        
        logger.info(f"Added {len(df.columns) - len(X.columns)} interaction features")
        return df
    
    @staticmethod
    def add_polynomial_features(X: pd.DataFrame, features: List[str], degree: int = 2) -> pd.DataFrame:
        """Add polynomial features for specified columns."""
        df = X.copy()
        for feat in features:
            if feat in df.columns:
                for d in range(2, degree + 1):
                    df[f"{feat}_power_{d}"] = df[feat] ** d
        logger.info(f"Added polynomial features (degree={degree}) for: {features}")
        return df
    
    @staticmethod
    def add_binned_features(X: pd.DataFrame, features: Dict[str, List[float]]) -> pd.DataFrame:
        """
        Create binned (categorical) versions of continuous features.
        
        Args:
            X: Feature DataFrame
            features: Dict mapping feature name to bin edges list
        """
        df = X.copy()
        for feat, bins in features.items():
            if feat in df.columns:
                labels = [f"Bin_{i}" for i in range(len(bins) - 1)]
                df[f"{feat}_binned"] = pd.cut(df[feat], bins=bins, labels=labels)
        return df


class PreprocessingPipeline:
    """
    Complete data preprocessing pipeline.
    Handles scaling, splitting, and feature engineering.
    """
    
    def __init__(self, scaler_type: str = "standard"):
        """
        Args:
            scaler_type: One of 'standard', 'minmax', 'robust'
        """
        self.scaler_type = scaler_type
        self.scaler = self._get_scaler()
        self.feature_engineer = FeatureEngineer()
        self.fitted = False
    
    def _get_scaler(self):
        if self.scaler_type == "standard":
            return StandardScaler()
        elif self.scaler_type == "minmax":
            return MinMaxScaler()
        elif self.scaler_type == "robust":
            return RobustScaler()
        else:
            raise ValueError(f"Unknown scaler type: {self.scaler_type}")
    
    def detect_outliers(self, X: pd.DataFrame, threshold: float = 3.0) -> pd.DataFrame:
        """
        Detect outliers using Z-score method.
        Returns boolean mask (True = outlier).
        """
        z_scores = np.abs((X - X.mean()) / X.std())
        outlier_mask = (z_scores > threshold).any(axis=1)
        n_outliers = outlier_mask.sum()
        logger.info(f"Detected {n_outliers} outliers (threshold={threshold}σ)")
        return outlier_mask
    
    def handle_missing_values(self, X: pd.DataFrame, strategy: str = "median") -> pd.DataFrame:
        """Impute missing values using specified strategy."""
        df = X.copy()
        if strategy == "median":
            df = df.fillna(df.median())
        elif strategy == "mean":
            df = df.fillna(df.mean())
        elif strategy == "drop":
            df = df.dropna()
            logger.info(f"Dropped {len(X) - len(df)} rows with missing values")
        
        logger.info(f"Handled missing values using '{strategy}' strategy")
        return df
    
    def fit_transform(self, X: pd.DataFrame, y: pd.Series, 
                      test_size: float = 0.2, 
                      random_state: int = 42,
                      engineer_features: bool = True) -> Tuple:
        """
        Complete preprocessing pipeline.
        
        Returns:
            X_train, X_test, y_train, y_test (scaled and split)
        """
        logger.info("Starting preprocessing pipeline...")
        
        # Handle missing values
        X_clean = self.handle_missing_values(X)
        
        # Detect and optionally handle outliers
        outlier_mask = self.detect_outliers(X_clean)
        n_outliers = outlier_mask.sum()
        if n_outliers > 0:
            logger.warning(f"Found {n_outliers} potential outliers")
        
        # Feature engineering
        if engineer_features:
            X_eng = self.feature_engineer.add_interaction_features(X_clean)
        else:
            X_eng = X_clean
        
        # Split data
        X_train, X_test, y_train, y_test = train_test_split(
            X_eng, y, test_size=test_size, random_state=random_state
        )
        logger.info(f"Data split: {len(X_train)} train, {len(X_test)} test")
        
        # Scale features
        X_train_scaled = self.scaler.fit_transform(X_train)
        X_test_scaled = self.scaler.transform(X_test)
        
        # Convert back to DataFrame
        X_train_scaled = pd.DataFrame(X_train_scaled, columns=X_train.columns)
        X_test_scaled = pd.DataFrame(X_test_scaled, columns=X_test.columns)
        
        self.fitted = True
        logger.info("Preprocessing complete!")
        
        return X_train_scaled, X_test_scaled, y_train, y_test


if __name__ == "__main__":
    from load_data import load_boston_dataset
    
    X, y = load_boston_dataset()
    pipeline = PreprocessingPipeline(scaler_type="standard")
    X_train, X_test, y_train, y_test = pipeline.fit_transform(X, y)
    
    print(f"\nPreprocessing Results:")
    print(f"  Training set: {X_train.shape}")
    print(f"  Test set: {X_test.shape}")
    print(f"  Features after engineering: {list(X_train.columns)}")
