"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MdSoupKitchen } from "react-icons/md";

const menu = [
  { href: "/", label: "Beranda" },
  { href: "/market", label: "PORSI Market" },
  { href: "/share", label: "PORSI Share" },
  { href: "/cara-kerja", label: "Cara Kerja & Dampak" },
  { href: "/dashboard", label: "Dashboard" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="navbar">
      <Link href="/" className="brand">
        <span className="brand-icon"><MdSoupKitchen /></span>
        <span>
          <strong>PORSI</strong>
          <small>Makanan Layak, Kesempatan Kedua.</small>
        </span>
      </Link>

      <nav className="menu">
        {menu.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={pathname === item.href ? "active" : ""}
          >
            {item.label}
          </Link>
        ))}
      </nav>

      <div className="actions">
        <Link href="/masuk" className="btn btn-outline">Masuk / Daftar</Link>
        <Link href="/donasi" className="btn btn-green">Ajukan Donasi / Mitra</Link>
      </div>
    </header>
  );
}
