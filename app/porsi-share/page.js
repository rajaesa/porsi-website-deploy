"use client";

import { useState } from "react";
import { PageFrame } from "../../components/SiteShell";

const donations = [
  [
    "SHR-204",
    "Nasi Box Ayam Rendang • Dapur Nusantara",
    "45 porsi",
    "Yayasan Pangan Harapan",
    "Diajukan",
    "warm",
  ],
  [
    "SHR-203",
    "Roti Tawar & Croissant • Lumbung Roti",
    "32 porsi",
    "Komunitas Berbagi Jakarta",
    "Terverifikasi Mitra Sosial",
    "green",
  ],
  [
    "SHR-202",
    "Paket Lauk Katering • Katering Harmoni",
    "60 porsi",
    "Panti Asuhan Kasih Ibu",
    "Sedang Didistribusikan",
    "coral",
  ],
  [
    "SHR-201",
    "Kue Basah & Snack • Kue Ibu Sari",
    "50 porsi",
    "Rumah Singgah Senja (50 penerima)",
    "Tercatat",
    "green",
  ],
];
export default function SharePage() {
  const [selectedPartner, setSelectedPartner] = useState("Yayasan Pangan Harapan");
  const [notice, setNotice] = useState("");
  const [sent, setSent] = useState(false);
  return (
    <PageFrame active="share">
      <div className="content-wrap share-page">
        <section className="share-hero panel">
          <div>
            <h1>
              PORSI Share: Penyaluran Surplus ke Mitra Sosial Terverifikasi
            </h1>
            <p>
              Salurkan makanan surplus layak konsumsi dari usaha kuliner Anda
              kepada yayasan, komunitas sosial, dan lembaga bantuan pangan
              dengan pelacakan distribusi yang transparan.
            </p>
          </div>
          <div
            className="share-banner-photo"
            role="img"
            aria-label="Mitra menyiapkan roti dan paket makanan untuk disalurkan"
          />
        </section>
        <div className="share-columns">
          <section className="panel donation-form">
            <h2>Formulir Pengajuan Donasi Pangan</h2>
            <p>
              Lengkapi detail pangan agar sistem dapat mencocokkan mitra sosial
              terdekat.
            </p>
            <hr />
            <form onSubmit={(event) => { event.preventDefault(); setSent(true); setNotice(`Pengajuan demo disiapkan untuk ${selectedPartner}.`); }} className="donation-fields">
              <label>
                Jenis Makanan
                <input defaultValue="Nasi Box Ayam Rendang & Sayur" />
              </label>
              <label>
                Estimasi Porsi
                <input type="number" defaultValue="45" />
              </label>
              <label>
                Batas Waktu Layak Konsumsi
                <input defaultValue="Hari ini, 22:00 WIB" />
              </label>
              <label>
                Lokasi Pengambilan
                <input defaultValue="Dapur Nusantara, Jl. Wahid Hasyim No. 48" />
              </label>
              <label className="field-wide">
                Catatan Penyimpanan &amp; Kemasan
                <textarea defaultValue="Dikemas rapi dalam kotak kraft food-grade, halal, siap santap tanpa perlu dipanaskan ulang." />
              </label>
              <div className="field-wide submit-row">
                <button className="button button-primary" type="submit">
                  {sent ? "Pengajuan Donasi Disiapkan ✓" : "▷  Ajukan Donasi & Cari Mitra"}
                </button>
                {notice && <p className="form-feedback" role="status">{notice}</p>}
              </div>
            </form>
          </section>
          <section className="panel match-panel">
            <h2>Pencocokan Mitra Sosial</h2>
            <p>Lembaga terverifikasi dalam radius 5 km dari lokasi Anda.</p>
            <hr />
            <article className={`match-card ${selectedPartner === "Yayasan Pangan Harapan" ? "chosen" : ""}`}>
              <div className="match-title">
                <b>Yayasan Pangan Harapan</b>
                <span className="status-pill">Terverifikasi</span>
              </div>
              <small>Lembaga Bantuan Pangan • 2,1 km</small>
              <p>Kapasitas: 50 porsi • Jemput 20:00 WIB</p>
              <button className="button button-primary" type="button" onClick={() => { setSelectedPartner("Yayasan Pangan Harapan"); setNotice("Yayasan Pangan Harapan dipilih sebagai mitra penyalur."); }}>
                {selectedPartner === "Yayasan Pangan Harapan" ? "Pilih Yayasan Ini ✓" : "Pilih Yayasan Ini"}
              </button>
            </article>
            <article className={`match-card ${selectedPartner === "Komunitas Berbagi Jakarta" ? "chosen" : ""}`}>
              <div className="match-title">
                <b>Komunitas Berbagi Jakarta</b>
                <span className="status-pill">Terverifikasi</span>
              </div>
              <small>Komunitas Sosial • 3,4 km</small>
              <p>Kapasitas: 30 porsi • Jemput 20:30 WIB</p>
              <button className="button button-outline" type="button" onClick={() => { setSelectedPartner("Komunitas Berbagi Jakarta"); setNotice("Komunitas Berbagi Jakarta dipilih sebagai mitra penyalur."); }}>
                {selectedPartner === "Komunitas Berbagi Jakarta" ? "Dipilih ✓" : "Pilih Komunitas Ini"}
              </button>
            </article>
          </section>
        </div>
        <section className="donation-log" id="log-donasi">
          <h2>Log Pelacakan Distribusi &amp; Penerima Manfaat</h2>
          <p>
            Pantau status penyaluran donasi dari pengajuan hingga tercatat
            diterima.
          </p>
          <div className="panel table-scroll">
            <table>
              <thead>
                <tr>
                  <th>ID Donasi</th>
                  <th>Jenis Makanan &amp; Mitra Kuliner</th>
                  <th>Porsi</th>
                  <th>Mitra Sosial Penerima</th>
                  <th>Status Distribusi</th>
                </tr>
              </thead>
              <tbody>
                {donations.map((row) => (
                  <tr key={row[0]}>
                    <td>
                      <b className="mono">{row[0]}</b>
                    </td>
                    <td>{row[1]}</td>
                    <td>{row[2]}</td>
                    <td>{row[3]}</td>
                    <td>
                      <span className={`tag ${row[5]}-tag`}>{row[4]}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </PageFrame>
  );
}
