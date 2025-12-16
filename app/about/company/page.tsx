"use client";

import Navbar from "@/app/components/navbar/page";
import { FaFilePdf, FaCheck } from "react-icons/fa"; 

const CompanyProfilePage = () => {
  return (
    <>
      <Navbar />

      {/* ================= 1. HEADER IMAGE SECTION ================= */}
      <section className="relative w-full h-[400px] flex items-center justify-center bg-[#343A40] animate-fadeIn">
        {/* Background Image */}
        <div className="absolute inset-0 overflow-hidden">
          <img 
            src="/images/office-team.jpg" // GANTI DENGAN GAMBAR ANDA
            alt="Office Team" 
            className="w-full h-full object-cover opacity-40" // Opacity dikurangi sedikit agar teks lebih terbaca
          />
        </div>
        <div className="relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white tracking-wide uppercase drop-shadow-md">
            Tentang Perusahaan
          </h1>
          {/* Garis Bawah: Menggunakan Accent Utama (Biru) */}
          <div className="w-24 h-1 bg-[#007BFF] mx-auto mt-4 rounded-full"></div>
        </div>
      </section>

      {/* ================= 2. SEJARAH & DOWNLOAD PROFILE ================= */}
      <section className="py-20 px-6 bg-white animate-fadeIn">
        <div className="max-w-6xl mx-auto">
          
        <div className="flex flex-col md:flex-row gap-4 justify-center mb-16">
        {/* Ganti <button> menjadi <a> */}
        <a 
            href="/COMPRO_RESMI_GJQ.pdf" // Sesuaikan dengan lokasi file di folder public
            download="COMPRO_RESMI_GJQ.pdf" // Nama file saat disimpan oleh user
            className="flex items-center justify-center gap-3 bg-white border-2 border-[#DEE2E6] px-6 py-4 rounded-lg hover:border-[#007BFF] hover:bg-blue-50 transition-all duration-300 w-full md:w-auto group cursor-pointer"
        >
            <FaFilePdf className="text-red-600 text-2xl group-hover:scale-110 transition-transform" />
            <span className="font-semibold text-[#343A40] group-hover:text-[#007BFF]">
                DOWNLOAD COMPANY PROFILE
            </span>
        </a>
        </div>

          {/* Konten Sejarah */}
          <div className="text-center md:text-left">
            {/* Judul: Menggunakan Accent Utama (Biru) */}
            <h2 className="text-3xl font-bold text-[#007BFF] text-center mb-8 uppercase">Sejarah Perusahaan</h2>
            <div className="space-y-6 text-[#343A40] leading-relaxed text-justify">
              <p>
                Berdiri sejak tahun 2021, GJQ bergerak dalam bidang <strong className="text-[#007BFF]">Kontruksi dan Perencanaan (Design & Build)</strong>. Baik itu landed house, vertical housing, renovasi, dan bangunan semi permanen. Tahun 2023, GJQ mengembangkan area bisnis ke arah property developer. 
              </p>
              <p>
                Dalam proses pengerjaan sampai hasil akhir, GJQ selalu mengedepankan kepuasan pelanggan. Saat ini GJQ memiliki beberapa partner kerja tetap dengan presentase Customer Satisfaction yang tinggi (93%).
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= 3. VISI & MISI ================= */}
      {/* Background Section: Menggunakan Secondary Background (Abu-abu Terang) */}
      <section className="py-20 px-6 bg-[#DEE2E6]"> 
        <div className="max-w-6xl mx-auto border-t-4 border-[#007BFF] rounded-xl p-8 md:p-12 bg-white shadow-xl relative">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Kolom Visi */}
            <div>
              <h3 className="text-3xl font-serif text-[#007BFF] text-center mb-6 font-bold">VISI</h3>
              <ul className="space-y-4 text-[#343A40]">
                <li className="flex gap-3">
                  <FaCheck className="text-[#007BFF] mt-1 shrink-0" />
                  <span>Menjadi sebuah perusahaan yang reliable dalam bidang desain bangunan, konstruksi, dan real estate property.</span>
                </li>
              </ul>
            </div>

            {/* Kolom Misi */}
            <div>
              <h3 className="text-3xl font-serif text-[#007BFF] text-center mb-6 font-bold">MISI</h3>
              <ul className="space-y-3 text-[#343A40]">
                {[
                  "Mementingkan kebutuhan klien akan jasa perencanaan dan konstruksi serta pengadaan barang.",
                  "Menyediakan pelayanan dengan standar kualitas tinggi demi kepuasan klien.",
                  "Selangkah lebih depan akan perubahan dan perkembangan pembangunan mengikuti zaman",
                  "Memberikan fasilitas hunian yang layak dan unik bagi pengguna bangunan ",
                ].map((item, index) => (
                  <li key={index} className="flex gap-3">
                    <FaCheck className="text-[#007BFF] mt-1 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

        </div>
      </section>

      {/* ================= 4. MAKNA NAMA & LOGO ================= */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto border border-gray-200 rounded-xl p-8 shadow-sm hover:shadow-md transition-shadow">
          <h2 className="text-3xl font-bold text-[#007BFF] text-center mb-10 uppercase">Makna Nama</h2>
          
          <div className="flex flex-col md:flex-row items-start gap-10">
            {/* Bagian Logo (Kiri) */}
            <div className="w-full md:w-1/3 flex flex-col items-center">
              <img 
                src="/gjq.png" // GANTI DENGAN LOGO PERUSAHAAN ANDA
                alt="Logo Perusahaan" 
                className="w-64 h-auto mb-4"
              />
              <p className="text-center text-sm text-gray-500 italic">
                "Rumah yang dibangun di atas pondasi yang kokoh dan tak tergoyahkan layaknya gunung penopang bumi."
              </p>
            </div>

            {/* Bagian Penjelasan (Kanan) */}
            <div className="w-full md:w-2/3 space-y-6 text-[#343A40]">
              <p>
            Griya Jichu Qof terdiri dari beberapa elemen filosofis:
              </p>
              {/* Bullet points menggunakan warna Biru */}
              <ul className="space-y-4 list-disc pl-5 marker:text-[#007BFF]">
                <li>
                  <strong>Griya</strong> merupakan bahasa sansekerta yang berarti rumah.
                </li>
                <li>
                  <strong>Jichu</strong> adalah pondasi yang diambil dari bahasa Mandarin
                </li>
                <li>
                  <strong>Qof</strong> adalah sebuah gunung yang tak kasat mata yang berfungsi sebagai pondasi bumi dalam mitologi islam. 
                </li>
                
              </ul>
            </div>
          </div>
        </div>
      </section>

     

    </>
  );
};

export default CompanyProfilePage;