"""
Unit tests for the data preprocessing pipeline.
"""

import pytest
import numpy as np
import pandas as pd
from data.preprocessing import PreprocessingPipeline, FeatureEngineer


@pytest.fixture
def sample_data():
    """Create a small sample dataset for testing."""
    np.random.seed(42)
    X = pd.DataFrame({
        "CRIM": np.random.uniform(0, 50, 50),
        "RM": np.random.uniform(4, 8, 50),
        "AGE": np.random.uniform(10, 100, 50),
        "LSTAT": np.random.uniform(2, 35, 50),
        "NOX": np.random.uniform(0.4, 0.8, 50),
        "TAX": np.random.uniform(200, 700, 50),
        "DIS": np.random.uniform(1, 10, 50),
        "RAD": np.random.randint(1, 24, 50),
        "INDUS": np.random.uniform(2, 25, 50),
        "ZN": np.random.uniform(0, 100, 50),
        "CHAS": np.random.randint(0, 2, 50),
        "PTRATIO": np.random.uniform(12, 22, 50),
        "B": np.random.uniform(100, 400, 50),
    })
    y = pd.Series(np.random.uniform(15, 40, 50), name="MEDV")
    return X, y


class TestFeatureEngineer:
    
    def test_interaction_features(self, sample_data):
        X, _ = sample_data
        engineer = FeatureEngineer()
        X_eng = engineer.add_interaction_features(X)
        
        # Should add at least some new features
        assert X_eng.shape[1] > X.shape[1]
        
        # Check specific interactions exist
        assert "RM_LSTAT_interaction" in X_eng.columns
        assert "TAX_per_room" in X_eng.columns
    
    def test_add_polynomial_features(self, sample_data):
        X, _ = sample_data
        engineer = FeatureEngineer()
        X_poly = engineer.add_polynomial_features(X, ["RM", "AGE"], degree=2)
        
        assert f"RM_power_2" in X_poly.columns
        assert f"AGE_power_2" in X_poly.columns


class TestPreprocessingPipeline:
    
    def test_fit_transform_output_shape(self, sample_data):
        X, y = sample_data
        pipeline = PreprocessingPipeline(scaler_type="standard")
        X_train, X_test, y_train, y_test = pipeline.fit_transform(
            X, y, test_size=0.2, engineer_features=False
        )
        
        assert len(X_train) == 40  # 80% of 50
        assert len(X_test) == 10   # 20% of 50
        assert len(y_train) == 40
        assert len(y_test) == 10
    
    def test_scaling_applied(self, sample_data):
        X, y = sample_data
        pipeline = PreprocessingPipeline(scaler_type="standard")
        X_train, X_test, _, _ = pipeline.fit_transform(
            X, y, test_size=0.2, engineer_features=False
        )
        
        # After standard scaling, mean should be approx 0 and std approx 1
        assert abs(X_train.mean().mean()) < 0.5
        assert abs(X_train.std().mean() - 1.0) < 0.2
    
    def test_different_scalers(self, sample_data):
        X, y = sample_data
        
        for scaler in ["standard", "minmax", "robust"]:
            pipeline = PreprocessingPipeline(scaler_type=scaler)
            X_train, _, _, _ = pipeline.fit_transform(
                X, y, test_size=0.2, engineer_features=False
            )
            assert not X_train.isnull().any().any(), f"NaN values with {scaler} scaler"
    
    def test_outlier_detection(self, sample_data):
        X, y = sample_data
        pipeline = PreprocessingPipeline()
        outlier_mask = pipeline.detect_outliers(X, threshold=2.0)
        
        assert isinstance(outlier_mask, pd.Series)
        assert outlier_mask.dtype == bool
    
    def test_missing_value_handling(self):
        X = pd.DataFrame({
            "A": [1, 2, np.nan, 4, 5],
            "B": [np.nan, 2, 3, 4, np.nan]
        })
        pipeline = PreprocessingPipeline()
        X_clean = pipeline.handle_missing_values(X, strategy="median")
        
        assert X_clean.isnull().sum().sum() == 0
        assert X_clean.iloc[2, 0] == X["A"].median()
