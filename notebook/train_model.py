# train_model.py
# Robust training script that finds the data file relative to this script.

import os
from pathlib import Path
import sys
import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score, classification_report
import joblib

# ---------- Locate project root and data file ----------
# This script sits in: <project>/notebook/train_model.py
SCRIPT_PATH = Path(__file__).resolve()
PROJECT_ROOT = SCRIPT_PATH.parents[1]   # two levels up: project root
DATA_PATH = PROJECT_ROOT / "data" / "healthcare-dataset-stroke-data.csv"
MODEL_DIR = PROJECT_ROOT / "model"

print(f"Script path: {SCRIPT_PATH}")
print(f"Project root: {PROJECT_ROOT}")
print(f"Looking for dataset at: {DATA_PATH}")

# Helpful diagnostics if file missing
if not DATA_PATH.exists():
    print("\nERROR: dataset not found at the expected location.")
    print("Project folder contents:")
    for p in PROJECT_ROOT.iterdir():
        print("  ", p.name)
    print("\nContents of data/ (if exists):")
    data_folder = PROJECT_ROOT / "data"
    if data_folder.exists():
        for f in data_folder.iterdir():
            print("  ", f.name)
    else:
        print("  data/ folder does not exist.")
    sys.exit(1)

# Ensure model directory exists
MODEL_DIR.mkdir(parents=True, exist_ok=True)

# ---------- Load dataset ----------
df = pd.read_csv(DATA_PATH)
print("Loaded dataset with shape:", df.shape)
print("Columns:", df.columns.tolist())

# ---------- Basic cleaning ----------
# Fill missing BMI with median
if "bmi" in df.columns:
    missing_bmi = df['bmi'].isna().sum()
    print(f"Missing bmi values: {missing_bmi}")
    df['bmi'].fillna(df['bmi'].median(), inplace=True)

# ---------- Encoding categorical variables ----------
# The original dataset uses these columns; adjust if your CSV differs
categorical_cols = []
for col in ['gender','ever_married','work_type','Residence_type','smoking_status']:
    if col in df.columns:
        categorical_cols.append(col)

if categorical_cols:
    df = pd.get_dummies(df, columns=categorical_cols, drop_first=True)
    print("After get_dummies, columns count:", df.shape[1])

# ---------- Feature selection ----------
if 'stroke' not in df.columns:
    print("ERROR: target column 'stroke' not found in dataset.")
    sys.exit(1)

# Identify numeric features we want to scale (adjust if different)
num_features = [c for c in ['age','avg_glucose_level','bmi'] if c in df.columns]
print("Numeric features to scale:", num_features)

scaler = StandardScaler()
if num_features:
    df[num_features] = scaler.fit_transform(df[num_features])

# Split
X = df.drop(columns=['stroke'])
y = df['stroke']

# If there are any non-numeric columns left, try to drop or encode them
non_numeric = X.select_dtypes(include=['object']).columns.tolist()
if non_numeric:
    print("Warning: Non-numeric features detected; these will be dropped:", non_numeric)
    X = X.drop(columns=non_numeric)

print("Final feature matrix shape:", X.shape)

# Train/test split
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42, stratify=y if y.nunique() > 1 else None
)

# Train model
model = RandomForestClassifier(n_estimators=100, random_state=42, n_jobs=-1)
print("Training RandomForest...")
model.fit(X_train, y_train)

# Evaluate
y_pred = model.predict(X_test)
print("Accuracy:", accuracy_score(y_test, y_pred))
print("Classification report:\n", classification_report(y_test, y_pred))

# Save model and scaler (preprocessing). Save X.columns too so web app can align features.
joblib.dump(model, MODEL_DIR / "stroke_model.pkl")
joblib.dump(scaler, MODEL_DIR / "preprocess.pkl")
# Save columns list to ensure alignment at prediction time
joblib.dump(X.columns.tolist(), MODEL_DIR / "feature_columns.pkl")

print(f"\nSaved model and preprocessing to: {MODEL_DIR}")
print("Files:")
for f in MODEL_DIR.iterdir():
    print("  ", f.name)
