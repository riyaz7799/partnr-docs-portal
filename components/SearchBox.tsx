"use client";

export default function SearchBox() {
  return (
    <input
      data-testid="search-input"
      type="text"
      placeholder="Search documentation..."
      className="
        w-full
        px-4
        py-2
        rounded-md
        bg-neutral-900
        text-white
        placeholder-gray-400
        border border-white/10
        focus:outline-none
        focus:ring-2
        focus:ring-indigo-500
      "
    />
  );
}
