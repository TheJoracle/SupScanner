import Link from "next/link";
import { getDictionary } from "@/lib/i18n";

export default function Footer() {
  const t = getDictionary("nl");

  return (
    <footer className="border-t border-white/10 bg-[#0a0a0a]">
      <div className="mx-auto max-w-6xl px-6 py-8">
        <div className="mb-6 text-xs leading-relaxed text-neutral-500">
          {t.disclaimer.legal}
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-6 sm:flex-row">
          <p className="text-sm font-medium uppercase tracking-wider text-neutral-600">
            &copy; {new Date().getFullYear()} {t.site.name}.{" "}
            {t.footer.rights}.
          </p>
          <div className="flex gap-6">
            <span className="cursor-pointer text-sm text-neutral-500 transition-colors hover:text-orange-400">
              {t.footer.privacy}
            </span>
            <span className="cursor-pointer text-sm text-neutral-500 transition-colors hover:text-orange-400">
              {t.footer.terms}
            </span>
            <Link
              href="/contact"
              className="text-sm text-neutral-500 transition-colors hover:text-orange-400"
            >
              {t.footer.contact}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
