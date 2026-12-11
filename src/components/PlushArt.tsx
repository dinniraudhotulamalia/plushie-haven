"use client";

import { useState } from "react";

// Ilustrasi boneka SVG orisinal (bruang, kelinci, katak, kucing, penguin, anak ayam).
// Markup dibuat dari string statis di bawah, tidak memuat input pengguna.

const KEY_MAP: [RegExp, string][] = [
  [/bear|beruang/i, "bear"],
  [/bunny|kelinci|rabbit/i, "bunny"],
  [/frog|katak|kodok/i, "frog"],
  [/cat|kucing/i, "cat"],
  [/penguin/i, "penguin"],
  [/chick|ayam/i, "chick"],
];

export function keyFor(name: string): string {
  return KEY_MAP.find(([re]) => re.test(name))?.[1] ?? "bear";
}

const D = "#3b2626";
const EYES =
  `<circle cx="41" cy="44" r="2.8" fill="${D}"/><circle cx="59" cy="44" r="2.8" fill="${D}"/>` +
  `<circle cx="35" cy="52" r="4" fill="#F4C6C3" opacity=".85"/><circle cx="65" cy="52" r="4" fill="#F4C6C3" opacity=".85"/>`;

type Spec = { c: string; noEyes?: boolean; back: string; belly: string; front: string };

const SPECS: Record<string, Spec> = {
  bear: {
    c: "#C9A98B",
    back:
      '<circle cx="27" cy="22" r="10" fill="#C9A98B"/><circle cx="73" cy="22" r="10" fill="#C9A98B"/>' +
      '<circle cx="27" cy="22" r="5" fill="#F4C6C3"/><circle cx="73" cy="22" r="5" fill="#F4C6C3"/>',
    belly: '<ellipse cx="50" cy="76" rx="15" ry="15" fill="#E6D3BE"/>',
    front:
      `<ellipse cx="50" cy="53" rx="11" ry="8" fill="#F7F0E6"/><ellipse cx="50" cy="49" rx="4.5" ry="3.2" fill="${D}"/>` +
      `<path d="M45 56q5 4 10 0" stroke="${D}" stroke-width="1.8" fill="none" stroke-linecap="round"/>`,
  },
  bunny: {
    c: "#F4C6C3",
    back:
      '<ellipse cx="38" cy="15" rx="8" ry="18" fill="#F4C6C3"/><ellipse cx="62" cy="15" rx="8" ry="18" fill="#F4C6C3"/>' +
      '<ellipse cx="38" cy="16" rx="3.8" ry="12" fill="#D98A92"/><ellipse cx="62" cy="16" rx="3.8" ry="12" fill="#D98A92"/>',
    belly: '<ellipse cx="50" cy="76" rx="15" ry="15" fill="#FBE4E2"/>',
    front:
      `<circle cx="50" cy="51" r="3.2" fill="#D98A92"/>` +
      `<path d="M50 54v3M50 57q-4 3.5 -7 0M50 57q4 3.5 7 0" stroke="${D}" stroke-width="1.6" fill="none" stroke-linecap="round"/>`,
  },
  frog: {
    c: "#A9BF95",
    noEyes: true,
    back: "",
    belly: '<ellipse cx="50" cy="76" rx="16" ry="15" fill="#DCE6C8"/>',
    front:
      '<circle cx="35" cy="24" r="11" fill="#A9BF95"/><circle cx="65" cy="24" r="11" fill="#A9BF95"/>' +
      '<circle cx="35" cy="24" r="6.5" fill="#fff"/><circle cx="65" cy="24" r="6.5" fill="#fff"/>' +
      `<circle cx="36" cy="25" r="3.2" fill="${D}"/><circle cx="64" cy="25" r="3.2" fill="${D}"/>` +
      '<circle cx="32" cy="54" r="4" fill="#F4C6C3" opacity=".85"/><circle cx="68" cy="54" r="4" fill="#F4C6C3" opacity=".85"/>' +
      `<path d="M36 52q14 11 28 0" stroke="${D}" stroke-width="2" fill="none" stroke-linecap="round"/>`,
  },
  cat: {
    c: "#E3B98F",
    back:
      '<polygon points="20,38 22,10 44,24" fill="#E3B98F"/><polygon points="80,38 78,10 56,24" fill="#E3B98F"/>' +
      '<polygon points="25,31 26,17 37,25" fill="#F4C6C3"/><polygon points="75,31 74,17 63,25" fill="#F4C6C3"/>',
    belly: '<ellipse cx="50" cy="76" rx="15" ry="15" fill="#F3DFC8"/>',
    front:
      '<polygon points="46.5,49 53.5,49 50,53" fill="#D98A92"/>' +
      `<path d="M50 53q-4 4 -7 1M50 53q4 4 7 1" stroke="${D}" stroke-width="1.6" fill="none" stroke-linecap="round"/>` +
      `<path d="M30 50l-12 -2M30 54l-12 3M70 50l12 -2M70 54l12 3" stroke="${D}" stroke-width="1.2" stroke-linecap="round"/>`,
  },
  penguin: {
    c: "#5A3A3A",
    noEyes: true,
    back: "",
    belly: '<ellipse cx="50" cy="76" rx="17" ry="17" fill="#F7F0E6"/>',
    front:
      '<ellipse cx="50" cy="50" rx="19" ry="16" fill="#F7F0E6"/>' +
      `<circle cx="42" cy="44" r="2.8" fill="${D}"/><circle cx="58" cy="44" r="2.8" fill="${D}"/>` +
      '<circle cx="36" cy="52" r="3.6" fill="#F4C6C3"/><circle cx="64" cy="52" r="3.6" fill="#F4C6C3"/>' +
      '<polygon points="44,49 56,49 50,57" fill="#E8A24F"/>',
  },
  chick: {
    c: "#F2D27A",
    back:
      '<ellipse cx="22" cy="72" rx="8" ry="13" fill="#E5BE5C"/><ellipse cx="78" cy="72" rx="8" ry="13" fill="#E5BE5C"/>',
    belly: '<ellipse cx="50" cy="76" rx="15" ry="15" fill="#F8E5A5"/>',
    front:
      '<path d="M50 18q-3 -9 -9 -7M50 18q1 -10 8 -8" stroke="#F2D27A" stroke-width="3.5" fill="none" stroke-linecap="round"/>' +
      '<polygon points="44,49 56,49 50,57" fill="#E8A24F"/>',
  },
};

function buildSvg(key: string): string {
  const s = SPECS[key] ?? SPECS.bear;
  const feet = `<circle cx="34" cy="93" r="8" fill="${s.c}"/><circle cx="66" cy="93" r="8" fill="${s.c}"/>`;
  return (
    `<svg viewBox="0 0 100 100" width="100%" height="100%" aria-hidden="true">` +
    s.back +
    `<ellipse cx="50" cy="74" rx="26" ry="22" fill="${s.c}"/>` +
    s.belly +
    feet +
    `<circle cx="50" cy="44" r="27" fill="${s.c}"/>` +
    (s.noEyes ? "" : EYES) +
    s.front +
    `</svg>`
  );
}

// URL foto yang sudah terbukti tidak ada. Diingat selama halaman terbuka supaya
// browser tidak meminta file yang sama berulang-ulang setiap karakter berganti.
const missing = new Set<string>();

function pickSrc(key: string): string | null {
  for (const ext of ["png", "jpg"]) {
    const url = `/plush/${key}.${ext}`;
    if (!missing.has(url)) return url;
  }
  return null;
}

/**
 * Menampilkan foto boneka. Urutan yang dicoba:
 * 1) foto unggahan dari formulir (tersimpan di database),
 * 2) public/plush/<jenis>.png (latar transparan),
 * 3) public/plush/<jenis>.jpg,
 * 4) ilustrasi SVG bila semua foto tidak ada.
 */
export default function PlushArt({
  name,
  image,
  className = "h-24 w-24",
}: {
  name: string;
  image?: string | null;
  className?: string;
}) {
  const key = keyFor(name);
  const [, rerender] = useState(0);

  if (image) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={image}
        alt={name}
        className={`inline-block object-contain ${className}`}
      />
    );
  }

  const src = pickSrc(key);
  if (src) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={src}
        alt=""
        aria-hidden
        onError={() => {
          missing.add(src);
          rerender((v) => v + 1);
        }}
        className={`inline-block object-contain ${className}`}
      />
    );
  }

  return (
    <span
      aria-hidden
      className={`inline-block ${className}`}
      dangerouslySetInnerHTML={{ __html: buildSvg(key) }}
    />
  );
}
