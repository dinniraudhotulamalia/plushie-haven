import { NextResponse } from "next/server";
import { createProduct, getProducts } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const products = await getProducts();
    return NextResponse.json({ total: products.length, products });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Gagal mengambil produk" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Body harus berupa JSON yang valid" }, { status: 400 });
  }

  const { name, price, description, image } = (body ?? {}) as Record<string, unknown>;

  const cleanName = typeof name === "string" ? name.trim() : "";
  const priceNumber = typeof price === "number" ? price : Number(price);
  const cleanDescription =
    typeof description === "string" && description.trim() ? description.trim() : null;

  // Foto opsional: harus data URL gambar dan ukurannya kecil (sudah diperkecil di browser).
  let cleanImage: string | null = null;
  if (typeof image === "string" && image) {
    if (!/^data:image\/(jpeg|png|webp);base64,/.test(image) || image.length > 700_000) {
      return NextResponse.json(
        { error: "Foto harus berformat JPG, PNG, atau WebP dan berukuran kecil" },
        { status: 400 }
      );
    }
    cleanImage = image;
  }

  if (!cleanName || cleanName.length > 255) {
    return NextResponse.json(
      { error: "Nama boneka wajib diisi (maksimal 255 karakter)" },
      { status: 400 }
    );
  }
  if (!Number.isInteger(priceNumber) || priceNumber <= 0 || priceNumber > 2_000_000_000) {
    return NextResponse.json(
      { error: "Harga harus berupa bilangan bulat positif" },
      { status: 400 }
    );
  }

  try {
    const product = await createProduct({
      name: cleanName,
      price: priceNumber,
      description: cleanDescription,
      image: cleanImage,
    });
    return NextResponse.json({ product }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Gagal menyimpan produk" },
      { status: 500 }
    );
  }
}
