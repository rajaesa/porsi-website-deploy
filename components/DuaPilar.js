import Link from "next/link";
import {
  MdOutlineShoppingBag,
  MdOutlineHandshake,
  MdCheckCircleOutline,
  MdArrowForward,
} from "react-icons/md";

const pilar = [
  {
    judul: "PORSI Market",
    label: "B2B2C Marketplace",
    warna: "market",
    Icon: MdOutlineShoppingBag,
    deskripsi:
      "Konsumen dapat membeli makanan surplus berkualitas dari restoran, kafe, toko roti, dan katering dengan potongan harga 40%–60% dan mengambilnya langsung sesuai jadwal.",
    poin: [
      "Harga transparan & kode pengambilan instan",
      "Batas waktu ambil jelas untuk jaminan kesegaran",
    ],
    link: { href: "/market", teks: "Lihat Penawaran Hari Ini" },
  },
  {
    judul: "PORSI Share",
    label: "Distribusi Terverifikasi",
    warna: "share",
    Icon: MdOutlineHandshake,
    deskripsi:
      "Mitra kuliner mendonasikan surplus pangan layak konsumsi kepada komunitas sosial, yayasan, dan lembaga bantuan pangan terverifikasi dengan pelacakan distribusi end-to-end.",
    poin: [
      "Pencocokan otomatis dengan mitra sosial terdekat",
      "Log penerima manfaat & pelaporan dampak CSR",
    ],
    link: { href: "/donasi", teks: "Ajukan Donasi Pangan" },
  },
];

export default function DuaPilar() {
  return (
    <section className="section">
      <div className="wrap">
        <h2>Dua Pilar Utama Penyelamatan Pangan</h2>
        <p className="subtitle">
          Satu ekosistem terpadu untuk optimalisasi nilai ekonomi sekaligus
          distribusi sosial yang akuntabel.
        </p>

        <div className="pilar-grid">
          {pilar.map(({ Icon, ...p }) => (
            <article key={p.judul} className={`pilar ${p.warna}`}>
              <div className="pilar-head">
                <span className="pilar-icon"><Icon /></span>
                <span className="pilar-label">{p.label}</span>
              </div>
              <h3>{p.judul}</h3>
              <p>{p.deskripsi}</p>
              <ul>
                {p.poin.map((teks) => (
                  <li key={teks}>
                    <MdCheckCircleOutline /> {teks}
                  </li>
                ))}
              </ul>
              <Link href={p.link.href} className="pilar-link">
                {p.link.teks} <MdArrowForward />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
