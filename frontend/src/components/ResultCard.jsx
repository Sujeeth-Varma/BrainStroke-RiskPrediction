function ResultCard({ result, type }) {
  if (!result) return null;

  const isRisk = type === "risk";
  const isSuccess = result.success;
  const isHighRisk = isRisk && result.prediction === 1;
  const isStrokeDetected = !isRisk && result.prediction === 1;

  if (!isSuccess) {
    return (
      <div className="mt-8 p-6 bg-red-500/10 border border-red-500/20 rounded-2xl backdrop-blur-sm animate-fade-in">
        <div className="flex items-center gap-4">
          <div className="p-2 bg-red-500/20 rounded-full">
            <svg
              className="w-6 h-6 text-red-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-red-200">
              Analysis Failed
            </h3>
            <p className="text-red-300/80 text-sm">{result.error}</p>
          </div>
        </div>
      </div>
    );
  }

  if (isRisk) {
    return (
      <div
        className={`mt-8 p-8 rounded-2xl backdrop-blur-xl border transition-all duration-500 animate-fade-in ${
          isHighRisk
            ? "bg-red-500/10 border-red-500/30 shadow-lg shadow-red-500/10"
            : "bg-emerald-500/10 border-emerald-500/30 shadow-lg shadow-emerald-500/10"
        }`}
      >
        <div className="flex items-start gap-6">
          <div
            className={`p-4 rounded-2xl ${
              isHighRisk ? "bg-red-500/20" : "bg-emerald-500/20"
            }`}
          >
            {isHighRisk ? (
              <svg
                className="w-8 h-8 text-red-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                />
              </svg>
            ) : (
              <svg
                className="w-8 h-8 text-emerald-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            )}
          </div>
          <div className="flex-1">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-2xl font-bold text-white">
                {result.risk_result}
              </h3>
              <span
                className={`px-3 py-1 rounded-full text-xs font-medium border ${
                  isHighRisk
                    ? "bg-red-500/10 border-red-500/20 text-red-300"
                    : "bg-emerald-500/10 border-emerald-500/20 text-emerald-300"
                }`}
              >
                CONFIDENCE: HIGH
              </span>
            </div>
            <p
              className={`text-base leading-relaxed ${
                isHighRisk ? "text-red-200/80" : "text-emerald-200/80"
              }`}
            >
              {isHighRisk
                ? "Our analysis indicates elevated risk factors. We strongly recommend consulting with a healthcare professional for a comprehensive evaluation."
                : "Great news! Your health indicators are within normal ranges. Keep maintaining a healthy lifestyle."}
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`mt-8 p-8 rounded-2xl backdrop-blur-xl border transition-all duration-500 animate-fade-in ${
        isStrokeDetected
          ? "bg-red-500/10 border-red-500/30 shadow-lg shadow-red-500/10"
          : "bg-emerald-500/10 border-emerald-500/30 shadow-lg shadow-emerald-500/10"
      }`}
    >
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center gap-3">
          <h3 className="text-xl font-bold text-white">
            Scan Result:{" "}
            <span
              className={isStrokeDetected ? "text-red-400" : "text-emerald-400"}
            >
              {result.image_result}
            </span>
          </h3>
        </div>

        {/* Image Display */}
        {result.uploaded_image_url && (
          <div className="mt-4">
            <h4 className="text-sm font-semibold text-gray-300 mb-2">
              Uploaded Image:
            </h4>
            <div className="bg-black/20 rounded-xl p-2 border border-white/10 inline-block">
              <img
                src={`http://localhost:5000${result.uploaded_image_url}`}
                alt="Uploaded brain scan"
                className="max-w-full h-auto rounded-lg max-h-[300px]"
              />
            </div>
            <p className="text-xs text-gray-400 mt-2">
              Shown here is the image you uploaded for analysis.
            </p>
            <div className="h-px bg-white/10 my-6"></div>
          </div>
        )}

        {/* Recommendations */}
        <div className="space-y-6">
          {isStrokeDetected ? (
            <>
              <div>
                <h4 className="text-lg font-semibold text-red-300 mb-3 flex items-center gap-2">
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                    />
                  </svg>
                  Immediate Care Recommendations
                </h4>
                <ul className="list-disc list-inside space-y-2 text-gray-300 ml-2">
                  <li>Seek emergency medical attention</li>
                  <li>Further CT/MRI diagnostic confirmation</li>
                  <li>Close neurological monitoring</li>
                </ul>
              </div>
              <div>
                <h4 className="text-lg font-semibold text-red-300 mb-3 flex items-center gap-2">
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                    />
                  </svg>
                  Supportive Care
                </h4>
                <ul className="list-disc list-inside space-y-2 text-gray-300 ml-2">
                  <li>Physiotherapy and rehabilitation planning</li>
                  <li>Medication compliance</li>
                  <li>Caregiver supervision</li>
                </ul>
              </div>
            </>
          ) : (
            <div>
              <h4 className="text-lg font-semibold text-emerald-300 mb-3 flex items-center gap-2">
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                Preventive Care
              </h4>
              <ul className="list-disc list-inside space-y-2 text-gray-300 ml-2">
                <li>No abnormal stroke indicators detected</li>
                <li>Continue healthy lifestyle</li>
                <li>Routine follow-up if symptoms appear</li>
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ResultCard;
