import Link from "next/link"
import ThemeSwitcher from "./ThemeSwitcher"

function Header() {
return (
<header className="header">
        <nav>
            <div className="logo"><Link href="/">PanganMurah</Link></div>
        <div className="nav-links">
            <Link href="/">Home</Link>
            <Link href="/about">About</Link>
            <Link href="/services">Services</Link>
            <Link href="/contact">Contact</Link>
            </div>
            <ThemeSwitcher/>
        </nav>
        </header>
    )
}

export default Header
