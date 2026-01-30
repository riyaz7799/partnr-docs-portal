/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#0B0F14",          // main background (deep black)
        panel: "#111827",       // header / sidebar
        panelSoft: "#0F172A",   // hover / subtle areas
        borderSoft: "#1F2937",  // soft dividers
        textMain: "#E5E7EB",    // primary text
        textMuted: "#9CA3AF",   // muted text
        accent: "#6366F1",      // indigo accent (SaaS feel)
        accentHover: "#4F46E5",
      },
      borderRadius: {
        md: "8px",
        lg: "12px",
      },
      boxShadow: {
        soft: "0 1px 0 rgba(255,255,255,0.04)",
        panel: "0 0 0 1px rgba(255,255,255,0.04)",
      },
    },
  },
  plugins: [],
};
