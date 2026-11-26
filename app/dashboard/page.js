"use client";

import { useState } from "react";
import { PageFrame } from "../../components/SiteShell";

const stock = [
  [
    "Nasi Ayam Bakar Komplit",
    "7 porsi",
    "Rp18.000",
    "20:30 WIB",
    "Menunggu Ambil (4)",
    "warm",
    "Edit Listing",
  ],
  [
    "Paket Lauk Sayur Lodeh",
    "5 porsi",
    "Rp14.000",
    "21:00 WIB",
    "Aktif di Market",
    "green",
    "Edit Listing",
  ],
  [
    "Soto Betawi Porsi Malam",
    "0 porsi",
    "Rp20.000",
    "19:30 WIB",
    "Selesai Diambil",
    "gray",
    "Duplikat",
  ],
];
export default function DashboardPage() {
  const [stockRows, setStockRows] = useState(stock);
  const [showStockForm, setShowStockForm] = useState(false);
  const [editItem, setEditItem] = useState("");
  const [notice, setNotice] = useState("");
  function saveStock(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = data.get("name");
    const entry = [name, `${data.get("quantity")} porsi`, data.get("price"), `${data.get("deadline")} WIB`, "Aktif di Market", "green", "Edit Listing"];
    setStockRows((rows) => editItem ? rows.map((row) => row[0] === editItem ? entry : row) : [entry, ...rows]);
    setNotice(editItem ? `${name} berhasil diperbarui.` : `${name} ditambahkan ke stok surplus.`);
    setShowStockForm(false);
    setEditItem("");
  }
  return (
    <PageFrame active="dashboard">
      <div className="content-wrap dashboard-page">
        <header className="dashboard-heading">
          <div>
            <h1>Dashboard Mitra Usaha &amp; Admin</h1>
            <p>
              Gerai aktif: Dapur Nusantara Menteng • Ringkasan operasional
              harian.
            </p>
          </div>
          <button className="button button-primary" type="button" onClick={() => { setEditItem(""); setShowStockForm(true); }}>
            ＋ &nbsp; Tambah Stok Surplus
          </button>
        </header>
        {notice && <p className="form-feedback dashboard-feedback" role="status">{notice}</p>}
        <div className="metric-grid four dashboard-metrics">
          <article>
            <small>Porsi Terjual</small>
            <strong>342</strong>
            <span className="positive">+18% dari minggu lalu</span>
            <i>♧</i>
          </article>
          <article>
            <small>Donasi Tersalurkan</small>
            <strong>185</strong>
            <span>Ke 4 yayasan terverifikasi</span>
            <i className="orange-text">♧</i>
          </article>
          <article>
            <small>Pesanan Aktif</small>
            <strong>14</strong>
            <span className="orange-text">Menunggu pengambilan sore ini</span>
            <i className="orange-text">◷</i>
          </article>
          <article>
            <small>Estimasi Sisa Pangan Tertahan</small>
            <strong className="green-text">214 kg</strong>
            <span>Setara 535 kg CO₂e dicegah</span>
            <i>♧</i>
          </article>
        </div>
        <section className="dashboard-section">
          <h2>Manajemen Stok Surplus &amp; Pesanan</h2>
          <p>
            Kelola daftar menu surplus, harga diskon, batas waktu pengambilan,
            dan status pesanan.
          </p>
          <div className="panel table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Menu Surplus</th>
                  <th>Stok Tersisa</th>
                  <th>Harga Diskon</th>
                  <th>Batas Ambil</th>
                  <th>Status Pesanan</th>
                  <th>Aksi</th>
                </tr>
              </thead>
              <tbody>
                {stockRows.map((row) => (
                  <tr key={row[0]}>
                    <td>
                      <b>{row[0]}</b>
                    </td>
                    <td>{row[1]}</td>
                    <td className="green-text">
                      <b>{row[2]}</b>
                    </td>
                    <td>{row[3]}</td>
                    <td>
                      <span className={`tag ${row[5]}-tag`}>{row[4]}</span>
                    </td>
                    <td>
                      <button className="text-action" type="button" onClick={() => { setEditItem(row[0]); setShowStockForm(true); }}>{row[6]}</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
        <section className="dashboard-section">
          <h2>Antrean Verifikasi Admin (Mitra &amp; Donasi)</h2>
          <p>
            Tinjau pengajuan mitra kuliner baru, lembaga sosial, dan klaim
            donasi PORSI Share.
          </p>
          <div className="two-grid verify-grid">
            <article className="panel verify-card">
              <div>
                <h3>Yayasan Bina Pangan Depok</h3>
                <span className="tag warm-tag">Perlu Tinjauan</span>
              </div>
              <p>Pengajuan Mitra Sosial • Akta &amp; NPWP Terlampir</p>
              <button className="button button-primary" type="button" onClick={() => setNotice("Status Yayasan Bina Pangan Depok: verifikasi disetujui (simulasi).")}>
                Setujui Verifikasi
              </button>
              <button className="button button-light" type="button" onClick={() => setNotice("Dokumen Yayasan Bina Pangan Depok siap diperiksa (contoh tampilan).")}>Periksa Dokumen</button>
            </article>
            <article className="panel verify-card">
              <div>
                <h3>Donasi 45 Porsi • Dapur Nusantara</h3>
                <span className="tag coral-tag">Prioritas Waktu</span>
              </div>
              <p>PORSI Share • Batas layak konsumsi 22:00 WIB</p>
              <button className="button button-primary" type="button" onClick={() => setNotice("Donasi 45 porsi ditandai layak (simulasi).")}>
                Konfirmasi Layak
              </button>
              <a className="button button-light" href="/porsi-share">Hubungi Mitra</a>
            </article>
          </div>
        </section>
        {showStockForm && <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setShowStockForm(false); }}>
          <section className="stock-modal panel" role="dialog" aria-modal="true" aria-labelledby="stock-modal-title">
            <button className="modal-close" type="button" aria-label="Tutup" onClick={() => setShowStockForm(false)}>×</button>
            <h2 id="stock-modal-title">{editItem ? "Edit Stok Surplus" : "Tambah Stok Surplus"}</h2>
            <p>Isi informasi penawaran yang akan ditampilkan di PORSI Market.</p>
            <form onSubmit={saveStock} className="stock-form">
              <label>Nama menu<input name="name" required defaultValue={editItem || ""} placeholder="Contoh: Nasi ayam bakar" /></label>
              <label>Jumlah porsi<input name="quantity" type="number" min="1" required defaultValue="5" /></label>
              <label>Harga diskon<input name="price" required defaultValue="Rp18.000" /></label>
              <label>Batas ambil<input name="deadline" type="time" required defaultValue="20:30" /></label>
              <button className="button button-primary" type="submit">Simpan Penawaran</button>
            </form>
          </section>
        </div>}
      </div>
    </PageFrame>
  );
}
