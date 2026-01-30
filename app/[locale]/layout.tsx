import ThemeToggle from "../components/ThemeToggle";

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  return (
    <section lang={locale}>
      <header className="flex items-center justify-between px-6 py-3 border-b">
        <strong>Partnr Docs</strong>
        <ThemeToggle />
      </header>

      {children}
    </section>
  );
}
