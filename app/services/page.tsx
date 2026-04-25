import React from 'react';

export default function ServicesPage() {
  const services = [
    {
      title: "Distribusi Sembako",
      description: "Pengiriman bahan pokok langsung ke titik kelurahan atau balai warga.",
      icon: ""
    },
    {
      title: "Pasar Murah Digital",
      description: "Pemesanan paket pangan subsidi melalui aplikasi dengan harga terkontrol.",
      icon: ""
    },
    {
      title: "Kemitraan UMKM",
      description: "Membantu warung kelontong mendapatkan stok pangan dengan harga grosir.",
      icon: ""
    }
  ];

  return (
    <div className="container mx-auto py-12 px-4">
      <h1 className="text-3xl font-bold text-center mb-8">Layanan Kami</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {services.map((service, index) => (
          <div 
            key={index} 
            className="p-6 border rounded-xl shadow-sm hover:shadow-md transition-shadow bg-white text-center"
          >
            <div className="text-4xl mb-4">{service.icon}</div>
            <h2 className="title-boxed">{service.title}</h2>
            <p className="text-gray-600">{service.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}