'use client';
import { useState } from 'react';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulasi pengiriman pesan
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen py-12 px-4 flex items-center justify-center">
      <div className="max-w-4xl w-full bg-white rounded-3xl shadow-xl overflow-hidden flex flex-col md:flex-row border border-gray-100">
        
        {/* Sisi Kiri: Informasi Kontak */}
        <div className="bg-green-600 p-10 text-white md:w-1/3 flex flex-col justify-between">
          <div>
            <h2 className="text-2xl font-bold mb-6">Pangan Murah</h2>
            <p className="text-green-100 mb-8">
              Kami siap mendengarkan pendapat Anda mengenai situs pangan ini.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <span className="text-xl"></span>
                <p className="text-sm">Jl. Hemat Sehat lima sempurna No. 6, Jakarta</p>
              </div>
              <div className="flex items-start space-x-4">
                <span className="text-xl"></span>
                <p className="text-sm">panganmurah@terbaik.id</p>
              </div>
              <div className="flex items-start space-x-4">
                <span className="text-xl"></span>
                <p className="text-sm">+62 812-2456-0492</p>
              </div>
            </div>
          </div>
          
          <div className="mt-8 pt-8 border-t border-green-500 text-xs text-green-200 text-center">
            &copy; 2026 All Right Pangan Murah - Project Kelompok 2
          </div>
        </div>

        {/* Sisi Kanan: Form */}
        <div className="p-10 md:w-2/3">
          <div className="mb-8 text-center md:text-left">
            <h1 className="title-boxed text-xl">
              Hubungi Kami
            </h1>
          </div>

          {submitted ? (
            <div className="h-full flex flex-col items-center justify-center py-10 text-center animate-in fade-in zoom-in duration-300">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-4 text-4xl">
                ✅
              </div>
              <h3 className="text-2xl font-bold text-gray-800">Pesan Terkirim!</h3>
              <p className="text-gray-500 mt-2">Terima kasih atas antipasi Anda. Kami akan segera merespons melalui email.</p>
              <button 
                onClick={() => setSubmitted(false)}
                className="mt-6 text-green-600 font-semibold hover:underline"
              >
                Kirim pesan baru
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-sm font-bold text-gray-600 ml-1">Nama Lengkap</label>
                  <input type="text" required placeholder="namaku" className="input-field" />
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-bold text-gray-600 ml-1">Email</label>
                  <input type="email" required placeholder="nama@email.com" className="input-field" />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-sm font-bold text-gray-600 ml-1">Subjek</label>
                <select className="input-field bg-white">
                  <option>Kemitraan UMKM</option>
                  <option>Keluhan Distribusi</option>
                  <option>Saran & Aspirasi</option>
                  <option>Lainnya</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-sm font-bold text-gray-600 ml-1">Pesan</label>
                <textarea 
                  rows={4} 
                  required 
                  placeholder="Tuliskan pesan Anda di sini..." 
                  className="input-field resize-none"
                ></textarea>
              </div>

              <button 
                type="submit"
                className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3.5 rounded-xl transition-all shadow-lg active:scale-95"
              >
                Kirim Sekarang
              </button>
            </form>
          )}
        </div>

      </div>
    </div>
  );
}