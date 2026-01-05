import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar, Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

function AnalyticsDashboard({ data }) {
  const age = Number(data?.age || 30);
  const glucose = Number(data?.glucose || 100);
  const bmi = Number(data?.bmi || 22);

  const barData = {
    labels: ["Age", "Glucose", "BMI"],
    datasets: [
      {
        label: "Input Values",
        data: [age, glucose, bmi],
        backgroundColor: [
          "rgba(147, 51, 234, 0.5)", // purple-600
          "rgba(59, 130, 246, 0.5)", // blue-500
          "rgba(16, 185, 129, 0.5)", // emerald-500
        ],
        borderColor: [
          "rgb(147, 51, 234)",
          "rgb(59, 130, 246)",
          "rgb(16, 185, 129)",
        ],
        borderWidth: 1,
      },
    ],
  };

  const lineData = {
    labels: ["Low", "Medium", "High"],
    datasets: [
      {
        label: "Risk Trend",
        data: [30, 60, Math.min(age + glucose + bmi, 100)], // Logic from original
        borderColor: "rgb(244, 63, 94)", // rose-500
        backgroundColor: "rgba(244, 63, 94, 0.5)",
        tension: 0.3,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "top",
        labels: {
          color: "rgba(255, 255, 255, 0.7)",
        },
      },
      title: {
        display: false,
      },
    },
    scales: {
      y: {
        grid: {
          color: "rgba(255, 255, 255, 0.1)",
        },
        ticks: {
          color: "rgba(255, 255, 255, 0.7)",
        },
      },
      x: {
        grid: {
          color: "rgba(255, 255, 255, 0.1)",
        },
        ticks: {
          color: "rgba(255, 255, 255, 0.7)",
        },
      },
    },
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="glass-panel p-6">
        <h3 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
          <span className="p-2 rounded-lg bg-purple-500/20 text-purple-400">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path d="M2 10a8 8 0 018-8v8h8a8 8 0 11-16 0z" />
              <path d="M12 2.252A8.014 8.014 0 0117.748 8H12V2.252z" />
            </svg>
          </span>
          Input Analysis
        </h3>
        <div className="h-[300px] w-full">
          <Bar data={barData} options={options} />
        </div>
      </div>

      <div className="glass-panel p-6">
        <h3 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
          <span className="p-2 rounded-lg bg-rose-500/20 text-rose-400">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M12 7a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0V8.414l-4.293 4.293a1 1 0 01-1.414 0L8 10.414l-4.293 4.293a1 1 0 01-1.414-1.414l5-5a1 1 0 011.414 0L11 10.586 14.586 7H12z"
                clipRule="evenodd"
              />
            </svg>
          </span>
          Risk Trend Projection
        </h3>
        <div className="h-[300px] w-full">
          <Line data={lineData} options={options} />
        </div>
      </div>
    </div>
  );
}

export default AnalyticsDashboard;
