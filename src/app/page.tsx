import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ProductCatalog from "@/components/ProductCatalog";
import ProductForm from "@/components/ProductForm";
import Reviews from "@/components/Reviews";
import Footer from "@/components/Footer";
import { getProducts, type Product } from "@/lib/db";

// Always render on request so the catalog reflects the latest DB data.
export const dynamic = "force-dynamic";

export default async function Home() {
  let products: Product[] = [];
  let error: string | undefined;

  try {
    products = await getProducts();
  } catch (e) {
    error = e instanceof Error ? e.message : "Tidak dapat terhubung ke database.";
  }

  return (
    <>
      <Navbar />
      <main>
        <Hero products={products} />

        <section id="koleksi" className="mx-auto max-w-6xl px-5 py-16">
          <h2 className="text-center font-display text-3xl font-semibold sm:text-4xl">
            Koleksi Boneka Kami
          </h2>
          <p className="mx-auto mb-8 mt-3 max-w-xl text-center text-rosewood/80">
            Semua boneka di bawah ini diambil langsung dari database PostgreSQL.
          </p>
          <ProductCatalog products={products} error={error} />
        </section>

        <section id="tambah" className="bg-softrose/40 py-16">
          <div className="mx-auto max-w-6xl px-5">
            <h2 className="text-center font-display text-3xl font-semibold sm:text-4xl">
              Tambah Boneka Baru
            </h2>
            <p className="mx-auto mb-8 mt-3 max-w-xl text-center text-rosewood/80">
              Isi formulir, klik simpan, dan boneka langsung muncul di katalog.
            </p>
            <ProductForm />
          </div>
        </section>

        <section id="review" className="mx-auto max-w-6xl px-5 py-16">
          <h2 className="mb-10 text-center font-display text-3xl font-semibold sm:text-4xl">
            Review Pelanggan Plushie Haven
          </h2>
          <Reviews />
        </section>
      </main>
      <Footer />
    </>
  );
}