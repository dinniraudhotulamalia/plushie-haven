"use client";

import { useState } from "react";
import PlushArt from "./PlushArt";

type Theme = {
  key: string;
  label: string;
  emoji: string;
  gradient: string;
  blob: string;
};

// All gradients are built from the LazyBloom palette only.
const THEMES: Theme[] = [
  {
    key: "bear",
    label: "Bear",
    emoji: "🐻",
    gradient: "linear-gradient(135deg, #F7F0E6 0%, #F4C6C3 55%, #C9A98B 100%)",
    blob: "#C9A98B",
  },
  {
    key: "bunny",
    label: "Bunny",
    emoji: "🐰",
    gradient: "linear-gradient(135deg, #F4C6C3 0%, #F7F0E6 60%, #D98A92 130%)",
    blob: "#D98A92",
  },
  {
    key: "frog",
    label: "Frog",
    emoji: "🐸",
    gradient: "linear-gradient(135deg, #F7F0E6 0%, #C9A98B 70%, #5A3A3A 160%)",
    blob: "#5A3A3A",
  },
  {
    key: "cat",
    label: "Cat",
    emoji: "🐱",
    gradient: "linear-gradient(135deg, #D98A92 -20%, #F4C6C3 45%, #F7F0E6 100%)",
    blob: "#F4C6C3",
  },
  {
    key: "penguin",
    label: "Penguin",
    emoji: "🐧",
    gradient: "linear-gradient(135deg, #5A3A3A -30%, #C9A98B 55%, #F7F0E6 110%)",
    blob: "#F7F0E6",
  },
  {
    key: "chick",
    label: "Chick",
    emoji: "🐥",
    gradient: "linear-gradient(135deg, #F7F0E6 0%, #F4C6C3 40%, #D98A92 100%)",
    blob: "#F4C6C3",
  },
];

export default function Hero() {
  const [active, setActive] = useState<Theme>(THEMES[0]);

  return (
    <section
      id="home"
      className="relative overflow-hidden transition-[background] duration-700"
      style={{ background: active.gradient }}
    >
      {/* decorative blobs */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full opacity-40 blur-2xl transition-colors duration-700"
        style={{ backgroundColor: active.blob }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-28 -left-20 h-64 w-64 rounded-full opacity-30 blur-2xl transition-colors duration-700"
        style={{ backgroundColor: active.blob }}
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-2 md:py-24">
        <div>
          <span className="inline-block rounded-full bg-white/70 px-4 py-1 text-sm font-semibold text-rosewood shadow-soft">
            Tema aktif: {active.label}
          </span>
          <h1 className="mt-5 font-display text-4xl font-semibold leading-tight text-rosewood sm:text-5xl lg:text-6xl">
            Pelukan Hangat di Setiap Sudut Harimu!
          </h1>
          <p className="mt-5 max-w-xl text-lg text-rosewood/85">
            Plushie Haven menghadirkan koleksi boneka yang lembut, menggemaskan, dan dibuat dengan
            bahan aman — teman peluk yang pas untuk hadiah, kamar, maupun meja kerjamu.
          </p>
          <a href="#koleksi" className="btn-primary mt-8">
            Lihat Koleksi
          </a>
        </div>

        <div className="rounded-[2rem] bg-white/60 p-6 shadow-soft backdrop-blur">
          <div
            className="mx-auto flex h-40 w-40 items-center justify-center rounded-full bg-cream shadow-soft transition-transform duration-500"
            key={active.key}
          >
            <span className="animate-bounce">
              <PlushArt name={active.key} className="h-28 w-28" />
            </span>
          </div>
          <p className="mt-5 text-center font-display text-xl text-rosewood">Pilih karakter favoritmu</p>
          <div className="mt-4 grid grid-cols-3 gap-3" role="group" aria-label="Pilih tema karakter">
            {THEMES.map((t) => {
              const selected = t.key === active.key;
              return (
                <button
                  key={t.key}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setActive(t)}
                  className={`flex flex-col items-center rounded-2xl border-2 px-2 py-3 text-sm font-semibold transition hover:-translate-y-0.5 hover:border-dusty hover:bg-softrose/60 ${
                    selected
                      ? "border-dusty bg-dusty text-white shadow-soft hover:bg-dusty"
                      : "border-oat/60 bg-cream text-rosewood"
                  }`}
                >
                  <PlushArt name={t.key} className="h-10 w-10" />
                  {t.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
