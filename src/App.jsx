import { useEffect, useState } from "react";
import BannerComp from "./components/BannerComp";
import CardList from "./components/CardList";
import ChartComp from "./components/ChartComp";

function App() {
  const [dataHarian, setDataHarian] = useState([]);
  const [dataTerbaru, setDataTerbaru] = useState(null);

  async function getData() {
    const url = "https://api.covidtracking.com/v1/us/daily.json";
    try {
      const response = await fetch(url);
      const result = await response.json();

      setDataTerbaru(result[0]); 
      setDataHarian(result.slice(0, 7).reverse()); 
    } catch (error) {
      console.log("Error:", error.message);
    }
  }

  useEffect(() => {
    getData();
  }, []);

  return (
    <div className="bg-gray-50 min-h-screen pb-10">
      <BannerComp />
      {/* 4 Card Utama */}
      <CardList stats={dataTerbaru} rawHistory={dataHarian} />
      {/* Grafik Tren */}
      <div className="container mx-auto px-4 mt-10">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-bold mb-4">
            Tren Kasus Positif (7 Hari Terakhir)
          </h2>
          <ChartComp dataBaru={dataHarian} />
        </div>
      </div>
    </div>
  );
}

export default App;
