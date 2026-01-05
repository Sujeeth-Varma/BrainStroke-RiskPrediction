import os
import joblib
import numpy as np
from sklearn.ensemble import RandomForestClassifier
from utils.image_features import extract_image_features

X, y = [], []

classes = {
    "stroke": 1,
    "normal": 0
}

for label, idx in classes.items():
    folder = f"data/brain_images/{label}"
    for img in os.listdir(folder):
        path = os.path.join(folder, img)
        features = extract_image_features(path)
        X.append(features)
        y.append(idx)

model = RandomForestClassifier(n_estimators=100, random_state=42)
model.fit(X, y)

joblib.dump(model, "model/image_model.pkl")
print("Binary image model saved successfully")
