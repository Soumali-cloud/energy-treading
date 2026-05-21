import numpy as np
import pandas as pd
from sklearn.preprocessing import MinMaxScaler
from sklearn.ensemble import RandomForestRegressor
import joblib
import os

"""
Energy Price Prediction Model
Predicts energy prices based on historical data and patterns
"""

class EnergyPricePredictor:
    def __init__(self):
        self.model = None
        self.scaler = MinMaxScaler()
        self.feature_names = [
            'demand',
            'supply',
            'weather_temp',
            'time_of_day',
            'day_of_week',
            'season'
        ]

    def train(self, data):
        """
        Train the price prediction model
        
        Args:
            data: DataFrame with historical energy data
        """
        if len(data) < 10:
            raise ValueError("Need at least 10 samples for training")

        # Prepare features and target
        X = data[self.feature_names].values
        y = data['price'].values

        # Scale features
        X_scaled = self.scaler.fit_transform(X)

        # Train Random Forest model
        self.model = RandomForestRegressor(
            n_estimators=100,
            max_depth=15,
            random_state=42,
            n_jobs=-1
        )
        self.model.fit(X_scaled, y)

        return self.model

    def predict(self, features):
        """
        Predict energy price
        
        Args:
            features: Dictionary with feature values
            
        Returns:
            Predicted price
        """
        if self.model is None:
            raise ValueError("Model not trained yet")

        # Extract and scale features
        X = np.array([[
            features.get('demand', 0),
            features.get('supply', 0),
            features.get('weather_temp', 20),
            features.get('time_of_day', 12),
            features.get('day_of_week', 3),
            features.get('season', 1)
        ]])

        X_scaled = self.scaler.transform(X)
        prediction = self.model.predict(X_scaled)[0]

        return max(0.01, prediction)  # Ensure positive price

    def predict_multiple(self, features_list):
        """
        Predict prices for multiple scenarios
        
        Args:
            features_list: List of feature dictionaries
            
        Returns:
            List of predictions
        """
        predictions = []
        for features in features_list:
            pred = self.predict(features)
            predictions.append(pred)
        return predictions

    def save_model(self, path):
        """Save model to disk"""
        joblib.dump(self.model, path)
        joblib.dump(self.scaler, path.replace('.pkl', '_scaler.pkl'))

    def load_model(self, path):
        """Load model from disk"""
        self.model = joblib.load(path)
        self.scaler = joblib.load(path.replace('.pkl', '_scaler.pkl'))

    def get_feature_importance(self):
        """Get feature importance scores"""
        if self.model is None:
            return {}

        importance = self.model.feature_importances_
        return {
            name: float(imp)
            for name, imp in zip(self.feature_names, importance)
        }


# Initialize global predictor
predictor = EnergyPricePredictor()

# Load or train model on startup
MODEL_PATH = os.getenv('MODEL_PATH', './model/price_predictor.pkl')

if os.path.exists(MODEL_PATH):
    try:
        predictor.load_model(MODEL_PATH)
    except:
        pass
