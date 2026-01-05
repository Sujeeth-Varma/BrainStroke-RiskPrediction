# Brain Stroke Prediction System

This project is a comprehensive solution for brain stroke prediction and analysis, combining a Machine Learning backend with a modern React frontend. It includes features for risk assessment based on patient data and image analysis capabilities.

## Project Structure

- **Backend**: Python Flask application serving the ML models and API endpoints.
- **Frontend**: React application built with Vite and Tailwind CSS for the user interface.
- **Models**: Pre-trained machine learning models for risk prediction and image analysis.

## Prerequisites

- Python 3.8+
- Node.js 16+ and npm

## Installation & Setup

### 1. Backend Setup

1.  Navigate to the project root directory.
2.  Create a virtual environment (recommended):
    ```bash
    python -m venv .venv
    # On Windows
    .venv\Scripts\activate
    # On macOS/Linux
    source .venv/bin/activate
    ```
3.  Install the required Python packages:
    ```bash
    pip install -r requirements.txt
    ```
4.  Start the Flask server:
    ```bash
    python app.py
    ```
    The backend API will be running at `http://localhost:5000`.

### 2. Frontend Setup

1.  Open a new terminal and navigate to the `frontend` directory:
    ```bash
    cd frontend
    ```
2.  Install the Node.js dependencies:
    ```bash
    npm install
    ```
3.  Start the development server:
    ```bash
    npm run dev
    ```
    The application will be accessible at the URL shown in the terminal (usually `http://localhost:5173`).

## Usage

1.  **Risk Prediction**: Enter patient details (Age, Glucose Level, BMI, etc.) in the form to get a stroke risk assessment.
2.  **Image Analysis**: Upload brain scan images to analyze them for potential stroke indicators.
3.  **Dashboard**: View analytics and visualizations related to the predictions.

## Technologies Used

- **Backend**: Flask, Scikit-learn, OpenCV, Pandas, NumPy
- **Frontend**: React, Vite, Tailwind CSS, Chart.js
