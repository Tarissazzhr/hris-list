"use client";

import Image from "next/image";
import Link from "next/link";

export default function UserPage() {
  return (
    <main className="min-h-screen bg-gray-50 text-gray-800 flex flex-col items-center justify-center px-6">
      <div className="max-w-2xl text-center">
        <h1 className="text-4xl font-bold mb-4 text-blue-600">
          Hi, HRIS Intern 👋
        </h1>
        <p className="text-lg mb-6">
          Halaman ini akan memberikan kamu Jobdesk atau Job Specification HRIS as an Intern
        </p>

        <div className="flex justify-center gap-4">
          <a href="#tasks" className="bg-blue-600 text-white px-4 py-2 rounded-xl hover:bg-blue-700 transition">
            View Daily Tasks
          </a>
          <a href="#projects" className="border border-blue-600 text-blue-600 px-4 py-2 rounded-xl hover:bg-blue-50 transition">
            View Projects
          </a>
        </div>
      </div>

      <section id="tasks" className="mt-16 max-w-3xl w-full">
        <h2 className="text-2xl font-semibold mb-6 text-center">Daily Tasks</h2>
        
        <div className="grid md:grid-cols-2 gap-6">

          <Link href="user/reset-password" className="p-4 bg-white rounded-xl shadow hover:shadow-lg transition">
          <h3 className="font-semibold text-lg mb-2">Reset Password Email Karyawan</h3>
          </Link>

          <Link href="user/buat-password" className="p-4 bg-white rounded-xl shadow hover:shadow-lg transition">
          <h3 className="font-semibold text-lg mb-2">Buat Password Email Karyawan Baru</h3>
          </Link>
          
          <Link href="user/pengkinian" className="p-4 bg-white rounded-xl shadow hover:shadow-lg transition">
          <h3 className="font-semibold text-lg mb-2">Proses Pengkinian Data</h3>
          </Link>

          <Link href="user/reset-cuti" className="p-4 bg-white rounded-xl shadow hover:shadow-lg transition">
          <h3 className="font-semibold text-lg mb-2">Reset Cuti Karyawan Resign</h3>
          </Link>

          <Link href="user/absen-biostar" className="p-4 bg-white rounded-xl shadow hover:shadow-lg transition">
          <h3 className="font-semibold text-lg mb-2">Tarik Absen di Biostar</h3>
          </Link>

          <Link href="user/absen-myhr" className="p-4 bg-white rounded-xl shadow hover:shadow-lg transition">
          <h3 className="font-semibold text-lg mb-2">Tarik Absen di MyHR</h3>
          </Link>

          <Link href="user/add-superior" className="p-4 bg-white rounded-xl shadow hover:shadow-lg transition">
          <h3 className="font-semibold text-lg mb-2">Tambah Additional Superior Karyawan</h3>
          </Link>

          <Link href="user/update-so" className="p-4 bg-white rounded-xl shadow hover:shadow-lg transition">
          <h3 className="font-semibold text-lg mb-2">Update SO</h3>
          </Link>

          <Link href="user/update-data-odoo" className="p-4 bg-white rounded-xl shadow hover:shadow-lg transition">
          <h3 className="font-semibold text-lg mb-2">Update Data Karyawan di Odoo</h3>
          </Link>

        </div>
      </section>


      <section id="projects" className="mt-16 max-w-3xl w-full">
        <h2 className="text-2xl font-semibold mb-6 text-center">Projects</h2>
      </section>

      <footer id="contact" className="mt-20 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} Tarisa — Made with ❤️ using Next.js
      </footer>
    </main>
  );
}

