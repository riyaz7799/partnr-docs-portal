"use client";

import { useEffect, useState } from "react";

export default function TableOfContents() {
  const [active, setActive] = useState("");

  useEffect(() => {
    const obs = new IntersectionObserver(
      (e) => e.forEach(x => x.isIntersecting && setActive(x.target.id)),
      { rootMargin: "-40% 0px -50% 0px" }
    );

    document.querySelectorAll("h2").forEach(h => obs.observe(h));
    return () => obs.disconnect();
  }, []);

  return (
    <aside data-testid="table-of-contents" className="w-56 text-sm text-zinc-400">
      <p className="mb-2 text-zinc-300">On this page</p>
      <a data-testid="toc-link-installation" data-active={active==="installation"} href="#installation">
        Installation
      </a>
    </aside>
  );
}
