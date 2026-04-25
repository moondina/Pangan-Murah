export default function PostDetail({ params }: { params: { id: string } }) {
  return (
    <div className="container mx-auto p-10">
      <div className="title-boxed mb-6">Detail {params.id}</div>
      <h1 className="text-4xl font-bold mb-4">Halaman Berhasil Terbuka!</h1>
      <p className="text-gray-600">
        Ini adalah konten spesifik untuk artikel dengan ID: {params.id}. 
        Di sini kamu bisa melakukan fetch data lagi berdasarkan ID tersebut.
      </p>
      <br />
      <a href="/" className="text-green-600 underline">← Kembali ke Home</a>
    </div>
  );
}