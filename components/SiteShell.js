"use client";

import { useState } from "react";

export function SiteHeader({ active }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const links = [
    ["Beranda", "/", "home"],
    ["PORSI Market", "/market", "market"],
    ["PORSI Share", "/porsi-share", "share"],
    ["Cara Kerja & Dampak", "/cara-kerja", "impact"],
    ["Dashboard", "/dashboard", "dashboard"],
  ];
  return (
    <header className="site-header">
      <div className="nav-wrap">
        <a className="brand" href="/">
          <span className="brand-mark">♧</span>
          <span>
            <b>PORSI</b>
            <small>Makanan Layak, Kesempatan Kedua.</small>
          </span>
        </a>
        <nav className={menuOpen ? "mobile-open" : ""} aria-label="Navigasi utama">
          {links.map(([label, href, id]) => (
            <a key={id} className={active === id ? "active" : ""} href={href} onClick={() => setMenuOpen(false)}>
              {label}
            </a>
          ))}
        </nav>
        <div className="nav-actions">
          <a className="button button-light" href="/akun">
            Masuk / Daftar
          </a>
          <a className="button button-primary" href="/porsi-share">
            Ajukan Donasi / Mitra
          </a>
        </div>
        <button className="menu-toggle" type="button" aria-label={menuOpen ? "Tutup navigasi" : "Buka navigasi"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? "×" : "☰"}</button>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="footer">
      <div className="footer-brand">
        <a className="brand" href="/">
          <span className="brand-mark">♧</span>
          <span>
            <b>PORSI</b>
            <small>Makanan Layak, Kesempatan Kedua.</small>
          </span>
        </a>
        <p>
          Platform Optimalisasi Residu dan Sisa Pangan Indonesia — Makanan
          Layak, Kesempatan Kedua.
        </p>
      </div>
      <div>
        <b>Platform</b>
        <a href="/market">PORSI Market</a>
        <a href="/porsi-share">PORSI Share</a>
        <a href="/cara-kerja">Cara Kerja & Dampak</a>
      </div>
      <div>
        <b>Mitra & Akun</b>
        <a href="/dashboard">Dashboard Mitra & Admin</a>
        <a href="/akun">Masuk / Daftar</a>
      </div>
    </footer>
  );
}

export function PageFrame({ active, children }) {
  return (
    <>
      <SiteHeader active={active} />
      <main className="page-main">{children}</main>
      <SiteFooter />
    </>
  );
}
