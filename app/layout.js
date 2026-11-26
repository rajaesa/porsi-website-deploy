import "./globals.css";

export const metadata = {
  title: "PORSI — Makanan Layak, Kesempatan Kedua",
  description:
    "Platform penyelamatan pangan yang menghubungkan surplus makanan dengan konsumen dan komunitas sosial.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
