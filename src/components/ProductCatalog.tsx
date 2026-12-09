import type { Product } from "@/lib/db";
import PlushArt from "./PlushArt";

const rupiah = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0,
});


export default function ProductCatalog({
  products,
  error,
}: {
  products: Product[];
  error?: string;
}) {
  if (error) {
    return (
      <div className="mx-auto max-w-xl rounded-3xl bg-rosewood p-6 text-center text-cream">
        <p className="font-display text-xl">Katalog belum bisa dimuat</p>
        <p className="mt-2 text-sm opacity-90">{error}</p>
      </div>
    );
  }

  return (
    <>
      <p className="mb-8 text-center">
        <span className="inline-block rounded-full bg-dusty px-5 py-2 font-semibold text-white shadow-soft">
          Total {products.length} boneka tersedia
        </span>
      </p>

      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((p) => (
          <li
            key={p.id}
            className="group flex flex-col overflow-hidden rounded-[1.75rem] border-2 border-oat/50 bg-white/70 shadow-soft transition hover:-translate-y-1 hover:border-dusty"
          >
            <div className="flex h-40 items-center justify-center bg-gradient-to-br from-softrose to-cream">
              <PlushArt
                name={p.name}
                image={p.image}
                className="h-28 w-28 transition-transform group-hover:scale-110"
              />
            </div>
            <div className="flex flex-1 flex-col p-5">
              <h3 className="font-display text-xl font-semibold text-rosewood">{p.name}</h3>
              <p className="mt-2 flex-1 text-sm text-rosewood/80">
                {p.description || "Boneka lembut siap menemani harimu."}
              </p>
              <div className="mt-4 flex items-center justify-between">
                <span className="rounded-full bg-softrose px-3 py-1 font-bold text-rosewood">
                  {rupiah.format(p.price)}
                </span>
                <span className="rounded-full border border-oat px-3 py-1 text-xs font-semibold text-rosewood/70">
                  #{p.id}
                </span>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
