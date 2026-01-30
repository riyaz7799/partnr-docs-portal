"use client";

export default function CopyButton({ code }: { code: string }) {
  return (
    <button
      data-testid="copy-code-button"
      onClick={() => navigator.clipboard.writeText(code)}
      className="absolute top-3 right-3 rounded-md bg-slate-800 px-3 py-1 text-xs text-white hover:bg-slate-700 transition"
    >
      Copy
    </button>
  );
}
