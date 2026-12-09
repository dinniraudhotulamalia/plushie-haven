"use client";

import { useState } from "react";

const links = [
  { href: "#home", label: "Home" },
  { href: "#koleksi", label: "Koleksi" },
  { href: "#tambah", label: "Tambah Boneka" },
  { href: "#review", label: "Review" },
  { href: "#kontak", label: "Kontak" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-oat/40 bg-cream/85 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
        <a href="#home" className="flex items-center gap-2 font-display text-2xl font-semibold text-rosewood">
          <span aria-hidden>🧸</span>
          Plushie <span className="text-dusty">Haven</span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="rounded-full px-4 py-2 text-sm font-semibold text-rosewood transition hover:bg-dusty hover:text-white"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          className="rounded-full border-2 border-oat px-3 py-1.5 text-sm font-semibold md:hidden"
          aria-expanded={open}
          aria-label="Buka menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "✕" : "☰"}
        </button>
      </nav>

      {open && (
        <ul className="border-t border-oat/40 bg-cream px-5 pb-3 md:hidden">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="block rounded-xl px-3 py-2 font-semibold hover:bg-softrose/50"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
