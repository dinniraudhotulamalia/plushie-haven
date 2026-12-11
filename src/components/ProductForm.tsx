"use client";

import { ChangeEvent, FormEvent, useState, useTransition } from "react";
import { useRouter } from "next/navigation";

/** Perkecil foto di browser (maks. 600 px, WebP agar transparansi tetap) supaya ringan disimpan di database. */
function resizeImage(file: File, max = 600): Promise<string> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const scale = Math.min(1, max / Math.max(img.width, img.height));
      const canvas = document.createElement("canvas");
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        URL.revokeObjectURL(url);
        return reject(new Error("Browser tidak mendukung pemrosesan gambar"));
      }
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(url);
      // WebP mendukung transparansi (JPEG tidak, jadi background berubah hitam).
      // Kalau browser tidak bisa encode WebP, fallback ke PNG.
      const webp = canvas.toDataURL("image/webp", 0.8);
      resolve(webp.startsWith("data:image/webp") ? webp : canvas.toDataURL("image/png"));
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("File bukan gambar yang valid"));
    };
    img.src = url;
  });
}

export default function ProductForm() {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [saving, setSaving] = useState(false);
  const [image, setImage] = useState<string | null>(null);
  const [message, setMessage] = useState<{ type: "ok" | "error"; text: string } | null>(null);

  async function onPickImage(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) {
      setImage(null);
      return;
    }
    if (!file.type.startsWith("image/")) {
      setMessage({ type: "error", text: "Pilih file gambar (JPG, PNG, atau WebP)." });
      e.target.value = "";
      return;
    }
    try {
      setImage(await resizeImage(file));
      setMessage(null);
    } catch (err) {
      setImage(null);
      setMessage({ type: "error", text: err instanceof Error ? err.message : "Gagal membaca foto" });
    }
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    setSaving(true);
    setMessage(null);
    try {
      const res = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          price: Number(data.get("price")),
          description: data.get("description"),
          image,
        }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Gagal menyimpan boneka");

      form.reset();
      setImage(null);
      setMessage({ type: "ok", text: `"${json.product.name}" berhasil disimpan! 🎉` });
      // Re-fetch the server component so the catalog updates automatically.
      startTransition(() => router.refresh());
    } catch (err) {
      setMessage({
        type: "error",
        text: err instanceof Error ? err.message : "Terjadi kesalahan",
      });
    } finally {
      setSaving(false);
    }
  }

  const busy = saving || isPending;

  return (
    <form
      onSubmit={onSubmit}
      className="mx-auto max-w-2xl space-y-5 rounded-[2rem] border-2 border-oat/50 bg-white/70 p-6 shadow-soft sm:p-8"
    >
      <div>
        <label htmlFor="name" className="mb-1 block font-semibold">
          Nama Boneka
        </label>
        <input
          id="name"
          name="name"
          required
          maxLength={255}
          placeholder="Strawberry Bear Plush"
          className="field"
        />
      </div>

      <div>
        <label htmlFor="price" className="mb-1 block font-semibold">
          Harga (Rp)
        </label>
        <input
          id="price"
          name="price"
          type="number"
          required
          min={1}
          step={1}
          inputMode="numeric"
          placeholder="45000"
          className="field"
        />
      </div>

      <div>
        <label htmlFor="description" className="mb-1 block font-semibold">
          Deskripsi
        </label>
        <textarea
          id="description"
          name="description"
          rows={3}
          placeholder="Ukuran 25 cm, bahan velboa lembut, karakter beruang stroberi."
          className="field resize-y"
        />
      </div>

      <div>
        <label htmlFor="photo" className="mb-1 block font-semibold">
          Foto Boneka <span className="font-normal opacity-70">(opsional)</span>
        </label>
        <input
          id="photo"
          name="photo"
          type="file"
          accept="image/jpeg,image/png,image/webp"
          onChange={onPickImage}
          className="field file:mr-4 file:rounded-full file:border-0 file:bg-dusty file:px-4 file:py-2 file:font-semibold file:text-white"
        />
        {image && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={image}
            alt="Pratinjau foto boneka"
            className="mt-3 h-32 w-32 rounded-2xl border-2 border-oat/60 object-cover"
          />
        )}
      </div>

      <button type="submit" disabled={busy} className="btn-primary w-full sm:w-auto">
        {busy ? "Menyimpan..." : "Simpan Boneka"}
      </button>

      {message && (
        <p
          role="status"
          className={`rounded-2xl px-4 py-3 text-sm font-semibold ${
            message.type === "ok" ? "bg-softrose/60 text-rosewood" : "bg-rosewood text-cream"
          }`}
        >
          {message.text}
        </p>
      )}
    </form>
  );
}