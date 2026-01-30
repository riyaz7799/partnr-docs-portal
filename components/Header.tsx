import SearchBox from "./SearchBox";
import LanguageSwitcher from "./LanguageSwitcher";
import VersionSelector from "./VersionSelector";
import ThemeToggle from "./ThemeToggle";

export default function Header() {
  return (
    <div
      style={{
        width: "100vw",
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        gap: "16px",
        padding: "12px 24px",
        borderBottom: "1px solid rgba(255,255,255,0.08)",
        background: "#0b0f1a",
      }}
    >
      {/* LEFT */}
      <div style={{ fontWeight: 600, whiteSpace: "nowrap" }}>
        Partnr Docs
      </div>

      {/* CENTER */}
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "row",
          justifyContent: "center",
          gap: "12px",
        }}
      >
        <div style={{ width: "520px" }}>
          <SearchBox />
        </div>
        <VersionSelector />
      </div>

      {/* RIGHT */}
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          gap: "8px",
        }}
      >
        <LanguageSwitcher />
        <ThemeToggle />
      </div>
    </div>
  );
}
