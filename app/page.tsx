import Image from "next/image";
import Link from "next/link";
import {getLastPost} from "./lib/api";
import PostsList from "./components/PostsList";

export default async function Home() {
  const posts = await getLastPost();
  return (
    <>
    <div className="main-heading">
      <h1>Selamat Datang di Pangan Murah</h1>
      <p className="subtitle">Makanan Enak, Belanja Hemat, dan Selamatkan Lingkungan.</p>
    </div>
    <PostsList posts={posts}/>
    </>
  );
}
