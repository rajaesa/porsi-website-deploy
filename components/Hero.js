import Link from "next/link";
import Image from "next/image";
import {
  MdOutlineVerified,
  MdOutlineStorefront,
  MdOutlineVolunteerActivism,
  MdOutlineSchedule,
} from "react-icons/md";

const stats = [
  { angka: "48.320+", label: "Porsi Terselamatkan" },
  { angka: "142", label: "Mitra Kuliner Aktif" },
  { angka: "38", label: "Lembaga Sosial" },
];

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-inner">
        <div>
          <span className="badge">
            <MdOutlineVerified /> Platform B2B2C Penyelamatan Pangan Indonesia
          </span>
          <h1>
            Ubah Sisa Pangan Layak Menjadi Hidangan Terjangkau &amp; Bantuan
            Sosial.
          </h1>
          <p className="lead">
            Setiap hari, ribuan porsi makanan layak konsumsi dari restoran,
            kafe, dan toko roti terbuang. PORSI menjembatani pelaku usaha
            kuliner dengan konsumen hemat dan mitra sosial terverifikasi.
          </p>
          <div className="hero-buttons">
            <Link href="/market" className="btn btn-big btn-green">
              <MdOutlineStorefront /> Jelajahi PORSI Market
            </Link>
            <Link href="/share" className="btn btn-big btn-orange">
              <MdOutlineVolunteerActivism /> Salurkan via PORSI Share
            </Link>
          </div>
          <div className="stats">
            {stats.map((s) => (
              <div key={s.label}>
                <strong>{s.angka}</strong>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="hero-card">
          <Image
            src="/hero.jpg"
            alt="Relawan mengemas makanan"
            width={572}
            height={377}
            priority
          />
          <div className="pickup">
            <span className="pickup-icon"><MdOutlineSchedule /></span>
            <div>
              <strong>Jendela Pengambilan Sore–Malam</strong>
              <span>17:00 – 21:30 WIB • Hemat hingga 60%</span>
            </div>
            <em>Layak Konsumsi</em>
          </div>
        </div>
      </div>
    </section>
  );
}
