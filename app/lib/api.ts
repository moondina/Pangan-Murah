import { Post } from "../types/post";
export async function getLastPost ():Promise<Post[]> {
    const res = await fetch ('https://jsonplaceholder.typicode.com/posts?_limit=3');
    const posts: Post[] = await res.json();

    const customTitles = [
        "Toko dan Resto Daerah Jakarta ",
        "Promo Pastry Resto Minggu Ini",
        "Tips Mendapatkan Kupon Diskon Untuk Mahasiswa"
    ];

    return posts.map((post, index) => ({
        ...post,
        title: customTitles[index] || post.title,
        body: "Deskripsi lengkap mengenai program layanan pangan murah untuk masyarakat..."
    }));
}
