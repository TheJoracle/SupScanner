"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useState, Suspense } from "react";
import { SearchResult } from "@/lib/types";
import { getDictionary } from "@/lib/i18n";
import ProductCard from "@/components/ProductCard";
import SearchBar from "@/components/SearchBar";

function SearchResults() {
  const searchParams = useSearchParams();
  const query = searchParams.get("q") || "";
  const [result, setResult] = useState<SearchResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const t = getDictionary("nl");

  useEffect(() => {
    if (!query) return;

    const fetchResults = async () => {
      setLoading(true);
      setError("");
      setResult(null);

      try {
        const response = await fetch(
          `/api/search?q=${encodeURIComponent(query)}`,
        );
        if (!response.ok) throw new Error("Zoeken mislukt");
        const data = await response.json();
        setResult(data);
      } catch {
        setError(t.search.noResults);
      } finally {
        setLoading(false);
      }
    };

    fetchResults();
  }, [query, t.search.noResults]);

  return (
    <div className="mx-auto max-w-4xl px-6 py-12">
      {/* Search bar at top */}
      <div className="mb-12 flex justify-center">
        <SearchBar />
      </div>

      {/* Loading state */}
      {loading && (
        <div className="flex flex-col items-center justify-center py-20">
          <div className="mb-4 h-10 w-10 animate-spin-slow rounded-full border-2 border-orange-500/20 border-t-orange-500" />
          <p className="text-sm font-medium uppercase tracking-wider text-neutral-500">
            {t.search.searching}
          </p>
          <p className="mt-1 text-xs text-neutral-600">
            De beste supplementen zoeken voor &quot;{query}&quot;
          </p>
        </div>
      )}

      {/* Error state */}
      {error && (
        <div className="py-20 text-center">
          <p className="text-neutral-400">{error}</p>
        </div>
      )}

      {/* Results */}
      {result && (
        <div>
          <div className="mb-8">
            <h1 className="text-2xl font-black uppercase tracking-wider text-white">
              {t.results.title}
            </h1>
            <p className="mt-1 text-neutral-500">
              {t.results.subtitle}:{" "}
              <span className="font-semibold text-orange-400">
                {result.query}
              </span>
            </p>
          </div>

          <div className="grid gap-6">
            {result.supplements.map((supplement, index) => (
              <ProductCard
                key={supplement.id}
                supplement={supplement}
                index={index}
              />
            ))}
          </div>

          {/* Disclaimer */}
          <div className="mt-8 rounded-lg border border-neutral-800 bg-neutral-900/50 p-4">
            <p className="text-xs leading-relaxed text-neutral-500">
              {result.disclaimer}
            </p>
          </div>
        </div>
      )}

      {/* Empty state (no query) */}
      {!query && !loading && (
        <div className="py-20 text-center">
          <p className="text-neutral-500">
            Voer een zoekopdracht in om supplementen te vinden.
          </p>
        </div>
      )}
    </div>
  );
}

export default function ZoekenPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center">
          <div className="h-10 w-10 animate-spin-slow rounded-full border-2 border-orange-500/20 border-t-orange-500" />
        </div>
      }
    >
      <SearchResults />
    </Suspense>
  );
}
