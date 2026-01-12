import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import { Doughnut } from "react-chartjs-2";

ChartJS.register(ArcElement, Tooltip, Legend);

export default function OrderChart() {
  const data = {
    labels: ["Completed", "Cancelled", "Processing"],
    datasets: [
      {
        data: [75, 10, 15],
        backgroundColor: ["#10b981", "#ef4444", "#8b5cf6"],
      },
    ],
  };

  return (
    <>
      <h3 className="font-semibold mb-4">Order Statistics</h3>
      <Doughnut data={data} />
    </>
  );
}
