import { Card } from "flowbite-react";

export default function Analytic() {
  const analysisCards = [
    {
      title: "20.000 Jam Entri Data",
      desc: "Analisis menunjukkan bahwa entri data manual memberikan akurasi jauh lebih tinggi daripada bot otomatis dalam menangkap anomali laporan dari berbagai wilayah.",
      tag: "Methodology",
      color: "border-blue-500"
    },
    {
      title: "Puncak Rawat Inap",
      desc: "Berdasarkan data Januari 2021, beban rumah sakit mencapai titik tertinggi. Ini menjadi indikator utama untuk kebijakan pembatasan wilayah saat itu.",
      tag: "Findings",
      color: "border-orange-500"
    },
    {
      title: "Transisi ke CDC",
      desc: "Setelah Maret 2021, pelaporan dialihkan sepenuhnya ke sistem federal. Analisis historis kami tetap menjadi referensi pembanding bagi data pemerintah.",
      tag: "Updates",
      color: "border-green-500"
    }
  ];

  return (
    <div className="min-h-screen bg-[#111827] text-white py-12 px-6">
      <div className="max-w-6xl mx-auto">
        
        {/* Header Section */}
        <div className="text-center mb-12">
          <h1 className="text-3xl font-bold italic mb-2">Analysis & Insights</h1>
          <p className="text-gray-400">Rangkuman temuan kritis dan umpan balik dari pengolahan data pandemi.</p>
        </div>

        {/* Analysis Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {analysisCards.map((item, index) => (
            <Card key={index} className={`bg-[#1f2937] border-t-4 ${item.color} border-x-0 border-b-0 shadow-lg`}>
              <div className="flex justify-between items-start mb-2">
                <span className="text-[10px] uppercase font-bold px-2 py-1 bg-gray-700 rounded text-gray-300">
                  {item.tag}
                </span>
              </div>
              <h5 className="text-xl font-bold text-white mb-2">{item.title}</h5>
              <p className="text-sm text-gray-400 leading-relaxed">
                {item.desc}
              </p>
            </Card>
          ))}
        </div>

        {/* Feedback & Status Section */}
        <div className="bg-[#1f2937] rounded-xl p-8 border border-gray-700 shadow-2xl">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="max-w-xl">
              <h2 className="text-2xl font-bold mb-4">Sistem Feedback</h2>
              <p className="text-gray-400 mb-4 text-sm">
                Dashboard ini dirancang untuk kemudahan akses data publik. Jika Anda menemukan ketidaksesuaian pada visualisasi tren, silakan merujuk pada dokumentasi teknis kami.
              </p>
              <div className="flex gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-xs text-gray-300">Data Integrity: Verified</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span className="text-xs text-gray-300">API: Connected</span>
                </div>
              </div>
            </div>
            
            <div className="w-full md:w-auto">
               <button className="w-full md:w-auto bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-bold transition-all shadow-lg active:scale-95">
                 Send Feedback
               </button>
            </div>
          </div>
        </div>

        {/* Note kaki */}
        <p className="text-center text-gray-600 text-[11px] mt-12 italic">
          *Analisis ini disarikan dari catatan publik The COVID Tracking Project.
        </p>

      </div>
    </div>
  );
}