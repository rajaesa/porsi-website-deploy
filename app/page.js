"use client";

import { useState } from "react";

const meals = [
  {
    name: "Paket Roti & Pastry Sore",
    shop: "Lumbung Roti • Kemang",
    price: "Rp22.500",
    old: "Rp50.000",
    discount: "-55%",
    stock: "4 porsi tersisa",
    time: "19:00–21:00 WIB",
    image: "/images/pastry-assortment.png",
  },
  {
    name: "Nasi Ayam Bakar Komplit",
    shop: "Dapur Nusantara • Menteng",
    price: "Rp18.000",
    old: "Rp36.000",
    discount: "-50%",
    stock: "7 porsi tersisa",
    time: "18:30–20:30 WIB",
    image: "/images/nasi-ayam.png",
  },
  {
    name: "Duo Croissant & Kopi",
    shop: "Kopi Teduh • Senopati",
    price: "Rp24.000",
    old: "Rp60.000",
    discount: "-60%",
    stock: "2 porsi tersisa",
    time: "19:30–21:00 WIB",
    image: "/images/croissant-kopi.png",
  },
];

const marketSteps = [
  "Mitra kuliner mengunggah stok surplus harian beserta harga diskon dan batas waktu ambil.",
  "Konsumen menelusuri penawaran terdekat berdasarkan kategori dan jendela waktu.",
  "Konsumen melakukan reservasi porsi dan menerima kode pengambilan unik.",
  "Konsumen mengambil pesanan di lokasi gerai sebelum batas waktu berakhir.",
  "Transaksi selesai dan metrik pengurangan limbah pangan tercatat otomatis.",
];

const shareSteps = [
  "Mitra kuliner mengisi formulir donasi (jenis makanan, estimasi porsi, batas layak konsumsi).",
  "Sistem mencocokkan donasi dengan yayasan atau komunitas sosial terverifikasi terdekat.",
  "Mitra sosial mengonfirmasi penerimaan dan jadwal penjemputan pangan.",
  "Pangan disalurkan kepada penerima manfaat dengan status pelacakan real-time.",
  "Laporan distribusi dan log penerima manfaat tercatat untuk transparansi dampak.",
];

function Brand() {
  return (
    <a className="brand" href="#beranda">
      <span className="brand-mark">♧</span>
      <span>
        <b>PORSI</b>
        <small>Makanan Layak, Kesempatan Kedua.</small>
      </span>
    </a>
  );
}

function SectionTitle({ title, text }) {
  return (
    <div className="section-title">
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}

function Steps({ title, items, warm }) {
  return (
    <article className={`steps-card ${warm ? "warm" : ""}`}>
      <h3>{title}</h3>
      <ol>
        {items.map((item, index) => (
          <li key={item}>
            <span>{index + 1}</span>
            <p>{item}</p>
          </li>
        ))}
      </ol>
    </article>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <main id="beranda">
      <header className="site-header">
        <div className="nav-wrap">
          <Brand />

          <nav className={menuOpen ? "mobile-open" : ""} aria-label="Navigasi utama">
            <a className="active" href="#beranda" onClick={() => setMenuOpen(false)}>
              Beranda
            </a>
            <a href="/market" onClick={() => setMenuOpen(false)}>PORSI Market</a>
            <a href="/porsi-share" onClick={() => setMenuOpen(false)}>PORSI Share</a>
            <a href="/cara-kerja" onClick={() => setMenuOpen(false)}>Cara Kerja &amp; Dampak</a>
            <a href="/dashboard" onClick={() => setMenuOpen(false)}>Dashboard</a>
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

      <section className="hero">
        <div className="hero-inner">
          <div className="hero-copy">
            <span className="eyebrow">
              ◎ &nbsp;Platform B2B2C Penyelamatan Pangan Indonesia
            </span>

            <h1>
              Ubah Sisa Pangan Layak Menjadi Hidangan Terjangkau &amp; Bantuan
              Sosial.
            </h1>

            <p>
              Setiap hari, ribuan porsi makanan layak konsumsi dari restoran,
              kafe, dan toko roti terbuang. PORSI menjembatani pelaku usaha
              kuliner dengan konsumen hemat dan mitra sosial terverifikasi.
            </p>

            <div className="hero-actions">
              <a className="button button-primary" href="/market">
                ▣ &nbsp; Jelajahi PORSI Market
              </a>
              <a className="button button-orange" href="/porsi-share">
                ♡ &nbsp; Salurkan via PORSI Share
              </a>
            </div>

            <div className="hero-stats">
              <div>
                <strong>48.320+</strong>
                <span>Porsi Terselamatkan</span>
              </div>
              <div>
                <strong>142</strong>
                <span>Mitra Kuliner Aktif</span>
              </div>
              <div>
                <strong>38</strong>
                <span>Lembaga Sosial</span>
              </div>
            </div>
          </div>

          <article className="hero-feature">
            <div
              className="hero-photo"
              role="img"
              aria-label="Relawan menyiapkan kotak makanan untuk dibagikan"
            />
            <div className="feature-caption">
              <span className="clock-icon">◷</span>
              <span>
                <b>Jendela Pengambilan Sore–Malam</b>
                <small>17:00 – 21:30 WIB • Hemat hingga 60%</small>
              </span>
              <span className="pill">Layak Konsumsi</span>
            </div>
          </article>
        </div>
      </section>

      <section className="section pillars" id="share">
        <SectionTitle
          title="Dua Pilar Utama Penyelamatan Pangan"
          text="Satu ekosistem terpadu untuk optimalisasi nilai ekonomi sekaligus distribusi sosial yang akuntabel."
        />

        <div className="two-grid">
          <article className="pillar-card" id="market">
            <div className="card-top">
              <span className="icon-box peach">▢</span>
              <span className="pill peach-pill">B2B2C Marketplace</span>
            </div>
            <h3>PORSI Market</h3>
            <p>
              Konsumen dapat membeli makanan surplus berkualitas dari restoran,
              kafe, toko roti, dan katering dengan potongan harga 40%–60% dan
              mengambilnya langsung sesuai jadwal.
            </p>
            <ul>
              <li>Harga transparan &amp; kode pengambilan instan</li>
              <li>Batas waktu ambil jelas untuk jaminan kesegaran</li>
            </ul>
            <a className="text-link" href="/market">
              Lihat Penawaran Hari Ini&nbsp; →
            </a>
          </article>

          <article className="pillar-card share-card">
            <div className="card-top">
              <span className="icon-box mint">♧</span>
              <span className="pill">Distribusi Terverifikasi</span>
            </div>
            <h3>PORSI Share</h3>
            <p>
              Mitra kuliner mendonasikan surplus pangan layak konsumsi kepada
              komunitas sosial, yayasan, dan lembaga bantuan pangan
              terverifikasi dengan pelacakan distribusi end-to-end.
            </p>
            <ul>
              <li>Pencocokan otomatis dengan mitra sosial terdekat</li>
              <li>Log penerima manfaat &amp; pelaporan dampak CSR</li>
            </ul>
            <a className="text-link" href="/cara-kerja">
              Ajukan Donasi Pangan&nbsp; →
            </a>
          </article>
        </div>
      </section>

      <section className="section market-section" id="produk">
        <div className="market-heading">
          <SectionTitle
            title="Porsi Surplus Pilihan Hari Ini"
            text="Siap diambil sore hingga malam ini di area Jakarta & Bandung."
          />
          <a className="text-link desktop-link" href="/market">
            Lihat Semua di PORSI Market&nbsp; →
          </a>
        </div>

        <div className="product-grid">
          {meals.map((meal) => (
            <article className="product-card" key={meal.name}>
              <div
                className="food-photo"
                style={{
                  backgroundImage: `url(${meal.image})`,
                }}
                role="img"
                aria-label={meal.name}
              />
              <div className="product-info">
                <div className="product-title">
                  <h3>{meal.name}</h3>
                  <span className="discount">{meal.discount}</span>
                </div>
                <p className="muted">{meal.shop}</p>
                <p className="price">
                  <b>{meal.price}</b> <del>{meal.old}</del>
                </p>
                <p className="muted stock">
                  {meal.stock} • Ambil {meal.time}
                </p>
                <a className="button button-primary reserve" href="/akun">
                  Reservasi Porsi
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section process" id="alur">
        <SectionTitle
          title="Alur Kerja 5 Langkah"
          text="Proses ringkas dari dapur mitra hingga meja konsumen maupun komunitas sosial."
        />
        <div className="two-grid">
          <Steps title="Alur PORSI Market" items={marketSteps} />
          <Steps title="Alur PORSI Share" items={shareSteps} warm />
        </div>
      </section>

      <section className="section ecosystem" id="dashboard">
        <SectionTitle title="Siapa yang Terlibat di Ekosistem PORSI" />

        <div className="people-grid">
          <article>
            <span className="people-icon">♜</span>
            <h3>Pelaku Usaha Kuliner</h3>
            <p>
              Restoran, kafe, toko roti, katering, dan UMKM yang ingin menekan
              kerugian bahan baku sekaligus membangun reputasi berkelanjutan.
            </p>
          </article>
          <article>
            <span className="people-icon orange-text">♙</span>
            <h3>Konsumen</h3>
            <p>
              Masyarakat umum, mahasiswa, dan pekerja urban yang mencari makanan
              berkualitas dengan harga lebih hemat hingga 60%.
            </p>
          </article>
          <article>
            <span className="people-icon">♟</span>
            <h3>Mitra Sosial</h3>
            <p>
              Komunitas sosial, yayasan, dan lembaga bantuan pangan
              terverifikasi yang menyalurkan makanan layak ke kelompok rentan.
            </p>
          </article>
        </div>

        <div className="impact-bar">
          <div>
            <span>Dampak Ekonomi</span>
            <strong>Rp1,2 M+</strong>
            <p>
              Nilai pangan diselamatkan dan pendapatan tambahan bagi UMKM
              kuliner.
            </p>
          </div>
          <div>
            <span>Dampak Sosial</span>
            <strong>18.450+</strong>
            <p>
              Porsi donasi tersalurkan ke panti asuhan dan komunitas
              prasejahtera.
            </p>
          </div>
          <div>
            <span>Dampak Lingkungan</span>
            <strong>14,5 Ton</strong>
            <p>
              Sisa pangan tertahan agar tidak berakhir menjadi emisi metana TPA.
            </p>
          </div>
        </div>
      </section>

      <footer className="footer" id="masuk">
        <div className="footer-brand">
          <Brand />
          <p>
            Platform Optimalisasi Residu dan Sisa Pangan Indonesia — Makanan
            Layak, Kesempatan Kedua.
          </p>
        </div>
        <div>
          <b>Platform</b>
          <a href="/market">PORSI Market</a>
          <a href="/porsi-share">PORSI Share</a>
          <a href="/cara-kerja">Cara Kerja &amp; Dampak</a>
        </div>
        <div>
          <b>Mitra &amp; Akun</b>
          <a href="/dashboard">Dashboard Mitra &amp; Admin</a>
          <a href="/akun">Masuk / Daftar</a>
        </div>
      </footer>
    </main>
  );
}
