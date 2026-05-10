import { useEffect, useState } from "react";
import CardComp from "../components/CardComp";
import { TextInput } from "flowbite-react";
import { HiSearch } from "react-icons/hi";

export default function Graphics() {
  const [statesData, setStatesData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  async function fetchGraphicsData() {
    try {
      const response = await fetch(
        "https://api.covidtracking.com/v1/states/daily.json"
      );
      const result = await response.json();

      // Mengelompokkan data berdasarkan wilayah (State)
      const grouped = {};
      result.forEach((entry) => {
        if (!grouped[entry.state]) {
          grouped[entry.state] = [];
        }
        // Kita ambil 7 hari terakhir untuk sparkline
        if (grouped[entry.state].length < 7) {
          grouped[entry.state].push(entry);
        }
      });

      const finalArray = Object.values(grouped);
      setStatesData(finalArray);
      setFilteredData(finalArray); // Inisialisasi data filter
      setLoading(false);
    } catch (error) {
      console.error("Error:", error);
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchGraphicsData();
  }, []);

  // Fungsi Handling Filter
  useEffect(() => {
    const results = statesData.filter((item) =>
      item[0].state.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredData(results);
  }, [searchTerm, statesData]);

  if (loading)
    return (
      <div className="min-h-screen bg-[#111827] flex items-center justify-center text-white">
        Memproses Data Wilayah...
      </div>
    );

  return (
    <div className="min-h-screen bg-[#111827] text-white py-12 px-4">
      <div className="container mx-auto">
        {/* Header & Filter Section */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-4">
          <div>
            <h1 className="text-3xl font-bold italic">Regional Trends</h1>
            <p className="text-gray-400 text-sm">
              Visualisasi perbandingan tren harian antar wilayah.
            </p>
          </div>

          <div className="w-full md:w-80">
            <TextInput
              id="search"
              type="text"
              icon={HiSearch}
              placeholder="Cari wilayah (Contoh: NY, CA...)"
              required
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="dark"
            />
          </div>
        </div>

        {/* Grid Stats */}
        {filteredData.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredData.map((history) => {
              const latest = history[0];
              const trend = history.map((h) => h.positiveIncrease).reverse();

              return (
                <CardComp
                  key={latest.state}
                  title={`State: ${latest.state}`}
                  value={latest.positive}
                  color="text-blue-400"
                  chartColor="#60a5fa"
                  chartData={trend}
                  desc={`Update: ${latest.date
                    .toString()
                    .slice(4)} | New Case: ${latest.positiveIncrease}`}
                />
              );
            })}
          </div>
        ) : (
          <div className="text-center py-20 bg-[#1f2937] rounded-xl border border-dashed border-gray-700">
            <p className="text-gray-500 italic">
              Wilayah "{searchTerm}" tidak ditemukan.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
