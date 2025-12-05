import Image from "next/image";
import Link from "next/link";


export default function AddSuperior() {
  return (
    <main className="min-h-screen bg-gray-50 text-gray-800 flex flex-col items-center justify-center px-6">
      <div className="max-w-2xl text-center">
        <h1 className="text-4xl font-bold mb-4 text-blue-600">
          Tambah additional superior karyawan di Odoo
        </h1>
        <p className="text-lg mb-6">
          Nih, Caranya nih! Diperhatikan yaa! 
        </p>
      </div>

      <div className="mt-16 max-w-3xl w-full">
          <div className="p-4 bg-white rounded-xl shadow">
            <ol className="list-decimal list-inside text-left">
             <li>Buka Odoo</li>
                <li>Klik Button 4 kotak</li>
                <li>Lalu klik HR Core</li>
                <li>Klik Employee di header, lalu pilih Employee Assignment</li>
                <li>Cari nama karyawan yang dituju</li>
                <li>Klik edit</li>
                <li>Lalu tambah add superior nya</li>
                <li>Save</li>
                <li>Lalu lakukan Sync di MyHR</li>
                <li>Jangan lupa rekap di excel</li>
            </ol>
          </div>
        <Link
          href="/user"
          className="inline-block mt-6 bg-blue-600 text-white px-6 py-2 rounded-xl hover:bg-blue-700 transition"
        >
          ← Back
        </Link>
      </div>    

      <footer id="contact" className="mt-20 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} Tarisa — Made with ❤️ using Next.js
      </footer>
    </main>
  );
}
