const reviews = [
  {
    name: "Thomas V.",
    role: "CrossFit Athlete",
    text: "Dankzij SupScanner heb ik eindelijk de juiste supplementen gevonden voor mijn herstel na WODs. De aanbevelingen waren spot-on en ik merkte binnen twee weken verschil.",
    rating: 5,
  },
  {
    name: "Lisa M.",
    role: "Fitness Coach",
    text: "Ik gebruik SupScanner voor mijn cliënten. Het bespaart me enorm veel tijd bij het zoeken naar de juiste producten. De aanbevelingen zijn altijd raak.",
    rating: 5,
  },
  {
    name: "Rick de J.",
    role: "Hyrox Deelnemer",
    text: "Voor mijn eerste Hyrox zocht ik supplementen voor uithoudingsvermogen. SupScanner gaf me drie perfecte matches. Aanrader voor iedere atleet.",
    rating: 5,
  },
  {
    name: "Sara K.",
    role: "Powerlifter",
    text: "Eindelijk een tool die niet probeert om je het duurste product te verkopen, maar echt kijkt naar wat bij je doel past. Top service.",
    rating: 4,
  },
  {
    name: "Daan W.",
    role: "Recreational Athlete",
    text: "Ik had last van slechte slaap na avondtrainingen. SupScanner adviseerde me de juiste stack en ik slaap nu als een blok. Simpel en effectief.",
    rating: 5,
  },
  {
    name: "Nina B.",
    role: "Marathon Runner",
    text: "De supplementen die SupScanner voorstelde voor mijn marathontraining waren precies wat ik nodig had. Mijn herstel is merkbaar verbeterd.",
    rating: 5,
  },
];

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill={i < count ? "#f97316" : "#333"}
          stroke="none"
        >
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      ))}
    </div>
  );
}

export default function Reviews() {
  return (
    <section className="border-t border-white/5 px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-4 text-center text-2xl font-bold uppercase tracking-wider text-white">
          Wat sporters zeggen
        </h2>
        <p className="mb-12 text-center text-neutral-500">
          Ontdek waarom duizenden atleten SupScanner vertrouwen
        </p>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {reviews.map((review) => (
            <div
              key={review.name}
              className="rounded-lg border border-white/10 bg-white/[0.03] p-6 transition-all hover:border-orange-500/20 hover:bg-white/[0.05]"
            >
              <Stars count={review.rating} />
              <p className="mt-4 text-sm leading-relaxed text-neutral-400">
                &ldquo;{review.text}&rdquo;
              </p>
              <div className="mt-5 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-md bg-orange-500/10 text-sm font-bold text-orange-400">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">
                    {review.name}
                  </p>
                  <p className="text-xs text-neutral-500">{review.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
