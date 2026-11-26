"use client";

import { useMemo, useState } from "react";

const offers = [
  { name: "Paket Roti & Pastry Sore", shop: "Lumbung Roti • Kemang", kind: "Toko Roti", price: 22500, old: 50000, discount: "-55%", stock: 4, deadline: "21:00 WIB", window: "19:00–21:00 WIB", location: "Jakarta Selatan", image: "/images/pastry-assortment.png" },
  { name: "Nasi Ayam Bakar Komplit", shop: "Dapur Nusantara • Menteng", kind: "Restoran", price: 18000, old: 36000, discount: "-50%", stock: 7, deadline: "20:30 WIB", window: "18:30–20:30 WIB", location: "Jakarta Pusat", image: "/images/nasi-ayam.png" },
  { name: "Duo Croissant & Kopi", shop: "Kopi Teduh • Senopati", kind: "Kafe", price: 24000, old: 60000, discount: "-60%", stock: 2, deadline: "21:00 WIB", window: "19:30–21:00 WIB", location: "Jakarta Selatan", image: "/images/croissant-kopi.png" },
  { name: "Bento Rendang & Sayur", shop: "Katering Harmoni • Kuningan", kind: "Katering", price: 25000, old: 50000, discount: "-50%", stock: 9, deadline: "20:00 WIB", window: "18:00–20:00 WIB", location: "Jakarta Selatan", image: "/images/bento-rendang.png" },
  { name: "Kotak Jajanan Pasar", shop: "Kue Ibu Sari • Tebet", kind: "UMKM", price: 15000, old: 30000, discount: "-50%", stock: 5, deadline: "19:30 WIB", window: "17:30–19:30 WIB", location: "Jakarta Selatan", image: "/images/kotak-jajanan.png" },
  { name: "Chicken Grain Bowl", shop: "Hijau Segar • SCBD", kind: "Restoran", price: 27000, old: 60000, discount: "-55%", stock: 3, deadline: "21:00 WIB", window: "19:00–21:00 WIB", location: "Jakarta Selatan", image: "/images/chicken-grain-bowl.png" },
];
const categories = ["Semua", "Restoran", "Kafe", "Toko Roti", "Katering", "UMKM"];
const money = (amount) => `Rp${amount.toLocaleString("id-ID")}`;

export default function MarketClient() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Semua");
  const [time, setTime] = useState("Semua Waktu Ambil");
  const [location, setLocation] = useState("Semua Lokasi (Jakarta)");
  const [selected, setSelected] = useState(offers[0]);
  const [quantity, setQuantity] = useState(1);
  const [code, setCode] = useState("PRS-8429");

  const filtered = useMemo(() => offers.filter((offer) => {
    const query = search.toLowerCase();
    return (!query || `${offer.name} ${offer.shop} ${offer.location}`.toLowerCase().includes(query))
      && (category === "Semua" || offer.kind === category)
      && (location === "Semua Lokasi (Jakarta)" || offer.location === location)
      && (time === "Semua Waktu Ambil" || (time === "Sebelum 20:00" ? Number(offer.deadline.slice(0, 2)) < 20 : Number(offer.deadline.slice(0, 2)) >= 20));
  }), [search, category, time, location]);

  function choose(offer) {
    setSelected(offer);
    setQuantity(1);
    setCode("");
  }

  function reserve() {
    if (!selected || selected.stock < quantity) return;
    setCode(`PRS-${Math.floor(1000 + Math.random() * 9000)}`);
  }

  return <div className="market-page content-wrap">
    <header className="market-page-heading"><div><h1>PORSI Market</h1><p>Selamatkan makanan surplus berkualitas dengan potongan harga hingga 60%.</p></div><span className="offer-count">{filtered.length} penawaran aktif hari ini</span></header>
    <section className="market-filters panel">
      <label className="market-search"><span>⌕</span><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Cari menu, nama restoran, atau area..." aria-label="Cari penawaran"/></label>
      <select value={time} onChange={(event) => setTime(event.target.value)} aria-label="Filter waktu"><option>Semua Waktu Ambil</option><option>Sebelum 20:00</option><option>20:00 ke atas</option></select>
      <select value={location} onChange={(event) => setLocation(event.target.value)} aria-label="Filter lokasi"><option>Semua Lokasi (Jakarta)</option><option>Jakarta Selatan</option><option>Jakarta Pusat</option></select>
      <div className="category-list">{categories.map((item) => <button key={item} onClick={() => setCategory(item)} className={category === item ? "chosen" : ""}>{item}</button>)}</div>
    </section>

    <div className="market-layout">
      <section className="offer-grid" aria-label="Daftar penawaran makanan">
        {filtered.length ? filtered.map((offer) => <article key={offer.name} className={`offer-card ${selected?.name === offer.name ? "is-selected" : ""}`}>
          <div className="offer-image" style={{ backgroundImage: `url(${offer.image})` }} role="img" aria-label={offer.name}/>
          <div className="offer-info"><div className="offer-title"><h2>{offer.name}</h2><span className="discount">{offer.discount}</span></div><p className="offer-shop">{offer.shop} ({offer.kind})</p><p className="offer-price"><b>{money(offer.price)}</b><del>{money(offer.old)}</del></p><div className="offer-stock"><span>{offer.stock} porsi tersisa</span><b>Batas {offer.deadline}</b></div><button className={`button ${selected?.name === offer.name ? "button-primary" : "button-outline"} offer-select`} onClick={() => choose(offer)}>{selected?.name === offer.name ? "Dipilih untuk Reservasi" : "Pilih Porsi"}</button></div>
        </article>) : <div className="no-offers panel"><h2>Penawaran tidak ditemukan</h2><p>Coba ubah kata pencarian atau filter yang dipilih.</p></div>}
      </section>

      <aside className="reservation-panel panel"><div className="reservation-heading"><div><h2>Panel Reservasi</h2><p>Detail &amp; kode pengambilan</p></div><span className="status-pill">Siap Dipesan</span></div>
        {selected ? <><div className="reservation-product"><h3>{selected.name}</h3><p>{selected.shop}</p><div className="offer-price"><b>{money(selected.price)}</b><del>{money(selected.old)}</del></div></div>
          <div className="pickup-rules"><b>ⓘ &nbsp; Aturan Jendela Pengambilan</b><p>• Wajib diambil pada pukul <strong>{selected.window}</strong></p><p>• Tunjukkan kode pengambilan di kasir mitra</p><p>• Bawa tas belanja sendiri bila memungkinkan</p></div>
          <div className="quantity-row"><b>Jumlah Porsi</b><div><button onClick={() => setQuantity(Math.max(1, quantity - 1))} aria-label="Kurangi porsi">−</button><span>{quantity}</span><button onClick={() => setQuantity(Math.min(selected.stock, quantity + 1))} aria-label="Tambah porsi">＋</button></div></div>
          <button className="button button-primary confirm-reservation" onClick={reserve}>▦ &nbsp; Konfirmasi Reservasi Porsi</button>
          <div className={`active-code ${code ? "" : "code-pending"}`}><div><small>{code ? "Kode Pengambilan Aktif" : "Kode muncul setelah reservasi dikonfirmasi"}</small><b>{code || "Menunggu konfirmasi"}</b></div><span>◉</span>{code && <p>Berlaku hari ini hingga batas waktu pengambilan.</p>}</div>
        </> : <p>Pilih salah satu penawaran untuk melihat detail reservasi.</p>}
      </aside>
    </div>
  </div>;
}
