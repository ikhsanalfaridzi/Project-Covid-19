import { Card } from "flowbite-react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
} from "chart.js";

// Registrasi komponen minimalis
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip
);

export default function CardComp({
  title,
  value,
  color,
  desc,
  chartData,
  chartColor,
}) {
  // Opsi grafik mini (Sparkline)
  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false }, tooltip: { enabled: true } },
    scales: { x: { display: false }, y: { display: false } },
    elements: { point: { radius: 0 } }, // Sembunyikan titik agar garis mulus
  };

  const data = {
    labels: chartData.map((_, i) => i),
    datasets: [
      {
        data: chartData,
        borderColor: chartColor,
        borderWidth: 2,
        tension: 0.4,
      },
    ],
  };

  return (
    <Card className="max-w-sm overflow-hidden">
      <div className="flex flex-col">
        <h5 className="text-sm font-medium text-gray-500 uppercase">{title}</h5>
        <h2 className={`text-2xl font-bold ${color} my-1`}>
          {value?.toLocaleString() || "0"}
        </h2>

        {/* Area Chart Mini */}
        <div className="h-16 w-full mt-2">
          <Line data={data} options={options} />
        </div>

        <p className="text-[10px] text-gray-400 mt-3 leading-tight italic">
          {desc}
        </p>
      </div>
    </Card>
  );
}
