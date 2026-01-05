from flask import Flask, render_template, request, jsonify
from flask_cors import CORS
from werkzeug.utils import secure_filename
import os
import joblib
import pandas as pd
import numpy as np
from utils.image_features import extract_image_features

app = Flask(__name__)
CORS(app)

UPLOAD_FOLDER = "static/uploads"
os.makedirs(UPLOAD_FOLDER, exist_ok=True)

# Load models
risk_model = joblib.load("model/stroke_model.pkl")
scaler = joblib.load("model/preprocess.pkl")
feature_columns = joblib.load("model/feature_columns.pkl")
image_model = joblib.load("model/image_model.pkl")


@app.route("/")
def index():
    return render_template("index.html")


@app.route("/api/predict", methods=["POST"])
def predict():
    try:
        data_json = request.get_json()
        age = float(data_json["age"])
        glucose = float(data_json["glucose"])
        bmi = float(data_json["bmi"])

        data = dict.fromkeys(feature_columns, 0)
        data["age"] = age
        data["avg_glucose_level"] = glucose
        data["bmi"] = bmi

        df = pd.DataFrame([data])
        df[["age", "avg_glucose_level", "bmi"]] = scaler.transform(
            df[["age", "avg_glucose_level", "bmi"]]
        )

        pred = risk_model.predict(df)[0]
        risk_result = "High Risk" if pred == 1 else "Low Risk"
        
        return jsonify({
            "success": True,
            "risk_result": risk_result,
            "prediction": int(pred)
        })
    except Exception as e:
        return jsonify({
            "success": False,
            "error": str(e)
        }), 400


@app.route("/api/predict-image", methods=["POST"])
def predict_image():
    try:
        file = request.files["brain_image"]
        filename = secure_filename(file.filename)
        img_path = os.path.join(UPLOAD_FOLDER, filename)
        file.save(img_path)

        features = extract_image_features(img_path)
        features = np.array(features).reshape(1, -1)

        pred = image_model.predict(features)[0]
        image_result = "Stroke Detected" if pred == 1 else "Normal Brain"

        uploaded_image_url = f"/static/uploads/{filename}"

        return jsonify({
            "success": True,
            "image_result": image_result,
            "prediction": int(pred),
            "uploaded_image_url": uploaded_image_url
        })
    except Exception as e:
        return jsonify({
            "success": False,
            "error": str(e)
        }), 400


if __name__ == "__main__":
    app.run(debug=True)
