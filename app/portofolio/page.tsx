'use client'; 

import { useState } from 'react';
import Image from 'next/image';
import Navbar from '../components/navbar/page'; // Ganti path sesuai struktur Anda
// Import komponen Modal dan Interface yang sudah diperbaiki
import DetailModal, { ProjectData } from '../components/DetailModal/page'; 
// Asumsi path ini benar dan file JSON sudah memiliki struktur ImageData yang benar
import dataPortofolio from '../data/portofolio.json'; 

// Data JSON di-import sebagai array yang tipenya harus divalidasi sebagai ProjectData[]
const projects: ProjectData[] = dataPortofolio as ProjectData[]; 


const PortfolioPage = () => {
    // 1. STATE UNTUK MODAL
    const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
    const [selectedProject, setSelectedProject] = useState<ProjectData | null>(null);

    // 2. FUNGSI UNTUK MEMBUKA MODAL
    const openModal = (proyek: ProjectData) => {
        setSelectedProject(proyek);
        setIsModalOpen(true);
    };

    // 3. FUNGSI UNTUK MENUTUP MODAL
    const closeModal = () => {
        setIsModalOpen(false);
        // Sesuaikan timeout (300ms) dengan durasi transisi di DetailModal
        setTimeout(() => setSelectedProject(null), 300); 
    };

    return (
        <>
            <Navbar />

            <div className="min-h-screen bg-gray-50 pt-10">
                
                {/* HEADER SECTION */}
                <header className="bg-white shadow-md py-12">
                    <div className="container mx-auto px-4 text-center">
                        <h1 className="text-5xl font-extrabold text-gray-900 mb-2">
                            Portofolio 
                        </h1>
                        <p className="text-xl text-gray-600">
                            Kumpulan desain dan konstruksi terbaik dari kami.
                        </p>
                    </div>
                </header>

                {/* PORTFOLIO GRID SECTION */}
                <main className="container mx-auto py-16 px-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mx-30">
                        
                        {/* Mapping data portofolio */}
                        {projects.map((proyek: ProjectData) => (
                            <div 
                                key={proyek.id} 
                                // Tambahkan cursor-pointer pada container card
                                className="bg-white rounded-xl shadow-xl overflow-hidden flex flex-col transform transition duration-300 hover:shadow-2xl hover:-translate-y-1 cursor-pointer"
                                onClick={() => openModal(proyek)} // Tambahkan fungsi klik di sini
                            >
                                
                                {/* GAMBAR THUMBNAIL */}
                                <div className="relative w-full h-64 bg-gray-200"> {/* Tambahkan bg-gray-200 sebagai placeholder */}
                                    {proyek.gambar.length > 0 && proyek.gambar[0].url ? (
                                        <Image
                                            // PERBAIKAN: Mengakses properti 'url' dari objek pertama di array 'gambar'
                                            src={proyek.gambar[0].url} 
                                            alt={proyek.judul}
                                            
                                            // PERBAIKAN: Gunakan properti 'fill' untuk mengisi container yang responsif (h-64)
                                            fill 
                                            // PERBAIKAN: Hapus width/height eksplisit saat menggunakan fill
                                            
                                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                            style={{ objectFit: 'cover' }}
                                            className="transition duration-500 ease-in-out hover:opacity-90"
                                            priority={false} // Atur ke false untuk lazy loading pada grid
                                        />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center text-gray-500 font-medium">
                                            Tidak Ada Gambar Utama
                                        </div>
                                    )}
                                </div>

                                {/* DETAIL PROYEK */}
                                <div className="p-6 flex flex-col grow">
                                    <h2 className="text-2xl font-bold text-gray-900 mb-2 leading-snug">
                                        {proyek.judul}
                                    </h2>
                                    
                                    {/* Kategori dan Status */}
                                    <div className="flex flex-wrap gap-2 mb-4">
                                        {proyek.kategori.map((kat, index) => (
                                            <span key={index} className="px-3 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800">
                                                {kat}
                                            </span>
                                        ))}
                                        <span className={`px-3 py-1 text-xs font-semibold rounded-full ${proyek.status === 'Finished' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                                            {proyek.status}
                                        </span>
                                    </div>

                                    {/* Deskripsi Singkat */}
                                    {/* <p className="text-sm text-gray-700 mb-4 line-clamp-3 grow">
                                        {proyek.deskripsi}
                                    </p> */}

                                    {/* META DATA */}
                                    <div className="border-t pt-4 text-sm text-gray-600 space-y-1">
                                        <p><span className="font-semibold">Klien:</span> {proyek.klien}</p>
                                        <p><span className="font-semibold">Lokasi:</span> {proyek.lokasi} ({proyek.tahun})</p>
                                    </div>
                                    
                                    {/* Tombol Detail (Memicu Modal) - Opsional: dapat dihapus karena klik sudah ada di card */}
                                    <button 
                                        onClick={(e) => {
                                            e.stopPropagation(); // Mencegah klik ganda jika card juga dapat diklik
                                            openModal(proyek);
                                        }} 
                                        className="mt-4 w-full text-center bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition"
                                    >
                                        Lihat Detail Proyek
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </main>
            </div>
            
            {/* KOMPONEN MODAL DENGAN RENDER KONDISIONAL */}
            {isModalOpen && selectedProject && (
                <DetailModal 
                    proyek={selectedProject} 
                    isOpen={isModalOpen} 
                    onClose={closeModal} 
                />
            )}
        </>
    );
};

export default PortfolioPage;