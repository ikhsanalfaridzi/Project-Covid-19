import CardComp from "./CardComp";

export default function CardList({ stats, rawHistory }) {
  if (!stats || !rawHistory.length) return null;

  // Mengambil tren untuk masing-masing kategori (7 hari terakhir)
  const positiveTrend = rawHistory.map(d => d.positive).reverse();
  const increaseTrend = rawHistory.map(d => d.positiveIncrease).reverse();
  const hospitalTrend = rawHistory.map(d => d.hospitalizedCurrently).reverse();
  const deathTrend = rawHistory.map(d => d.death).reverse();

  return (
    <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">
      <CardComp 
        title="Total Akumulasi" 
        value={stats.positive} 
        color="text-blue-600" 
        chartColor="#2563eb"
        chartData={positiveTrend}
        desc="Tren total kasus yang terkonfirmasi."
      />
      <CardComp 
        title="Kasus Baru" 
        value={stats.positiveIncrease} 
        color="text-orange-500" 
        chartColor="#f97316"
        chartData={increaseTrend}
        desc="Fluktuasi penambahan kasus harian."
      />
      <CardComp 
        title="Rawat Inap" 
        value={stats.hospitalizedCurrently} 
        color="text-red-600" 
        chartColor="#dc2626"
        chartData={hospitalTrend}
        desc="Tren beban harian pasien di RS."
      />
      <CardComp 
        title="Total Kematian" 
        value={stats.death} 
        color="text-gray-700" 
        chartColor="#374151"
        chartData={deathTrend}
        desc="Statistik fatalitas akumulatif."
      />
    </div>
  );
}