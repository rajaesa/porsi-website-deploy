import { PageFrame } from "../../components/SiteShell";

const market = [
  "Mitra unggah stok surplus dengan harga diskon 40%–60% & jendela ambil.",
  "Konsumen cari & filter berdasarkan kategori usaha, lokasi, serta waktu.",
  "Konsumen reservasi porsi & mendapatkan kode pengambilan unik.",
  "Pengambilan langsung di kasir gerai sesuai batas waktu WIB.",
  "Pembayaran terselesaikan & omzet tambahan masuk ke mitra kuliner.",
];
const share = [
  "Mitra ajukan formulir donasi (jenis makanan, porsi, batas layak konsumsi).",
  "Sistem cocokkan donasi dengan lembaga sosial terverifikasi terdekat.",
  "Mitra sosial mengonfirmasi penerimaan & jadwal penjemputan pangan.",
  "Distribusi lapangan ke penerima manfaat dengan pembaruan status real-time.",
  "Log penerima manfaat & sertifikat dampak CSR tercatat otomatis.",
];
const rows = [
  ["Langkah 1", market[0], share[0]],
  ["Langkah 2", market[1], share[1]],
  ["Langkah 3", market[2], share[2]],
  ["Langkah 4", market[3], share[3]],
  ["Langkah 5", market[4], share[4]],
];
export default function CaraKerjaPage() {
  return (
    <PageFrame active="impact">
      <div className="content-wrap impact-page">
        <header className="page-heading">
          <h1>Cara Kerja, Model Bisnis &amp; Dampak Terukur</h1>
          <p>
            PORSI dirancang sebagai infrastruktur B2B2C yang menyelaraskan
            insentif bisnis kuliner, akses pangan terjangkau, dan akuntabilitas
            distribusi sosial.
          </p>
        </header>
        <div className="metric-grid four">
          <article>
            <small>Porsi Terselamatkan</small>
            <strong>48.320</strong>
            <span>Market + Share kumulatif</span>
          </article>
          <article>
            <small>Mitra Bergabung</small>
            <strong>180</strong>
            <span>142 kuliner &amp; 38 sosial</span>
          </article>
          <article>
            <small>Penerima Manfaat</small>
            <strong>12.640</strong>
            <span>Individu terbantu via Share</span>
          </article>
          <article>
            <small>Transaksi Berhasil</small>
            <strong>29.870</strong>
            <span>Tingkat ambil 96,4%</span>
          </article>
        </div>
        <section className="comparison panel">
          <div className="comparison-title">
            <h2>Perbandingan Alur Kerja (Langkah 1–5)</h2>
            <p>
              Perbedaan mekanisme antara jalur komersial PORSI Market dan jalur
              donasi PORSI Share.
            </p>
          </div>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Tahap</th>
                  <th>PORSI Market (Komersial Diskon)</th>
                  <th>PORSI Share (Donasi Sosial)</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row[0]}>
                    {row.map((cell, i) => (
                      <td key={i}>{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
        <div className="two-grid detail-grid">
          <article className="panel soft-panel">
            <h2>Diferensiasi Nilai &amp; Keunggulan</h2>
            <p>
              Mengapa PORSI berbeda dari aplikasi pesan-antar makanan maupun
              bank pangan konvensional:
            </p>
            <div className="check-detail">
              <b>✓ &nbsp; Model Hibrida Market + Share</b>
              <p>
                Porsi yang tidak terjual di Market dapat langsung dialihkan ke
                Share sebelum melewati batas layak konsumsi.
              </p>
            </div>
            <div className="check-detail">
              <b>✓ &nbsp; Pelacakan End-to-End Terverifikasi</b>
              <p>
                Setiap donasi memiliki jejak audit status hingga diterima oleh
                yayasan terverifikasi.
              </p>
            </div>
          </article>
          <article className="panel">
            <h2>Arus Pendapatan B2B2C</h2>
            <div className="revenue-grid">
              <div>
                <b>Komisi Transaksi</b>
                <p>Biaya layanan per porsi terjual di PORSI Market.</p>
              </div>
              <div>
                <b>Langganan Fitur Mitra</b>
                <p>Analitik prediksi residu &amp; manajemen multi-cabang.</p>
              </div>
              <div>
                <b>Program CSR Korporasi</b>
                <p>Penyaluran dana bantuan pangan terukur &amp; laporan ESG.</p>
              </div>
              <div>
                <b>Sponsor &amp; Kemitraan</b>
                <p>Kolaborasi kemasan ramah lingkungan &amp; logistik.</p>
              </div>
            </div>
          </article>
        </div>
        <section className="roadmap">
          <h2>Peta Jalan Pengembangan (Roadmap)</h2>
          <div className="roadmap-grid">
            <article>
              <span className="tag green-tag">Tahap 1 • MVP</span>
              <h3>Fondasi Platform &amp; Kurasi Mitra</h3>
              <p>
                Peluncuran PORSI Market, formulir PORSI Share, verifikasi mitra
                kuliner &amp; yayasan awal di Jabodetabek.
              </p>
            </article>
            <article>
              <span className="tag orange-tag">Tahap 2 • Uji Coba</span>
              <h3>Piloting &amp; Otomasi Pencocokan</h3>
              <p>
                Uji coba operasional di 50+ gerai, sistem kode pengambilan
                instan, serta pelacakan log distribusi real-time.
              </p>
            </article>
            <article>
              <span className="tag">Tahap 3 • Pengembangan</span>
              <h3>Ekspansi Kota &amp; Analitik ESG</h3>
              <p>
                Perluasan ke Bandung dan Surabaya, integrasi POS mitra, serta
                dasbor dampak karbon untuk program CSR.
              </p>
            </article>
          </div>
        </section>
      </div>
    </PageFrame>
  );
}
