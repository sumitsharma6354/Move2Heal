import os
import pandas as pd
import pickle
from xgboost import XGBRegressor
from sklearn.model_selection import train_test_split
from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score
from ml_model.synthetic_data import generate_synthetic_data

def train_model():
    data_path = "data/training_data.csv"
    model_dir = "models"
    
    if not os.path.exists(data_path):
        generate_synthetic_data(1500, data_path)
        
    os.makedirs(model_dir, exist_ok=True)
    
    df = pd.read_csv(data_path)
    X = df.drop(columns=['recovery_pct'])
    y = df['recovery_pct']
    
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
    
    # Train XGBoost regressor
    xgb = XGBRegressor(n_estimators=200, max_depth=6, learning_rate=0.05, random_state=42)
    xgb.fit(X_train, y_train)
    
    preds = xgb.predict(X_test)
    
    mae = mean_absolute_error(y_test, preds)
    rmse = mean_squared_error(y_test, preds, squared=False)
    r2 = r2_score(y_test, preds)
    
    print(f"📊 XGBoost Model evaluation:")
    print(f"MAE: {mae:.2f}")
    print(f"RMSE: {rmse:.2f}")
    print(f"R² Score: {r2:.2f}")
    
    # Save the model
    model_path = os.path.join(model_dir, "recovery_model.pkl")
    with open(model_path, "wb") as f:
        pickle.dump(xgb, f)
        
    print(f"✅ Model saved to {model_path}")

if __name__ == "__main__":
    train_model()
