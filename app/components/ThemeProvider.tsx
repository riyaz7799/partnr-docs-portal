"use client";

import { useEffect, useState } from "react";

export default function ThemeProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [dark, setDark] = useState(true);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  return (
    <>
      <button
        data-testid="theme-toggle"
        onClick={() => setDark(!dark)}
        className="fixed top-4 right-4 z-50 bg-neutral-800 px-3 py-1 rounded"
      >
        {dark ? "Light" : "Dark"}
      </button>
      {children}
    </>
  );
}
