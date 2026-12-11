// ✏️ Ganti dua nilai ini dengan data kamu sebelum deploy.
const NAMA_MAHASISWA = "Dinni Raudhotul Amalia";
const KELAS = "05SIFP013";

export default function Footer() {
  return (
    <footer id="kontak" className="bg-rosewood text-cream">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-3">
        <div>
          <h3 className="font-display text-2xl text-oat">Alamat</h3>
          <p className="mt-3">
            Plushie Haven
            <br />
            Jl. Melati No. 12, Kota Bandung
            <br />
            Jawa Barat 40115
          </p>
        </div>

        <div>
          <h3 className="font-display text-2xl text-oat">Jam Operasional</h3>
          <ul className="mt-3 space-y-1">
            <li>Senin – Jumat: 09.00 – 20.00</li>
            <li>Sabtu: 10.00 – 21.00</li>
            <li>Minggu: 10.00 – 17.00</li>
          </ul>
        </div>

        <div>
          <h3 className="font-display text-2xl text-oat">Kontak &amp; Media Sosial</h3>
          <ul className="mt-3 space-y-1">
            <li>WhatsApp: 0815-1774-8861</li>
            <li>Email: halo@plushiehaven.id</li>
            <li>Instagram: @plushiehaven.id</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-oat/40 px-5 py-5 text-center text-sm text-oat">
        Dibuat oleh {NAMA_MAHASISWA}, KELAS {KELAS} — Tugas Praktikum Cloud Computing, di-deploy di Vercel
      </div>
    </footer>
  );
}
