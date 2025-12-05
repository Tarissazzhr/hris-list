import Image from "next/image";
import Link from "next/link";


export default function ResetPassword() {
  return (
    <main className="min-h-screen bg-gray-50 text-gray-800 flex flex-col items-center justify-center px-6">
      <div className="max-w-2xl text-center">
        <h1 className="text-4xl font-bold mb-4 text-blue-600">
          Reset Password Email Karyawan
        </h1>
        <p className="text-lg mb-6">
          Nih, Caranya nih! Diperhatikan yaa! 
        </p>
      </div>

      <div className="mt-16 max-w-3xl w-full">
          <div className="p-4 bg-white rounded-xl shadow">
            <h3 className="text-lg mb-2">Kirim Email Ke Tim IT Helpdesk </h3>
            <pre className="text-lg mb-6">
              To: IT Helpdesk <br />
              Subject: [iNews - HRD][Email] Reset Password Email Karyawan <br />
              Body: <br />
              Dear Tim IT Helpdesk,  <br />
              Mohon bantuannya untuk me-reset password email berikut. <br />
              1. Nama Karyawan &lt;email mnc karyawan&gt; <br />
              Karena ybs tidak bisa login di outlook. <br />
              <br />
              Footer:<br />
              Terima Kasih<br />
              Best Regards,<br />
              Nicholas Agung Setiawan<br />
              HRIS Specialist<br />
              iNews Media Group | PT. MNC Televisi Network<br />
              iNews Tower Lt. 7 Jl. KH. Wahid Hasyim Kav. 28<br />
              Jakarta - Indonesia<br />
              nicholas.agung@mncgroup.com
            </pre>
          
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
