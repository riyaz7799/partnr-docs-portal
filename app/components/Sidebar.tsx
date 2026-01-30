'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';

export default function Sidebar() {
  const params = useParams();
  const locale = params.locale as string;
  const version = params.version as string;

  return (
    <aside
      data-testid="sidebar"
      className="w-64 border-r border-gray-800 p-5 text-sm"
    >
      <p className="text-gray-400 mb-3 uppercase">Getting Started</p>

      <nav className="space-y-2">
        <Link
          data-testid="sidebar-nav-link-introduction"
          href={`/${locale}/docs/${version}/introduction`}
          className="block hover:text-white"
        >
          Introduction
        </Link>

        <Link
          data-testid="sidebar-nav-link-installation"
          href={`/${locale}/docs/${version}/installation`}
          className="block hover:text-white"
        >
          Installation
        </Link>
      </nav>
    </aside>
  );
}
