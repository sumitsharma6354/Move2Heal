import os
import pandas as pd
import numpy as np

def generate_synthetic_data(num_samples=1500, output_path="data/training_data.csv"):
    os.makedirs(os.path.dirname(output_path), exist_ok=True)
    
    np.random.seed(42)
    
    # Features
    age = np.random.randint(18, 80, num_samples)
    injury_types = ['ACL Reconstruction', 'Meniscus Repair', 'Shoulder Dislocation', 
                    'Ankle Sprain (Grade III)', 'Hip Labral Tear']
    injury_type = np.random.choice(injury_types, num_samples)
    
    # 0 to 4 mapping
    injury_mapping = {k: v for v, k in enumerate(injury_types)}
    injury_type_encoded = [injury_mapping[i] for i in injury_type]
    
    surgery_complexity = np.random.randint(1, 10, num_samples)
    baseline_pain = np.random.randint(5, 11, num_samples)
    baseline_mobility = np.random.randint(1, 5, num_samples)
    
    week_number = np.random.randint(1, 12, num_samples)
    
    # Current stats based loosely on log of week_number + baseline
    current_pain = np.clip(baseline_pain - np.log1p(week_number) * 1.5 + np.random.randn(num_samples), 1, 10).astype(int)
    current_mobility = np.clip(baseline_mobility + np.log1p(week_number) * 1.5 + np.random.randn(num_samples), 1, 10).astype(int)
    
    exercise_completion_pct = np.random.uniform(30, 100, num_samples)
    
    # Target calculation logic
    # Higher week_number, lower pain, higher mobility, higher completion = higher recovery_pct
    recovery_base = (week_number / 12) * 40
    pain_factor = (10 - current_pain) * 3
    mobility_factor = current_mobility * 3
    completion_factor = exercise_completion_pct * 0.1
    
    recovery_pct = np.clip(recovery_base + pain_factor + mobility_factor + completion_factor + np.random.randn(num_samples)*2, 0, 100)
    
    df = pd.DataFrame({
        'age': age,
        'injury_type_encoded': injury_type_encoded,
        'surgery_complexity': surgery_complexity,
        'baseline_pain': baseline_pain,
        'baseline_mobility': baseline_mobility,
        'week_number': week_number,
        'current_pain': current_pain,
        'current_mobility': current_mobility,
        'exercise_completion_pct': exercise_completion_pct,
        'recovery_pct': recovery_pct
    })
    
    df.to_csv(output_path, index=False)
    print(f"✅ Generated {num_samples} samples of synthetic data at {output_path}")

if __name__ == "__main__":
    generate_synthetic_data()
