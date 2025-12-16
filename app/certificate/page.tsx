"use client";

import Navbar from "../components/navbar/page";
import { useState } from "react";

const CertificatePage = () => {
// Definisikan tipe datanya dulu (bisa di atas component atau di luar)
type CertificateType = {
  src: string;
  title: string;
};

// Ubah baris useState menjadi:
const [selectedImage, setSelectedImage] = useState<CertificateType | null>(null);

  // Data sertifikat (Agar kodingan tidak berulang-ulang/DRY)
  const certificates = [
    { src: "/certificate/1.png", title: "Sertifikat Anti-Bribery Management System" },
    { src: "/certificate/2.png", title: "Sertifikat Quality Management System" },
    { src: "/certificate/3.png", title: "Sertifikat Environmental Management System" },
    { src: "/certificate/4.png", title: "Sertifikat Occupational Health & Safety" },
    { src: "/certificate/5.png", title: "Surat Perizinan Berusaha Berbasis Resiko" },
    { src: "/certificate/6.png", title: "Surat Perizinan Berusaha Berbasis Resiko" },
    { src: "/certificate/7.png", title: "Surat Perizinan Berusaha Berbasis Resiko" },
    { src: "/certificate/8.png", title: "Surat Perizinan Berusaha Berbasis Resiko" },
    { src: "/certificate/9.png", title: "Surat Perizinan Berusaha Berbasis Resiko" }, // Tambahkan sertifikat lainnya sesuai kebutuhan
  ];

  return (
    <>
      <Navbar />

      {/* ================= CERTIFICATE SECTION ================= */}
      <section className="px-6 min-h-screen w-full bg-gray-100 flex flex-col items-center justify-center font-sans py-24 animate-fadeIn p-10  text-white rounded-lg">
        
        {/* Container Utama */}
        <div className="max-w-7xl w-full text-gray-700">
            
            {/* Judul Section */}
            <h2 className="mb-12 text-3xl font-bold text-center text-gray-800 md:text-5xl">
                Legalitas & Sertifikat
            </h2>

            {/* Container Grid (Lebih rapi daripada flex biasa untuk galeri) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
                
                {certificates.map((cert, index) => (
                  <div 
                    key={index}
                    onClick={() => setSelectedImage(cert)}
                    className="group bg-white p-3 rounded-xl shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 cursor-pointer w-full max-w-[350px]"
                  >
                      {/* Wrapper Gambar (Aspek Rasio A5 Landscape) */}
                      <div className="overflow-hidden rounded-lg aspect-[1.414/1] bg-gray-200">
                        <img 
                            src={cert.src} 
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                            alt={cert.title} 
                        />
                      </div>
                      
                      {/* Judul Sertifikat */}
                      <div className="mt-4 px-2">
                        <p className="text-center font-semibold text-sm md:text-base text-gray-700 group-hover:text-blue-600 transition-colors">
                          {cert.title}
                        </p>
                      </div>
                  </div>
                ))}

            </div>
        </div>

      </section>

      {/* ================= MODAL / POPUP (ZOOM GAMBAR) ================= */}
      {selectedImage && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-fadeIn"
          onClick={() => setSelectedImage(null)} // Klik background untuk tutup
        >
          <div className="relative max-w-4xl w-full max-h-[90vh] flex flex-col items-center">
            
            {/* Tombol Close */}
            <button 
              onClick={() => setSelectedImage(null)}
              className="absolute -top-10 right-0 text-white hover:text-red-400 font-bold text-xl transition-colors"
            >
              ✕ Tutup
            </button>

            {/* Gambar Besar */}
            <img 
              src={selectedImage.src} 
              alt={selectedImage.title} 
              className="rounded-lg shadow-2xl max-w-full max-h-[80vh] object-contain"
            />
            
            {/* Judul di Modal */}
            <p className="mt-4 text-white text-lg font-medium text-center bg-black/50 px-4 py-2 rounded-full">
              {selectedImage.title}
            </p>
          </div>
        </div>
      )}
    </>
  );
};

export default CertificatePage;