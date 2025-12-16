// // pages/portofolio/[id].js

// import Image from 'next/image';
// import dataPortofolio from '../../data/portofolio.json'; // Import data JSON
// import { useRouter } from 'next/router'; // Digunakan untuk fallback loading state

// // =================================================================
// // 1. GET STATIC PROPS & PATHS (Next.js Data Fetching)
// // =================================================================

// // Fungsi ini memberi tahu Next.js path mana yang harus di-render saat build time
// export async function getStaticPaths() {
//   const paths = dataPortofolio.map((proyek) => ({
//     params: { id: proyek.id }, // ID harus berupa string
//   }));

//   return {
//     paths,
//     fallback: false, // Jika path tidak ada, tampilkan 404
//   };
// }

// // Fungsi ini mengambil data spesifik untuk setiap path
// export async function getStaticProps({ params }) {
//   const proyek = dataPortofolio.find((p) => p.id === params.id);

//   if (!proyek) {
//     return {
//       notFound: true,
//     };
//   }

//   return {
//     props: {
//       proyek,
//     },
//   };
// }

// // =================================================================
// // 2. KOMPONEN HALAMAN DETAIL
// // =================================================================

// const ProyekDetailPage = ({ proyek }) => {
//   const router = useRouter();

//   // Handle jika menggunakan fallback: true (opsional, tapi disarankan)
//   if (router.isFallback) {
//     return (
//       <div className="text-center p-20 text-xl font-semibold">
//         Memuat data proyek...
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gray-50">
//       <header className="bg-white shadow-md py-10">
//         <div className="container mx-auto px-4 sm:px-6 lg:px-8">
//           <h1 className="text-4xl font-extrabold text-blue-700 mb-1">
//             {proyek.judul}
//           </h1>
//           <p className="text-xl text-gray-500">
//             Klien: **{proyek.klien}** | Lokasi: **{proyek.lokasi}**
//           </p>
//           <div className="flex flex-wrap gap-2 mt-3">
//             {proyek.kategori.map((kat, index) => (
//               <span key={index} className="px-3 py-1 text-sm font-semibold rounded-full bg-blue-100 text-blue-800">
//                 {kat}
//               </span>
//             ))}
//             <span className={`px-3 py-1 text-sm font-semibold rounded-full ${proyek.status === 'Finished' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
//               {proyek.status}
//             </span>
//           </div>
//         </div>
//       </header>

//       <main className="container mx-auto py-12 px-4 sm:px-6 lg:px-8">
        
//         {/* DESKRIPSI PROYEK */}
//         <div className="bg-white p-6 rounded-xl shadow-lg mb-10">
//           <h2 className="text-2xl font-bold text-gray-800 mb-3">Tentang Proyek</h2>
//           <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
//             {proyek.deskripsi}
//           </p>
//           <div className="mt-4 text-sm text-gray-600">
//             **Tahun Selesai:** {proyek.tahun}
//           </div>
//         </div>

//         {/* GALERI FOTO PROYEK (Menampilkan Semua Gambar) */}
//         <h2 className="text-3xl font-bold text-gray-800 mb-6 border-b pb-2">
//           Galeri Foto
//         </h2>
        
//         {proyek.gambar.length > 0 ? (
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            
//             {/* Melakukan mapping untuk semua gambar dalam array 'gambar' */}
//             {proyek.gambar.map((urlGambar, index) => (
//               <div 
//                 key={index} 
//                 className="relative w-full h-80 bg-gray-200 rounded-lg overflow-hidden shadow-lg"
//               >
//                 <Image
//                   src={urlGambar}
//                   alt={`${proyek.judul} - Foto ${index + 1}`}
//                   layout="fill"
//                   objectFit="cover"
//                   placeholder="blur" // Tambahkan efek blur jika menggunakan blurDataURL
//                   className="transition duration-500 ease-in-out hover:scale-105"
//                 />
//               </div>
//             ))}
//           </div>
//         ) : (
//           <div className="text-center p-8 bg-white rounded-lg shadow-md text-gray-500">
//             Saat ini belum ada gambar yang tersedia untuk proyek ini.
//           </div>
//         )}

//         <div className="mt-10 text-center">
//           <button 
//             onClick={() => router.push('/portofolio')}
//             className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg font-semibold hover:bg-gray-300 transition"
//           >
//             &larr; Kembali ke Daftar Portofolio
//           </button>
//         </div>
        
//       </main>
//     </div>
//   );
// };

// export default ProyekDetailPage;