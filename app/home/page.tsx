// pages/index.js (atau HomePage.js)

import Link from "next/link";
import Navbar from "../components/navbar/page";
// 1. IMPORT DATA JSON
import dataPortofolio from '../data/portofolio.json'; 
import Image from "next/image"; 
;

// Data Benefit yang akan di-loop (dipindahkan ke file terpisah atau dibiarkan di sini)
interface Benefit {
    icon: string;
    title: string;
}

interface ClientLogo {
    name: string;
    src: string; // Path relatif ke folder public
}


const clientLogos: ClientLogo[] = [
    { name: 'BNPP', src: '/klien-logo/logo-bnpp.png' },
    { name: 'Din Tai Fung', src: '/klien-logo/logo-din-tai-fung.png' },
    { name: 'Dining 209', src: '/klien-logo/logo-dining-209.jfif' },
    { name: 'Graha Pendaringan Banda', src: '/klien-logo/logo-graha-pendaringan-banda.jfif' },
    { name: 'Graha Segara', src: '/klien-logo/logo-graha-segara.jfif' },
    { name: 'Sentra Kuliner Bogor', src: '/klien-logo/logo-sentra-kuliner-bogos.jfif' },
    { name: 'Tokki Enginerring & Fabrication', src: '/klien-logo/logo-tokki-engineering-and-fabrication.jfif'},
    { name: 'Tom Sushi', src: '/klien-logo/logo-tom-sushi.jfif' },
    { name: 'Sinar Suria Mitragraha', src: '/klien-logo/logo-ssm.webp' },
    { name: 'Urusan Jaga Banda', src: '/klien-logo/logo-ujb.png' },
    { name: 'Kementrian Koordinator PMK', src: '/klien-logo/logo-kemenkopmk.png' },
    { name: 'Kemnaker Balai Besar K3', src: '/klien-logo/logo-balaibesark3.png' },
];

const benefitsData: Benefit[] = [
    { icon: '💬', title: 'Konsultasi Gratis' },
    { icon: '🗺️', title: 'Gambar Denah 2D' },
    { icon: '🏗️', title: 'Gambar RAB' },
    { icon: '♻️', title: 'Mendapatkan 3D' },
    { icon: '🖼️', title: 'Visual Render' },
    { icon: '📄', title: 'Gambar Teknis Arsitektur' },
    { icon: '🔨', title: 'Gambar Teknis Struktur' },
    { icon: '⚡', title: 'Gambar Teknis MEP' },
    { icon: '🧱', title: 'Kualiti Kantor Terpercaya' },
    { icon: '🖨️', title: 'Print Out' },
    { icon: '🏛️', title: 'Tampilan Fancy' },
    { icon: '🏠', title: 'Layout Efisien/Fungsional' },
    { icon: '🪑', title: 'Interior Lebih Baik' },
    { icon: '🛋️', title: 'Struktur Lebih Aman' },
    { icon: '📊', title: 'Quality Control Berlapis' },
    { icon: '🛡️', title: 'Garansi Dapat Dibangun' },
    { icon: '📝', title: 'Revisi Sampai Puas' },

    // // Baris 1: Manfaat Desain & Bangunan
    // { icon: '👑', title: 'Simbol & Status Elit' },
    // { icon: '🏛️', title: 'Tampilan Megah & Elegan' },
    // { icon: '🛋️', title: 'Tata Ruang Lega' },
    // { icon: '🪑', title: 'Interior Lebih Nyaman' },
    // { icon: '🛡️', title: 'Struktur Lebih Aman' },
    // { icon: '🏠', title: 'Long Lasting Style' },
    
    // // Baris 2: Detail Teknis
    // { icon: '☀️', title: 'Cahaya Terang Alami' },
    // { icon: '♻️', title: 'Sirkulasi Hybrid' },
    // { icon: '🧱', title: 'Material Berkelas' },
    // { icon: '🏗️', title: 'Fasilitas Lengkap' },
    // { icon: '📐', title: 'Optimalisasi Lahan Kecil & Besar' },
    // { icon: '📊', title: 'Quality Control Berlapis' },

    // // Baris 3: Layanan & Gambar Teknis
    // { icon: '💬', title: 'Konsultasi Gratis' },
    // { icon: '📝', title: 'Revisi Sampai Puas' },
    // { icon: '💵', title: 'Pembayaran Bertahap' },
    // { icon: '🗺️', title: 'Gambar Denah 2D' },
    // { icon: '📦', title: 'Gambar Model 3D' },
    // { icon: '🖼️', title: 'Visual Render Eksterior' },
    
    // // Baris 4: Output & Jaminan
    // { icon: '🖥️', title: 'Bonus Suggest 3D Visual Interior' },
    // { icon: '📄', title: 'Gambar Teknis Arsitektur' },
    // { icon: '🔨', title: 'Gambar Teknis Struktur' },
    // { icon: '⚡', title: 'Gambar Teknis Elektrikal Plumbing' },
    // { icon: '🖨️', title: 'Print Out A3 & Softcopy' },
    // { icon: '✅', title: 'Mendapatkan RAB' },
    
    // // Baris 5: Pelayanan Tambahan
    // { icon: '🎬', title: 'Bonus Video 3D' },
    // { icon: '📞', title: 'Koordinasi Gambar Saat Konstruksi' },
    // { icon: '🛡️', title: 'Garansi Dapat Dibangun' },
];

const features = [
    {
      icon: "✨",
      title: "Profesional & Berpengalaman",
      desc: "Dikerjakan oleh tim arsitek ahli yang telah menangani berbagai proyek skala kecil hingga besar dengan presisi tinggi.",
    },
    {
      icon: "🎨",
      title: "Desain Estetik & Fungsional",
      desc: "Perpaduan fasad yang memukau dengan tata letak interior yang efisien, mendukung gaya hidup modern Anda.",
    },
    {
      icon: "💰",
      title: "Harga Transparan",
      desc: "Estimasi biaya (RAB) yang detail dan jelas tanpa biaya tersembunyi. Semua disesuaikan dengan budget Anda.",
    },
  ];


const servicesData = [
  {
    title: "Desain & Konstruksi Rumah",
    desc: "Wujudkan hunian impian yang nyaman, kokoh, dan sesuai gaya hidup keluarga Anda, mulai dari denah hingga finishing akhir.",
    image: "/bg/desain-rumah.png"
  },
  {
    title: "Desain & Konstruksi Villa",
    desc: "Rancang villa istimewa dengan nuansa liburan yang estetik, memaksimalkan potensi view, lahan, dan nilai investasi properti Anda.",
    image: "/bg/desain-villa.png"
  },
  {
    title: "Desain Interior",
    desc: "Ciptakan suasana ruang yang elegan, luas, dan fungsional melalui pemilihan furnitur, pencahayaan, serta tata letak yang optimal.",
    image: "/bg/desain-interior.png" 
  },
  {
    title: "Renovasi Rumah",
    desc: "Ubah tampilan rumah lama menjadi baru dan lebih modern dengan perencanaan matang untuk efisiensi biaya serta struktur yang aman.",
    image: "/bg/renovasi-rumah.png" // Pastikan ganti dengan gambar renovasi jika ada
  },
  {
    title: "Bangunan Komersial & Lainnya",
    desc: "Solusi rancang bangun untuk ruko, kantor, atau fasilitas umum lainnya dengan standar struktur terjamin dan fasad menarik.",
    image: "/bg/desain-komersial.png" 
  }
];
const HomePage = () => {
  // 2. HITUNG JUMLAH PROYEK
  const totalProjects = dataPortofolio.length;

  return (
    <>
      <Navbar />

      {/* ================= HERO SECTION ================= */}
      <section
        className="relative flex items-center justify-center w-full min-h-screen bg-center bg-cover overflow-hidden"
        style={{ backgroundImage: `url('bg/bg.png')` }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/30" />

        {/* Content Center */}
        <div className="relative text-center px-6 max-w-3xl animate-fadeSlideUp">
          <p className="text-5xl text-gray-50 text-center mb-5 text-bold ">
            Ruang Indah Dimulai dari Desain yang Tepat
          </p>

          <p
            className="text-base md:text-lg text-gray-200 leading-relaxed mb-8"
            style={{ fontFamily: `'Inter', sans-serif` }}
          >
            Kami membantu merancang ruang yang estetis, modern, dan selaras
            dengan kenyamanan serta gaya hidup Anda.
          </p>

          <Link
            href="/contact"
            className="px-20 py-4 font-bold text-gray-300 bg-blue-500 rounded-lg shadow-xl
                      hover:bg-blue-700 hover:shadow-2xl hover:scale-[1.05] transition-all duration-300"
            style={{ fontFamily: `'Inter', sans-serif` }}
          >
            Konsultasi Gratis
          </Link>
        </div>
      </section>

      {/* ================= AKUMULASI SECTION =================*/}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto text-center px-4">
            <h3 className="text-xl font-semibold text-gray-600 mb-2">
                Kepercayaan yang Kami Bangun
            </h3>
            {/* 3. MENAMPILKAN STATISTIK */}
            <div className="inline-block px-10 py-4 bg-blue-600 rounded-xl shadow-xl">
              <a href="/portofolio">
                <p className="text-3xl font-extrabold text-white">
                    Terpercaya membuat proyek sebanyak <span className="text-yellow-300"> 
                        {totalProjects}
                    </span> 
                    
                </p>
              </a>     
            </div>
        </div>
      </section>

      {/* ================= SERVICE SECTION ================= */}
      <section className="px-6 py-20 w-full bg-blue-400 text-white">
      <h2 className="text-4xl font-bold text-center mb-12">Layanan Kami</h2>

      {/* Grid Responsif: 1 kolom di HP, 2 di Tablet, 3 di Laptop */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
        
        {servicesData.map((service, index) => (
          <div 
            key={index} 
            className="group border border-white/30 bg-white/5 rounded-xl shadow-md hover:shadow-2xl hover:bg-white/10 transition duration-300 overflow-hidden flex flex-col"
          >
            {/* WRAPPER GAMBAR */}
            {/* h-48 membuat tinggi gambar fix (sekitar 192px), object-cover memotong gambar agar rapi */}
            <div className="relative w-full h-48 overflow-hidden">
               <img 
                  src={service.image} 
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
               />
            </div>

            {/* KONTEN TEXT */}
            <div className="p-6 flex flex-col grow">
              <h3 className="text-xl font-bold mb-3 text-yellow-300">
                {service.title}
              </h3>
              <p className="text-gray-100 text-sm leading-relaxed opacity-90">
                {service.desc}
              </p>
            </div>
          </div>
        ))}

      </div>
    </section>

      {/* ================= PORTFOLIO SECTION ================= */}
      <section className="px-8 py-20 bg-gray-200 text-gray-600">
        <h2 className="text-4xl font-bold text-center mb-10">Proyek Kami</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          <img src="bg/bg (3).png" className="rounded shadow-md hover:scale-105 transition" />
          <img src="bg/bg (8).png" className="rounded shadow-md hover:scale-105 transition" />
          <img src="bg/bg (11).png" className="rounded shadow-md hover:scale-105 transition" />
        </div>

        <div className="text-center mt-10">
          <Link
            href="/portofolio"
            className="px-10 py-3 bg-blue-500  text-white rounded hover:bg-blue-800 transition"
          >
            Lihat Selengkapnya
          </Link>
        </div>
      </section>

              {/* ================= WHY US SECTION ================= */}
      <section className="px-6 py-24 w-full bg-slate-50 text-gray-800">
      <div className="max-w-6xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight mb-4">
            Kenapa Memilih Kami?
          </h2>
          <div className="w-24 h-1.5 bg-blue-500 mx-auto rounded-full"></div>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto text-lg">
            Kami tidak hanya membangun rumah, kami membangun kepercayaan dan masa depan Anda.
          </p>
        </div>

        {/* Grid Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((item, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 
                         transition-all duration-300 hover:shadow-xl hover:-translate-y-2 group"
            >
              {/* Icon Circle */}
              <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center text-3xl mb-6 group-hover:bg-blue-500 transition-colors duration-300">
                <span className="group-hover:scale-110 transition-transform duration-300">
                    {item.icon}
                </span>
              </div>

              <h3 className="text-xl font-bold mb-3 text-gray-900 group-hover:text-blue-600 transition-colors">
                {item.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>


      {/* ================= APA YANG ANDA DAPATKAN SECTION ================= */}
      {/* <section className="px-8 py-20 w-full bg-gray-50">
        <h2 className="text-4xl font-bold text-center mb-16 text-gray-900">
            APA YANG AKAN ANDA DAPATKAN?
        </h2>

        <div className="max-w-7xl mx-auto grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-x-4 gap-y-12 text-center">
            
            {benefitsData.map((benefit: Benefit, index: number) => (
                <div key={index} className="flex flex-col items-center justify-start h-full px-2"> */}
                    {/* Ikon/Emoji */}
                    {/* <div className="text-4xl mb-3 text-yellow-700">
                        {benefit.icon}
                    </div> */}
                    
                    {/* Judul Benefit */}
                    {/* <p className="text-sm font-semibold text-gray-800 leading-snug">
                        {benefit.title}
                    </p>
                </div>
            ))}
            
        </div>
      </section> */}

      {/* ================= BENEFIT SECTION ================= */}
      <section className="relative px-8 py-24 w-full bg-gradient-to-b from-gray-50 to-blue-50 overflow-hidden">
        {/* Decor BG */}
        <div className="absolute -top-20 -left-20 w-96 h-96 bg-blue-300/30 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-20 -right-20 w-[500px] h-[500px] bg-yellow-300/20 rounded-full blur-3xl"></div>

        <div className="relative max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-extrabold text-center mb-16 text-gray-900">
            APA YANG AKAN ANDA DAPATKAN?
          </h2>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {benefitsData.map((benefit, index) => (
              <div
                key={index}
                className="group flex flex-col items-center text-center
                           p-6 rounded-2xl
                           bg-white/80 backdrop-blur
                           border border-gray-200
                           shadow-md
                           hover:shadow-2xl
                           hover:-translate-y-2
                           transition-all duration-300"
              >
                {/* Icon */}
                <div 
                  className="w-10 h-10 mb-4 rounded-full
                             bg-gradient-to-br from-blue-500 to-blue-700
                             flex items-center justify-center
                             text-3xl text-white
                             shadow-lg
                             group-hover:scale-110
                             transition-transform"
                >
                  {benefit.icon}
              </div>

              {/* Title */}
                <p className="text-sm font-semibold text-gray-800 leading-snug
                              group-hover:text-blue-600 transition-colors">
                  {benefit.title}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* ================= ABOUT SECTION ================= */}
      {/* <section className="px-6 py-20 w-full min-h-screen bg-gray-200 flex items-center justify-center font-sans ">
        <div className="grid items-center gap-12 mx-auto max-w-7xl md:grid-cols-2 text-gray-700">
          <div>
            <div className="bg-white shadow-lg hover:scale-105 transition cursor-pointer p-4 rounded-md">
              <img src="bg/bg (10).png" className="rounded-lg" alt="Architecture" />
            </div>
          </div>

          <div>
            <h2 className="mb-4 text-3xl font-bold text-gray-700 md:text-4xl">
              About Company
            </h2>

            <p className="mb-4 leading-relaxed text-gray-700">
              <span className="font-bold text-xl text-gray-700">Griya Jichu Qof memiliki makna:</span>
              <br /> Griya merupakan bahasa sansekerta yang berarti rumah. Jichu adalah pondasi yang diabil dari bahasa Mandarin, dan Qof adalah sebuah gunung yang tak kasat mata yang berfungsi sebagai pondasi bumi dalam mitologi islam.
            </p>
            <p className="mb-4 leading-relaxed text-gray-700">
              Berdiri sejak tahun 2021, GJQ bergerak dalam bidang kontruksi dan perencanaan (Design & Build). Baik itu landed house, vertical housing, renovasi, dan bagunan semi permanen. Tahun 2023, GJQ akan mengembangkan area bisnis ke arah property developer.
            </p>

            <p className="leading-relaxed text-gray-700">
              Dalam proses pengerjaan sampai hasil akhir, GJQ selalu mengedepankan kepuasan pelanggan. Saat ini GJQ memiliki beberapa partner kerja tetap dengan presentase Customer Satisfaction yang tinggi (93%).
            </p>
          </div>
        </div>
      </section> */}

      



      {/* ================= KLIEN KAMI SECTION (NEW) ================= */}
      <section className="px-8 py-20 w-full bg-gray-200">
        <h2 className="text-4xl font-bold text-center mb-12 text-gray-900 uppercase">
            KLIEN KAMI
        </h2>
        
        <div className="max-w-7xl mx-auto grid grid-cols-4 sm:grid-cols-6 lg:grid-cols-8 gap-4 sm:gap-6">
            
            {clientLogos.map((logo: ClientLogo, index: number) => (
                <div 
                    key={index} 
                    className="p-3 sm:p-4 bg-white border border-gray-200 rounded-xl shadow-md flex items-center justify-center h-40 sm:h-24 transition duration-300 hover:shadow-lg hover:scale-[1.03]"
                    title={logo.name} 
                >
                    {/* Menggunakan Next/Image untuk optimasi logo */}
                     <Image
                        src={logo.src}
                        alt={`Logo ${logo.name}`}
                        width={150} // Ukuran dasar width
                        height={40} // Ukuran dasar height
                        style={{ width: '100%', height:  '150%', objectFit: 'contain'}}
                        priority={true} // Prioritas tinggi karena ini adalah section penting
                    /> 
                </div>
            ))}
            
        </div>
      </section>
      {/* ================= CTA SECTION ================= */}
      <section className="px-8 py-20 bg-gray-400 text-center text-white">
        <h2 className="text-4xl font-bold mb-4">Ingin Memulai Proyek Anda?</h2>
        <p className="text-lg mb-6">
          Hubungi kami untuk konsultasi awal dan dapatkan gambaran detail perencanaan bangunan Anda.
        </p>

        <Link
          href="/contact"
          className="px-12 py-3 bg-blue-500 text-white-700 rounded hover:bg-blue-800 transition"
        >
          Hubungi Kami
        </Link>
      </section>

    </>
  );
};

export default HomePage;