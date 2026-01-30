import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import FloatingCopy from "@/components/FloatingCopy";

export default function DocsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      style={{
        minHeight: "100vh",
        width: "100vw",
        backgroundColor: "#0b0f1a",
        color: "white",
      }}
    >
      <Header />

      {/* BODY */}
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          width: "100%",
        }}
      >
        {/* SIDEBAR */}
        <div
          style={{
            width: "260px",
            borderRight: "1px solid rgba(255,255,255,0.08)",
            padding: "20px",
          }}
        >
          <Sidebar />
        </div>

        {/* MAIN */}
        <div
          style={{
            flex: 1,
            padding: "32px",
          }}
          data-testid="doc-content"
        >
          {children}
        </div>

        {/* TOC */}
        <div
          style={{
            width: "220px",
            borderLeft: "1px solid rgba(255,255,255,0.08)",
            padding: "20px",
          }}
        >
          <div style={{ opacity: 0.6 }}>On this page</div>
        </div>
      </div>

      {/* FLOATING COPY */}
      <FloatingCopy />
    </div>
  );
}