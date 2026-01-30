"use client";

import { usePathname, useRouter } from "next/navigation";

const LANGS = ["en", "es", "fr", "de"];

export default function LanguageSwitcher() {
  const router = useRouter();
  const pathname = usePathname();

  function switchLang(lang: string) {
    if (!pathname) return;

    const parts = pathname.split("/");
    parts[1] = lang; // replace locale
    router.push(parts.join("/"));
  }

  return (
    <div
      data-testid="language-switcher"
      style={{ display: "flex", gap: "6px" }}
    >
      {LANGS.map((l) => (
        <button
          key={l}
          onClick={() => switchLang(l)}
          style={{
            padding: "6px 10px",
            borderRadius: "6px",
            background: "#111827",
            border: "1px solid rgba(255,255,255,0.15)",
            color: "white",
            cursor: "pointer",
            fontSize: "12px",
          }}
        >
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
