export default function References() {
  const sources = [
    {
      name: "The COVID Tracking Project",
      category: "Primary Source",
      desc: "Sumber API utama untuk data historis COVID-19.",
      url: "https://covidtracking.com/data/api"
    },
    {
      name: "CDC Official",
      category: "Health Authority",
      desc: "Pusat data kesehatan resmi pemerintah Amerika Serikat.",
      url: "https://www.cdc.gov/coronavirus"
    },
    {
      name: "Flowbite React",
      category: "UI Framework",
      desc: "Library komponen untuk tampilan dashboard.",
      url: "https://flowbite-react.com/"
    },
    {
      name: "Chart.js",
      category: "Visualization",
      desc: "Engine di balik grafik sparklines dan tren harian.",
      url: "https://www.chartjs.org/"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12 px-6">
      <div className="max-w-5xl mx-auto">
        
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">References</h1>
          <p className="text-gray-600 dark:text-gray-400">Daftar pustaka dan sumber data yang digunakan dalam proyek ini.</p>
        </div>

        {/* Tabel HTML Biasa dengan Tailwind */}
        <div className="overflow-hidden rounded-lg border border-gray-200 dark:border-gray-700 shadow-sm">
          <table className="w-full text-left border-collapse bg-white dark:bg-gray-800">
            <thead className="bg-gray-100 dark:bg-gray-700">
              <tr>
                <th className="px-6 py-4 font-semibold text-gray-900 dark:text-white">Nama Sumber</th>
                <th className="px-6 py-4 font-semibold text-gray-900 dark:text-white">Kategori</th>
                <th className="px-6 py-4 font-semibold text-gray-900 dark:text-white">Deskripsi</th>
                <th className="px-6 py-4 font-semibold text-gray-900 dark:text-white text-right">Link</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {sources.map((item, index) => (
                <tr key={index} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                  <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">{item.name}</td>
                  <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-400">
                    <span className="px-2 py-1 bg-blue-50 text-blue-700 rounded-md text-xs dark:bg-blue-900/30 dark:text-blue-300">
                      {item.category}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500 dark:text-gray-400">{item.desc}</td>
                  <td className="px-6 py-4 text-right">
                    <a 
                      href={item.url} 
                      target="_blank" 
                      rel="noreferrer" 
                      className="text-blue-600 hover:text-blue-800 font-medium dark:text-blue-400"
                    >
                      Visit
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Footer Note */}
        <div className="mt-8 p-4 bg-gray-100 dark:bg-gray-800 rounded-lg italic text-sm text-gray-500 text-center">
          "Data provided by The COVID Tracking Project is used for educational purposes only."
        </div>
      </div>
    </div>
  );
}