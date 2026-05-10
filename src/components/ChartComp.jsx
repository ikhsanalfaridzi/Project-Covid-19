import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

// Registrasi komponen Chart.js
ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

export default function ChartComp({ dataBaru }) {
  const data = {
    // Mengambil tanggal dari API (format YYYYMMDD diubah sedikit agar rapi)
    labels: dataBaru.map((d) => d.date.toString().slice(4)), 
    datasets: [
      {
        label: "Peningkatan Kasus",
        data: dataBaru.map((d) => d.positiveIncrease),
        borderColor: "rgb(79, 70, 229)", // Warna Indigo Tailwind
        backgroundColor: "rgba(79, 70, 229, 0.5)",
        tension: 0.3, // Membuat garis sedikit melengkung (smooth)
      },
    ],
  };

  return <Line data={data} options={{ responsive: true }} />;
}