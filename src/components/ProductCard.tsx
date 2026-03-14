import { Supplement } from "@/lib/types";
import { getDictionary } from "@/lib/i18n";
import Image from "next/image";

interface ProductCardProps {
  supplement: Supplement;
  index: number;
}

export default function ProductCard({ supplement, index }: ProductCardProps) {
  const t = getDictionary("nl");

  return (
    <div
      className="group relative overflow-hidden rounded-lg border border-white/10 bg-white/[0.03] transition-all hover:border-orange-500/30 hover:bg-white/[0.05]"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      {/* Orange top accent line */}
      <div className="absolute left-0 top-0 h-[2px] w-full bg-gradient-to-r from-orange-500/0 via-orange-500/60 to-orange-500/0 opacity-0 transition-opacity group-hover:opacity-100" />

      <div className="flex flex-col sm:flex-row">
        {/* Product Image */}
        <div className="relative flex h-48 w-full flex-shrink-0 items-center justify-center overflow-hidden bg-white/[0.02] sm:h-auto sm:w-44">
          {supplement.imageUrl ? (
            <Image
              src={supplement.imageUrl}
              alt={supplement.name}
              fill
              className="object-contain p-4"
              sizes="(max-width: 640px) 100vw, 176px"
              unoptimized
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-orange-500/5 to-orange-500/10">
              <svg
                width="48"
                height="48"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#f97316"
                strokeWidth="1"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="opacity-40"
              >
                <path d="M8 2v4M16 2v4M3 10h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" />
                <path d="M9 14l2 2 4-4" />
              </svg>
            </div>
          )}
          {/* Ranking badge */}
          <span className="absolute left-3 top-3 rounded-md bg-orange-500/90 px-2 py-0.5 text-xs font-bold text-white">
            #{index + 1}
          </span>
        </div>

        {/* Content */}
        <div className="flex flex-1 flex-col p-6">
          <div className="mb-4 flex items-start justify-between">
            <div>
              <h3 className="text-lg font-bold text-white">
                {supplement.name}
              </h3>
              <p className="text-sm text-neutral-500">{supplement.brand}</p>
            </div>
            <div className="ml-4 text-right">
              <p className="text-2xl font-black text-white">
                &euro;{supplement.price}
              </p>
              <p className="text-[10px] uppercase tracking-wider text-neutral-600">
                indicatief
              </p>
            </div>
          </div>

          <p className="mb-4 text-sm leading-relaxed text-neutral-400">
            {supplement.description}
          </p>

          <div className="mb-5">
            <p className="mb-2 text-xs font-bold uppercase tracking-wider text-neutral-500">
              {t.results.benefits}
            </p>
            <div className="flex flex-wrap gap-2">
              {supplement.benefits.map((benefit) => (
                <span
                  key={benefit}
                  className="rounded-md bg-white/5 px-3 py-1 text-xs font-medium text-neutral-300"
                >
                  {benefit}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-auto flex items-center justify-between">
            <span className="text-xs text-neutral-600">
              {t.results.source}: {supplement.source}
            </span>
            <a
              href={supplement.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md bg-orange-500 px-5 py-2.5 text-sm font-bold uppercase tracking-wide text-white transition-all hover:bg-orange-400"
            >
              {t.results.viewProduct}
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                <polyline points="15 3 21 3 21 9" />
                <line x1="10" y1="14" x2="21" y2="3" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      {supplement.rating && (
        <div className="absolute right-6 top-6 hidden group-hover:block sm:right-6 sm:top-4">
          <div className="flex items-center gap-1 rounded-md bg-white/10 px-2 py-1">
            <svg
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="#f97316"
              stroke="none"
            >
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
            </svg>
            <span className="text-xs font-bold text-neutral-300">
              {supplement.rating}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
