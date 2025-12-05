import Image from "next/image";
import Link from "next/link";


export default function BuatPassword() {
  return (
    <main className="min-h-screen bg-gray-50 text-gray-800 flex flex-col items-center justify-center px-6">
      <div className="max-w-2xl text-center">
        <h1 className="text-4xl font-bold mb-4 text-blue-600">
          Buat Password Email Karyawan Baru
        </h1>
            <p className="text-lg mb-6">
            Nih, Caranya nih! Diperhatikan yaa! 
            </p>
      </div>

      <div className="mt-16 max-w-3xl w-full">
          <div className="p-4 bg-white rounded-xl shadow">
            <ol className="list-decimal list-inside text-left">
             <li>Catat/rekap yang akan dibuatkan password email baru</li>
                <li>Buka outlook web</li>
                <li>Masukkan email dan password karyawan</li>
                <li>Masukkan kembali email, password, dan password baru yang telah kita buat</li>
                <li>Save</li>
                <li>Lalu buka kembali email dan password barunya di outlook web</li>
                <li>Lalu pilih bahasa indonesia dan time jakarta</li>
                <li>Setelah selesai dan sudah masuk emailnya, silahkan logout</li>
                <li>Buka myhr dengan email dan password barunya</li>
                <li>Apabila berhasil masuk, tandanya udah selesai, dan boleh di logout</li>
                <li>Kirim email dan password barunya dengan template dibawah ini!</li>
            </ol>
          </div>

            <div className="p-4 bg-white rounded-xl shadow">
                <h2 className="text-2xl font-semibold mb-6 text-center">
                Step-step Login Email Karyawan IMG.
                </h2>
                <p>
                    1. Login Webmail MNC: https://webmail.mncgroup.com/owa  <br/>
                    Username : nama.karyawan.@mncgroup.com <br/>
                    Current Password : (Password baru) <br/>
                    <br/>
                    2.  Login di My HR MNC (https://myhrservices.mncgroup.com/) <br/>
                    <br/>
                    Note:<br/>
                    </p>
                    <ol className="list-decimal list-inside text-left">
                        <li>Password Email MNC Group SSO (Single Sign-On) dengan MyHR (terpusat di Outlook).</li>
                        <li>Change Password dapat diakses di Login Webmail MNC (pada menu setting -&gt; Change Password).</li>
                        <li>Password Email otomatis akan expired kurang lebih setelah 2 bulan semenjak password diganti.</li>
                        <li>Apabila gagal login di MyHR, dapat melakukan update expired password di Login Webmail MNC</li>
                        <li>Apabila lupa password dapat menghubungi IT Helpdesk ext.11111 atau email: it.helpdesk@mncgroup.com dengan Subject: [iNews - Dept][Email] Reset Password Email</li>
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
