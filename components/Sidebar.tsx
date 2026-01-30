import Link from "next/link";

export default function Sidebar({ locale, version }: any) {
  return (
    <aside data-testid="sidebar" className="w-64 border-r border-white/5 p-4">
      <Link
        href={`/${locale}/docs/${version}/introduction`}
        data-testid="sidebar-nav-link-introduction"
        className="block px-3 py-2 rounded hover:bg-white/5"
      >
        Introduction
      </Link>
    </aside>
  );
}
