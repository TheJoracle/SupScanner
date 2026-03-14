"use client";

import Link from "next/link";
import { getDictionary } from "@/lib/i18n";

export default function Header() {
  const t = getDictionary("nl");

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-[#0a0a0a]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-md bg-orange-500">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="white"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>
          </div>
          <span className="text-lg font-bold uppercase tracking-wider text-white">
            {t.site.name}
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          <Link
            href="/"
            className="text-sm font-medium uppercase tracking-wide text-neutral-400 transition-colors hover:text-orange-400"
          >
            {t.nav.home}
          </Link>
          <Link
            href="/over-ons"
            className="text-sm font-medium uppercase tracking-wide text-neutral-400 transition-colors hover:text-orange-400"
          >
            {t.nav.about}
          </Link>
          <Link
            href="/contact"
            className="text-sm font-medium uppercase tracking-wide text-neutral-400 transition-colors hover:text-orange-400"
          >
            {t.nav.contact}
          </Link>
        </nav>
      </div>
    </header>
  );
}
