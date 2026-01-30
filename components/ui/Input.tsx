"use client";

export function Input(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      className="w-full max-w-md px-3 py-1.5 rounded-md
                 bg-panel border border-borderSoft
                 text-textMain placeholder-textMuted
                 focus:outline-none focus:ring-2 focus:ring-accent"
    />
  );
}
