import { useState } from "react";
import RiskPredictionForm from "./components/RiskPredictionForm";
import ImagePredictionForm from "./components/ImagePredictionForm";
import ResultCard from "./components/ResultCard";
import AnalyticsDashboard from "./components/AnalyticsDashboard";
import "./App.css";

function App() {
  const [riskResult, setRiskResult] = useState(null);
  const [imageResult, setImageResult] = useState(null);
  const [riskInputData, setRiskInputData] = useState(null);
  const [activeTab, setActiveTab] = useState("risk");

  const handleRiskResult = (result, formData) => {
    setRiskResult(result);
    if (formData) {
      setRiskInputData(formData);
    }
  };

  return (
    <div className="min-h-screen bg-[#0f172a] text-white selection:bg-purple-500/30">
      {/* Background Gradients */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-purple-500/10 blur-[100px] animate-float"></div>
        <div
          className="absolute top-[20%] -right-[10%] w-[50%] h-[50%] rounded-full bg-blue-500/10 blur-[100px] animate-float"
          style={{ animationDelay: "2s" }}
        ></div>
        <div
          className="absolute -bottom-[20%] left-[20%] w-[50%] h-[50%] rounded-full bg-indigo-500/10 blur-[100px] animate-float"
          style={{ animationDelay: "4s" }}
        ></div>
      </div>

      <div className="relative z-10 container mx-auto px-4 py-16 max-w-5xl">
        {/* Header */}
        <div className="text-center mb-16 space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
            <span className="text-sm font-medium text-gray-300">
              AI-Powered Analysis
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
            Brain Stroke
            <span className="block text-gradient mt-2 pb-2">
              Prediction System
            </span>
          </h1>

          <p className="text-lg text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Leveraging advanced machine learning algorithms to provide early
            risk assessment and precise brain scan analysis.
          </p>
        </div>

        {/* Navigation */}
        <div className="flex justify-center mb-12">
          <div className="p-1.5 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl inline-flex flex-wrap justify-center gap-1">
            <button
              onClick={() => setActiveTab("risk")}
              className={`px-6 md:px-8 py-3 rounded-xl font-medium transition-all duration-300 ${
                activeTab === "risk"
                  ? "bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-lg shadow-indigo-500/25"
                  : "text-gray-400 hover:text-white hover:bg-white/5"
              }`}
            >
              Risk Assessment
            </button>
            <button
              onClick={() => setActiveTab("image")}
              className={`px-6 md:px-8 py-3 rounded-xl font-medium transition-all duration-300 ${
                activeTab === "image"
                  ? "bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-lg shadow-indigo-500/25"
                  : "text-gray-400 hover:text-white hover:bg-white/5"
              }`}
            >
              Scan Analysis
            </button>
            <button
              onClick={() => setActiveTab("analytics")}
              className={`px-6 md:px-8 py-3 rounded-xl font-medium transition-all duration-300 ${
                activeTab === "analytics"
                  ? "bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-lg shadow-indigo-500/25"
                  : "text-gray-400 hover:text-white hover:bg-white/5"
              }`}
            >
              Analytics
            </button>
          </div>
        </div>

        {/* Content Area */}
        <div className="transition-all duration-500 ease-in-out">
          {activeTab === "risk" && (
            <div className="space-y-8 animate-fade-in">
              <RiskPredictionForm onResult={handleRiskResult} />
              <ResultCard result={riskResult} type="risk" />
            </div>
          )}

          {activeTab === "image" && (
            <div className="space-y-8 animate-fade-in">
              <ImagePredictionForm onResult={setImageResult} />
              <ResultCard result={imageResult} type="image" />
            </div>
          )}

          {activeTab === "analytics" && (
            <AnalyticsDashboard data={riskInputData} />
          )}
        </div>

        {/* Footer */}
        <footer className="mt-20 text-center border-t border-white/5 pt-8">
          <p className="text-gray-500 text-sm">
            © 2026 Brain Stroke Prediction System. For educational purposes
            only.
          </p>
        </footer>
      </div>
    </div>
  );
}

export default App;
