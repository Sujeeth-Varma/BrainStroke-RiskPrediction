# Step 1: Import Libraries
import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score, classification_report
import joblib

# Step 2: Load Dataset
df = pd.read_csv("../data/stroke_data.csv")  # adjust path if needed

# Step 3: Basic Data Cleaning
df['bmi'].fillna(df['bmi'].median(), inplace=True)

# Step 4: Encode Categorical Variables
df = pd.get_dummies(df, columns=['gender','ever_married','work_type','Residence_type','smoking_status'], drop_first=True)

# Step 5: Scale Numeric Features
scaler = StandardScaler()
num_features = ['age','avg_glucose_level','bmi']
df[num_features] = scaler.fit_transform(df[num_features])

# Step 6: Split Features and Labels
X = df.drop('stroke', axis=1)
y = df['stroke']

# Step 7: Train-Test Split
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

# Step 8: Train RandomForest Model
model = RandomForestClassifier(n_estimators=100, random_state=42)
model.fit(X_train, y_train)

# Step 9: Evaluate Model
y_pred = model.predict(X_test)
print("Accuracy:", accuracy_score(y_test, y_pred))
print(classification_report(y_test, y_pred))

# Step 10: Save Model & Preprocessing Objects
joblib.dump(model, "../model/stroke_model.pkl")
joblib.dump(scaler, "../model/preprocess.pkl")

print("Model and Preprocessing saved successfully!")
