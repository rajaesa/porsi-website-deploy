"use client";

import { useState } from "react";
import { PageFrame } from "../../components/SiteShell";

export default function AkunPage() {
  const [role, setRole] = useState("Konsumen");
  const [message, setMessage] = useState("");
  const [saved, setSaved] = useState(false);
  return (
    <PageFrame active="account">
      <section className="account-layout">
        <article className="panel account-form">
          <h1>Masuk atau Daftar Akun PORSI</h1>
          <p className="subline">
            Pilih peran Anda di ekosistem penyelamatan pangan.
          </p>
          <hr />
          <div className="role-tabs">
            {["Konsumen", "Mitra Kuliner", "Mitra Sosial"].map((item) => <button key={item} type="button" aria-pressed={role === item} className={role === item ? "selected" : ""} onClick={() => { setRole(item); setMessage(""); }}>{item}</button>)}
          </div>
          <form onSubmit={(event) => { event.preventDefault(); setMessage(`Simulasi: sesi ${role} siap. Hubungkan autentikasi untuk masuk sungguhan.`); }}>
            <label>
              Email atau Nomor WhatsApp
              <input type="text" defaultValue="nadia.putri@email.id" />
            </label>
            <label>
              Kata Sandi
              <input type="password" defaultValue="password1234" />
            </label>
            <div className="form-inline">
              <label className="check-label">
                <input type="checkbox" defaultChecked /> Ingat sesi saya
              </label>
              <button className="forgot-link" type="button" onClick={() => setMessage("Tautan atur ulang kata sandi akan dikirim setelah email dihubungkan ke layanan akun.")}>Lupa kata sandi?</button>
            </div>
            <button className="button button-primary form-submit">
              Masuk sebagai {role}
            </button>
            {message && <p className="form-feedback" role="status">{message}</p>}
          </form>
        </article>
        <article className="panel profile-panel">
          <div className="profile-head">
            <span className="avatar">NP</span>
            <div>
              <h2>Nadia Putri</h2>
              <p>Anggota sejak Mei 2026 • Jakarta Selatan</p>
            </div>
            <span className="status-pill">Terverifikasi</span>
          </div>
          <hr />
          <div className="account-metrics">
            <div>
              <small>Porsi Diselamatkan</small>
              <strong>24 porsi</strong>
            </div>
            <div>
              <small>Total Penghematan</small>
              <strong>Rp540.000</strong>
            </div>
          </div>
          <h3>Pengaturan Profil &amp; Notifikasi</h3>
          <label>
            Area Preferensi Pengambilan
            <input
              type="text"
              defaultValue="Kemang, Senopati, Kebayoran Baru"
            />
          </label>
          <div className="notification">
            <span>
              <b>Pengingat Jam Surplus Sore</b>
              <small>
                Kirim notifikasi saat mitra favorit membuka stok baru
              </small>
            </span>
            <input
              type="checkbox"
              defaultChecked
              aria-label="Aktifkan pengingat"
            />
          </div>
          <button className="button button-outline" type="button" onClick={() => setSaved(true)}>
            {saved ? "Perubahan Tersimpan ✓" : "Simpan Perubahan Profil"}
          </button>
        </article>
      </section>
    </PageFrame>
  );
}
