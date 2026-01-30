"use client";

import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";

export default function VersionSelector() {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  function setVersion(v: string) {
    const p = pathname.split("/");
    p[3] = v;
    router.push(p.join("/"));
    setOpen(false);
  }

  return (
    <div className="relative" data-testid="version-selector">
      <button className="btn" onClick={() => setOpen(!open)}>v1 ▾</button>
      {open && (
        <div className="absolute right-0 bg-black border border-white/10 rounded mt-1">
          {["v1","v2","v3"].map(v => (
            <button
              key={v}
              data-testid={`version-option-${v}`}
              className="block px-3 py-2 hover:bg-white/5"
              onClick={() => setVersion(v)}
            >
              {v.toUpperCase()}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
