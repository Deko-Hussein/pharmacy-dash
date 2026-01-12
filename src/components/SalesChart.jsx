import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend
);

export default function SalesChart() {
  const data = {
    labels: [
      "01 Jul",
      "05 Jul",
      "10 Jul",
      "15 Jul",
      "20 Jul",
      "25 Jul",
      "30 Jul",
    ],
    datasets: [
      {
        label: "Total Order",
        data: [3500, 5200, 4800, 6000, 8800, 7200, 5000],
        borderColor: "#10b981",
        backgroundColor: "rgba(16,185,129,0.2)",
        fill: true,
        tension: 0.4,
      },
      {
        label: "Canceled Order",
        data: [200, 300, 400, 300, 200, 250, 350],
        borderColor: "#ef4444",
        borderDash: [5, 5],
        tension: 0.4,
      },
    ],
  };

  return (
    <>
      <h3 className="font-semibold mb-4">Sales Statistics</h3>
      <Line data={data} />
    </>
  );
}
