"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { getDictionary } from "@/lib/i18n";

export default function SearchBar() {
  const [query, setQuery] = useState("");
  const router = useRouter();
  const t = getDictionary("nl");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/zoeken?q=${encodeURIComponent(query.trim())}`);
    }
  };

  const examples = [
    "Spierherstel",
    "Meer energie",
    "Beter slapen",
    "Pre-workout",
    "Vetverbranding",
  ];

  return (
    <div className="w-full max-w-2xl">
      <form onSubmit={handleSubmit} className="relative">
        <div className="relative">
          <svg
            className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.35-4.35" />
          </svg>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.search.placeholder}
            className="w-full rounded-lg border border-white/10 bg-white/5 py-4 pl-12 pr-36 text-white placeholder-neutral-500 outline-none transition-all focus:border-orange-500/50 focus:bg-white/[0.07] focus:ring-1 focus:ring-orange-500/50"
          />
          <button
            type="submit"
            disabled={!query.trim()}
            className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md bg-orange-500 px-6 py-2.5 text-sm font-bold uppercase tracking-wider text-white transition-all hover:bg-orange-400 disabled:opacity-40 disabled:hover:bg-orange-500"
          >
            {t.search.button}
          </button>
        </div>
      </form>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <span className="text-xs font-medium uppercase tracking-wider text-neutral-600">
          {t.search.examples}:
        </span>
        {examples.map((example) => (
          <button
            key={example}
            onClick={() => {
              setQuery(example);
              router.push(`/zoeken?q=${encodeURIComponent(example)}`);
            }}
            className="rounded-md border border-white/10 px-3 py-1 text-xs font-medium text-neutral-400 transition-all hover:border-orange-500/40 hover:text-orange-400"
          >
            {example}
          </button>
        ))}
      </div>
    </div>
  );
}
