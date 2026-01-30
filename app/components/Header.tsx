'use client';

import Link from 'next/link';

export default function Header() {
  return (
    <header className="h-14 border-b border-gray-800 bg-black flex items-center px-6 justify-between">
      <div className="font-semibold">DocsPlatform</div>

      <input
        data-testid="search-input"
        placeholder="Search…"
        className="hidden md:block bg-gray-900 border border-gray-700 rounded px-3 py-1 text-sm"
      />

      <button
        data-testid="theme-toggle"
        className="border border-gray-700 px-3 py-1 rounded text-sm"
      >
        Theme
      </button>
    </header>
  );
}
