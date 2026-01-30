import { notFound } from "next/navigation";

type Props = {
  params: Promise<{
    locale: string;
    version: string;
    slug: string;
  }>;
};

const CONTENT: Record<string, { title: string; body: string }> = {
  en: {
    title: "Introduction",
    body: "Welcome to the Partnr documentation portal.",
  },
  fr: {
    title: "Introduction",
    body: "Bienvenue dans le portail de documentation Partnr.",
  },
  es: {
    title: "Introducción",
    body: "Bienvenido al portal de documentación de Partnr.",
  },
  de: {
    title: "Einführung",
    body: "Willkommen im Partnr-Dokumentationsportal.",
  },
};

export default async function Page({ params }: Props) {
  const { locale } = await params; // ✅ FIXED

  if (!CONTENT[locale]) {
    notFound();
  }

  return (
    <main
      data-testid="doc-content"
      style={{
        padding: "32px",
        color: "var(--text)",
      }}
    >
      <h1 style={{ fontSize: "36px", marginBottom: "12px" }}>
        {CONTENT[locale].title}
      </h1>

      <p style={{ opacity: 0.85 }}>{CONTENT[locale].body}</p>
    </main>
  );
}