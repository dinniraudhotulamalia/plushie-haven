const REVIEWS = [
  {
    name: "Aulia Rahma",
    text: "Bonekanya lembut banget dan jahitannya rapi. Anak saya langsung nggak mau lepas dari Bear-nya!",
  },
  {
    name: "Dimas Prakoso",
    text: "Beli Penguin buat kado pacar, packing aman dan pengiriman cepat. Dia suka sekali!",
  },
  {
    name: "Sinta Maharani",
    text: "Harga bersahabat, kualitas melebihi ekspektasi. Frog-nya jadi penghuni tetap meja kerjaku.",
  },
];

export default function Reviews() {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {REVIEWS.map((r) => (
        <figure
          key={r.name}
          className="rounded-[1.75rem] border-2 border-oat/50 bg-cream p-6 shadow-soft"
        >
          <div className="text-xl text-dusty" role="img" aria-label="Rating 5 dari 5 bintang">
            ★★★★★
          </div>
          <blockquote className="mt-3 text-rosewood/90">“{r.text}”</blockquote>
          <figcaption className="mt-4 font-display font-semibold text-rosewood">— {r.name}</figcaption>
        </figure>
      ))}
    </div>
  );
}
