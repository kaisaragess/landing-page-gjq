'use client';

import Image from 'next/image';
import { IoCloseCircleOutline } from 'react-icons/io5'; 
import { useEffect } from 'react';

// --- DEFINISI INTERFACE (Tipe Data) ---

// 1. Interface baru untuk satu item gambar (HARUS SAMA dengan output dari script generator data)
export interface ImageData {
    url: string;
    width: number;
    height: number;
}

// 2. Interface untuk satu objek Proyek
export interface ProjectData {
    id: string;
    judul: string;
    klien: string;
    tahun: string;
    lokasi: string;
    deskripsi: string;
    gambar: ImageData[]; // Menggunakan array dari ImageData
    kategori: string[]; 
    status: 'Finished' | 'On Progress' | string; // Membatasi tipe status untuk konsistensi
}

// 3. Interface untuk Props komponen DetailModal
interface DetailModalProps {
    proyek: ProjectData;
    isOpen: boolean;
    onClose: () => void;
}

// --- KOMPONEN UTAMA ---

/**
 * Komponen Modal untuk menampilkan detail proyek.
 * Menggunakan Tailwind CSS untuk styling.
 */
const DetailModal = ({ proyek, isOpen, onClose }: DetailModalProps) => {
    
    // Efek untuk mencegah scrolling background saat modal terbuka
    useEffect(() => {
        if (isOpen) {
            // Mencegah scroll pada body saat modal terbuka
            document.body.style.overflow = 'hidden';
            // Fokus ke modal untuk interaksi keyboard (opsional, tergantung implementasi fokus)
            // Namun, karena overlay menangkap klik, ini biasanya cukup.
        } else {
            // Mengembalikan scroll saat modal tertutup
            document.body.style.overflow = 'unset';
        }
        
        // Cleanup function: memastikan scroll dikembalikan jika komponen unmount
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isOpen]);

    // Handle saat modal tidak terbuka atau data proyek kosong
    if (!isOpen || !proyek) return null;

    // Menentukan warna status menggunakan switch/case (lebih mudah dikelola)
    let statusClasses = '';
    switch (proyek.status) {
        case 'Finished' :
            statusClasses = 'bg-green-500 text-white';
            break;
        case 'Desain Approved' :
            statusClasses = 'bg-yellow-500 text-white';
            break;
        default:
            statusClasses = 'bg-gray-500 text-white';
    }

    return (
        // Overlay (Latar belakang gelap dengan blur)
        <div 
            className="fixed inset-0 z-50 flex items-start justify-center bg-gray bg-opacity-50 backdrop-blur-md p-4 sm:p-8 overflow-y-auto transition-opacity duration-300" 
            onClick={onClose} // Menutup modal saat mengklik overlay
            role="dialog" // Semantik untuk dialog modal
            aria-modal="true" // Menandakan bahwa ini adalah modal
            aria-labelledby="modal-title"
        >
            
            {/* Modal Content */}
            <section 
                className="bg-white rounded-xl shadow-2xl w-full max-w-5xl my-10 overflow-hidden transform transition-transform duration-300 scale-100" 
                onClick={(e) => e.stopPropagation()} // Mencegah penutupan saat mengklik konten modal
                aria-label={`Detail Proyek: ${proyek.judul}`}
            >
                {/* Tombol Tutup */}
                <button
                    onClick={onClose}
                    className="absolute top-2 right-10 lg:right-auto lg:left-[calc(35%)] xl:left-[calc(94%)] text-white hover:text-white hover:bg-red-700 z-999 bg-red-500 rounded-full shadow-lg transition-colors duration-200"
                    aria-label="Tutup Detail Proyek"
                    title="Tutup"
                >
                    <IoCloseCircleOutline size={36} />
                </button>

                <div className="flex flex-col lg:flex-row max-h-[90vh]">

                    {/* KOLOM KIRI: GALERI FOTO (Masonry Grid) */}
                    <div className="lg:w-7/12 p-4 bg-gray-100 lg:border-r border-gray-200 overflow-y-auto max-h-[80vh] lg:max-h-full">
                        
                        <h3 id="modal-title" className="text-2xl font-bold text-gray-800 mb-4 border-b pb-2">
                            Visual Proyek ({proyek.gambar.length} Foto)
                        </h3>

                        {proyek.gambar.length > 0 ? (
                            
                            // Masonry Layout menggunakan Tailwind CSS columns
                            <div className="columns-2 gap-4 space-y-4"> 
                                {proyek.gambar.map((img: ImageData, index: number) => (
                                    <div 
                                        key={index} 
                                        className="w-full bg-white rounded-lg overflow-hidden shadow-xl break-inside-avoid-column transform hover:scale-[1.02] transition duration-300 cursor-zoom-in"
                                        // Catatan: Anda mungkin ingin menambahkan fungsionalitas untuk membuka foto dalam lightbox di sini
                                    >
                                        <Image
                                            src={img.url}
                                            alt={`${proyek.judul} - Foto ${index + 1}`}
                                            
                                            // Properti wajib untuk Image Next.js
                                            width={img.width} 
                                            height={img.height} 
                                            
                                            // Memberi tahu Next.js ukuran gambar akan mengambil di layar
                                            // Di ponsel: 100vw, Di tablet/laptop kecil: 50vw, Di modal besar (lg:w-7/12): sekitar 33vw
                                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                            
                                            // Memastikan gambar mengisi container dan menjaga rasio aspek
                                            style={{ 
                                                width: '100%', 
                                                height: 'auto', 
                                                objectFit: 'cover' // Menggunakan cover lebih umum untuk galeri
                                            }} 
                                            quality={85} // Kualitas yang lebih baik
                                            priority={index === 0} // Memuat gambar pertama lebih cepat
                                        />
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="p-10 text-center text-gray-500 bg-white rounded-lg border-2 border-dashed border-gray-300">
                                <p className="italic font-medium">Tidak ada gambar visual yang tersedia untuk proyek ini.</p>
                            </div>
                        )}
                    </div>

                    {/* KOLOM KANAN: DETAIL TEKSTUAL */}
                    <div className="lg:w-5/12 p-6 lg:overflow-y-auto max-h-full">
                        
                        {/* Status Label */}
                        <div className={`text-center py-2 px-6 rounded-full font-extrabold text-sm my-7 uppercase tracking-wider ${statusClasses} shadow-md`}>
                            STATUS: {proyek.status}
                        </div>

                        {/* Judul & Meta */}
                        <h2 className="text-3xl font-extrabold text-gray-900 mb-4">
                            {proyek.judul}
                        </h2>
                        
                        <div className="text-md text-gray-700 space-y-2 mb-6 p-4 bg-gray-50 rounded-lg border">
                            <p><span className="font-bold text-gray-900">Klien:</span> {proyek.klien}</p>
                            <p><span className="font-bold text-gray-900">Lokasi & Tahun:</span> {proyek.lokasi}, {proyek.tahun}</p>
                        </div>
                        
                        {/* Kategori */}
                        <h3 className="text-lg font-bold text-gray-800 mb-2">Kategori</h3>
                        <div className="flex flex-wrap gap-2 mb-6">
                            {proyek.kategori.map((kat: string, index: number) => ( 
                                <span key={index} className="px-3 py-1 text-xs font-semibold rounded-full bg-blue-700 text-white shadow-sm hover:bg-blue-800 transition">
                                    {kat}
                                </span>
                            ))}
                        </div>

                        {/* Deskripsi */}
                        <h3 className="text-lg font-bold text-gray-800 mb-3 border-t pt-4">Ringkasan Proyek</h3>
                        <p className="text-gray-700 leading-relaxed whitespace-pre-wrap text-justify">
                            {proyek.deskripsi}
                        </p>

                    </div>
                
                </div>
            </section>
        </div>
        
    );
};

export default DetailModal;