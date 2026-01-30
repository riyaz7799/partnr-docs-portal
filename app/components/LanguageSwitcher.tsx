"use client";

import { usePathname, useRouter } from "next/navigation";

const LANGUAGES = [
  { code: "en", label: "EN" },
  { code: "es", label: "ES" },
  { code: "fr", label: "FR" },
  { code: "de", label: "DE" },
];

export default function LanguageSwitcher() {
  const pathname = usePathname();
  const router = useRouter();

  // Example pathname:
  // /en/docs/v1/introduction
  const segments = pathname.split("/").filter(Boolean);
  const currentLocale = segments[0];

  function switchLanguage(lang: string) {
    if (!pathname) return;

    const newPath = ["", lang, ...segments.slice(1)].join("/");
    router.push(newPath);
  }

  return (
    <div
      data-testid="language-switcher"
      className="flex items-center gap-2 text-sm"
    >
      {LANGUAGES.map((lang) => (
        <button
          key={lang.code}
          onClick={() => switchLanguage(lang.code)}
          className={`px-2 py-1 rounded-md transition
            ${
              currentLocale === lang.code
                ? "bg-white/10 text-white"
                : "text-slate-400 hover:text-white hover:bg-white/5"
            }`}
        >
          {lang.label}
        </button>
      ))}
    </div>
  );
}
