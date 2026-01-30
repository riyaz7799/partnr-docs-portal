"use client";

export default function CodeBlock({ code }: { code: string }) {
  return (
    <div data-testid="code-block" className="relative bg-zinc-900 p-4 rounded">
      <button
        data-testid="copy-code-button"
        className="absolute right-2 top-2 btn"
        onClick={() => navigator.clipboard.writeText(code)}
      >
        Copy
      </button>
      <pre>{code}</pre>
    </div>
  );
}
