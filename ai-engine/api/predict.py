from flask import Flask, request, jsonify
from flask_cors import CORS
import os
from datetime import datetime
import sys

# Add parent directory to path
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from model.pricePrediction import predictor

app = Flask(__name__)
CORS(app)

# Load environment variables
from dotenv import load_dotenv
load_dotenv()

"""
GridChain AI Engine API
Provides energy price predictions
"""

@app.route('/api/health', methods=['GET'])
def health():
    """Health check endpoint"""
    return jsonify({
        'status': 'healthy',
        'service': 'GridChain AI Engine',
        'timestamp': datetime.utcnow().isoformat()
    })

@app.route('/api/predict', methods=['POST'])
def predict_price():
    """
    Predict energy price
    
    Expected payload:
    {
        "demand": 85,
        "supply": 70,
        "weather_temp": 25,
        "time_of_day": 14,
        "day_of_week": 3,
        "season": 2
    }
    """
    try:
        data = request.get_json()

        if not data:
            return jsonify({'error': 'No data provided'}), 400

        # Predict price
        predicted_price = predictor.predict(data)

        # Calculate confidence (0-1 range)
        confidence = min(0.95, 0.7 + (data.get('supply', 50) / 100) * 0.25)

        return jsonify({
            'predicted_price': float(predicted_price),
            'confidence': float(confidence),
            'timestamp': datetime.utcnow().isoformat(),
            'input_features': data
        })

    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/predict-batch', methods=['POST'])
def predict_batch():
    """
    Predict prices for multiple scenarios
    
    Expected payload:
    {
        "scenarios": [
            {"demand": 85, "supply": 70, ...},
            {"demand": 90, "supply": 65, ...}
        ]
    }
    """
    try:
        data = request.get_json()

        if not data or 'scenarios' not in data:
            return jsonify({'error': 'No scenarios provided'}), 400

        scenarios = data['scenarios']
        predictions = predictor.predict_multiple(scenarios)

        results = [
            {
                'scenario': scenario,
                'predicted_price': float(price)
            }
            for scenario, price in zip(scenarios, predictions)
        ]

        return jsonify({
            'predictions': results,
            'count': len(results),
            'timestamp': datetime.utcnow().isoformat()
        })

    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/train', methods=['POST'])
def train_model():
    """
    Train the model with new data
    
    Expected payload:
    {
        "data": [
            {"demand": 85, "supply": 70, "price": 0.12, ...},
            ...
        ]
    }
    """
    try:
        data = request.get_json()

        if not data or 'data' not in data:
            return jsonify({'error': 'No training data provided'}), 400

        import pandas as pd
        df = pd.DataFrame(data['data'])

        # Train model
        predictor.train(df)

        # Save model
        model_path = os.getenv('MODEL_PATH', './model/price_predictor.pkl')
        predictor.save_model(model_path)

        return jsonify({
            'message': 'Model trained successfully',
            'samples': len(df),
            'features': predictor.feature_names,
            'timestamp': datetime.utcnow().isoformat()
        })

    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/feature-importance', methods=['GET'])
def feature_importance():
    """Get feature importance scores"""
    try:
        importance = predictor.get_feature_importance()

        if not importance:
            return jsonify({'error': 'Model not trained yet'}), 400

        return jsonify({
            'feature_importance': importance,
            'timestamp': datetime.utcnow().isoformat()
        })

    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/market-insights', methods=['GET'])
def market_insights():
    """Get market insights and recommendations"""
    try:
        # Generate mock insights
        insights = {
            'market_trend': 'rising',
            'average_price': 0.15,
            'price_range': {'min': 0.10, 'max': 0.20},
            'best_sell_time': '14:00-16:00',  # Peak demand hours
            'peak_demand': 'afternoon',
            'demand_forecast': 'high',
            'recommendations': [
                'High demand expected in afternoon hours',
                'Consider selling energy during peak hours',
                'Prices trending upward - good opportunity',
                'Weather forecast predicts increased solar generation'
            ],
            'timestamp': datetime.utcnow().isoformat()
        }

        return jsonify(insights)

    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.errorhandler(404)
def not_found(e):
    return jsonify({'error': 'Endpoint not found'}), 404

@app.errorhandler(500)
def internal_error(e):
    return jsonify({'error': 'Internal server error'}), 500

if __name__ == '__main__':
    port = int(os.getenv('PORT', 5001))
    debug = os.getenv('DEBUG', 'False') == 'True'
    app.run(host='0.0.0.0', port=port, debug=debug)
