import { Card } from "flowbite-react";

export default function About() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-4">
            About The Data
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            Informasi mengenai sumber dan metodologi data COVID-19.
          </p>
        </div>

        {/* Grid Card Tanpa Accordion agar Anti-Error */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <Card className="border-t-4 border-blue-600">
            <h5 className="text-xl font-bold text-white">Sumber Data</h5>
            <p className="text-sm text-gray-500">
              Data ditarik dari <strong>The COVID Tracking Project API</strong>.
            </p>
          </Card>
          
          <Card className="border-t-4 border-orange-500">
            <h5 className="text-xl font-bold text-white">Status Arsip</h5>
            <p className="text-sm text-gray-500">
              Pengumpulan data resmi berakhir pada <strong>7 Maret 2021</strong>.
            </p>
          </Card>

          <Card className="border-t-4 border-red-600">
            <h5 className="text-xl font-bold text-white">Akurasi</h5>
            <p className="text-sm text-gray-500">
              Menggunakan data publik terkonfirmasi dari wilayah Amerika Serikat.
            </p>
          </Card>
        </div>
      </div>
    </div>
  );
}