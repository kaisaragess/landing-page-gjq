"use client";

import Navbar from "@/app/components/navbar/page";
import React from "react";
// Import tambahan ikon: FaInstagram dan FaGlobe
import { FaWhatsapp, FaPhoneAlt, FaEnvelope, FaInstagram, FaGlobe } from "react-icons/fa"; 

const ContactPage = () => {
  return (
    <>
      <Navbar />
      <section className="min-h-screen flex items-center justify-center bg-gray-50 px-6 py-20 font-sans animate-fadeIn p-10  text-white rounded-lg">
        
        {/* Container Utama */}
        <div className="max-w-4xl w-full bg-white p-8 md:p-12 rounded-xl shadow-lg">
            
            {/* Judul Halaman */}
            <h2 className="text-3xl font-bold mb-10 text-gray-800 text-center">
                Konsultasi dan Pemesanan
            </h2>

            {/* --- BAGIAN TOMBOL WHATSAPP HIJAU --- */}
            <div className="space-y-4 mb-12">
                <a 
                    href="https://wa.me/6281380659866" 
                    target="_blank"
                    className="flex items-center justify-center gap-3 w-full bg-[#009000] hover:bg-green-700 text-white font-bold py-4 px-6 rounded-full shadow-md transition-all duration-300 hover:scale-[1.02]"
                >
                    <FaWhatsapp className="text-2xl" />
                    <span className="text-lg">Konsultasi via WhatsApp</span>
                </a>
            </div>

            {/* --- BAGIAN KOLOM TELEPON & QR CODE --- */}
            <div className="flex flex-col items-center justify-center">
                <div className="flex flex-col items-center text-center">
                    <div className="flex items-center gap-2 mb-2 text-gray-800 font-semibold">
                        <FaPhoneAlt /> Nomor Telepon Bapak Ismi:
                    </div>
                    <a href="tel:+6281380659866" className="text-blue-900 font-bold text-xl mb-6 hover:underline">
                        +6281380659866
                    </a>

                    <p className="font-semibold text-gray-800 mb-2">QR Code WA Bapak Ismi </p>
                    <div className="border-2 border-gray-200 p-2 rounded-lg">
                        <img 
                            src="../qr_kontak_bapak_ismi.png" 
                            alt="QR Code WhatsApp" 
                            className="w-40 h-40 object-contain"
                        />
                    </div>
                </div>
            </div>

           

            {/* --- FOOTER INFO --- */}
            <div className="mt-8 space-y-3">
                <p className="text-center text-gray-500 text-sm">
                    Fast Respon via WA disertai Nama & Lokasi
                </p>

                <p className="text-center text-gray-500 text-sm">
                    Jam Fast Respon : Senin - Jumat 09.00 - 17.00 WIB
                </p>

                <p className="text-center text-gray-500 text-sm max-w-lg mx-auto">
                    Jl. Sunter Kemayoran No. 45A, Sunter Jaya. Kec. Tj. Priok Kota Jakarta Utara, Indonesia
                </p>
            </div>

             {/* --- BAGIAN KONTAK DIGITAL (EMAIL, IG, WEB) --- */}
            <div className="mt-12 text-center border-t pt-8">
                
                {/* 1. Email */}
                <div className="mb-6">
                    <div className="flex items-center justify-center gap-2 text-gray-800 font-bold mb-1">
                        <FaEnvelope /> Email Konsultasi:
                    </div>
                    <a href="mailto:griyajichuqof@gmail.com" className="text-[#B4924A] font-bold text-xl hover:underline">
                        griyajichuqof@gmail.com
                    </a>
                </div>

                {/* 2. Social Media & Website (BARU) */}
                <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-10">
                    
                    {/* Link Instagram */}
                    <a 
                        href="https://instagram.com/qofdesign.id" // GANTI DENGAN LINK IG ANDA
                        target="_blank" 
                        className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-pink-50 transition-colors group"
                    >
                        <FaInstagram className="text-3xl text-pink-600 group-hover:scale-110 transition-transform" />
                        <span className="font-semibold text-gray-700 group-hover:text-pink-600">
                            @qofdesign.id
                        </span>
                    </a>

                    {/* Link Website */}
                    <a 
                        href="https://griyajichuqof.wixsite.com" // GANTI DENGAN LINK WEBSITE ANDA
                        target="_blank" 
                        className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-blue-50 transition-colors group"
                    >
                        <FaGlobe className="text-3xl text-blue-600 group-hover:scale-110 transition-transform" />
                        <span className="font-semibold text-gray-700 group-hover:text-blue-600">
                            griyajichuqof.wixsite.com
                        </span>
                    </a>

                </div>
            </div>

        </div>
      </section>
    </>
  );
};

export default ContactPage;