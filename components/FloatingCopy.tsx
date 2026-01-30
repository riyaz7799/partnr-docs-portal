"use client";

export default function FloatingCopy() {
  function copyPage() {
    navigator.clipboard.writeText(window.location.href);
    alert("Page link copied!");
  }

  return (
    <button
      onClick={copyPage}
      style={{
        position: "fixed",
        right: "24px",
        bottom: "24px",
        padding: "10px 14px",
        borderRadius: "999px",
        background: "#1f2937",
        color: "white",
        border: "1px solid rgba(255,255,255,0.2)",
        cursor: "pointer",
        zIndex: 1000,
      }}
    >
      📋 Copy
    </button>
  );
}
