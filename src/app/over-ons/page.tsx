import { getDictionary } from "@/lib/i18n";
import Link from "next/link";

export default function OverOnsPage() {
  const t = getDictionary("nl");

  return (
    <div className="mx-auto max-w-3xl px-6 py-20">
      <h1 className="mb-2 text-3xl font-black uppercase tracking-tight text-white md:text-4xl">
        Over {t.site.name}
      </h1>
      <p className="mb-12 text-neutral-400">
        De slimste manier om supplementen te vinden die bij jouw doel passen.
      </p>

      {/* Mission */}
      <section className="mb-10 rounded-lg border border-white/10 bg-white/[0.03] p-8">
        <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-md bg-orange-500/10">
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#f97316"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="12" cy="12" r="10" />
            <circle cx="12" cy="12" r="6" />
            <circle cx="12" cy="12" r="2" />
          </svg>
        </div>
        <h2 className="mb-3 text-xl font-bold uppercase tracking-wide text-white">
          Onze missie
        </h2>
        <p className="leading-relaxed text-neutral-400">
          De supplementmarkt is overweldigend. Duizenden producten, tegenstrijdige claims en
          eindeloze keuzes. SupScanner maakt het simpel: vertel ons je doel en onze AI vindt
          de 3 beste supplementen die daarbij passen — met eerlijke prijzen en directe kooplinks.
        </p>
      </section>

      {/* How it works */}
      <section className="mb-10">
        <h2 className="mb-6 text-xl font-bold uppercase tracking-wide text-white">
          Hoe het werkt
        </h2>
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            {
              step: "01",
              title: "Beschrijf je doel",
              description:
                "Typ wat je wilt bereiken: spierherstel, meer energie, beter slapen — alles kan.",
            },
            {
              step: "02",
              title: "AI scant de markt",
              description:
                "Onze AI analyseert honderden supplementen en selecteert de top 3 voor jouw doel.",
            },
            {
              step: "03",
              title: "Vergelijk & koop",
              description:
                "Bekijk de resultaten met prijs, voordelen en kooplink. Zo simpel is het.",
            },
          ].map((item) => (
            <div
              key={item.step}
              className="rounded-lg border border-white/10 bg-white/[0.03] p-6 transition-all hover:border-orange-500/30"
            >
              <span className="mb-3 block text-2xl font-black text-orange-500">
                {item.step}
              </span>
              <h3 className="mb-2 text-sm font-bold uppercase tracking-wider text-white">
                {item.title}
              </h3>
              <p className="text-sm leading-relaxed text-neutral-500">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="mb-10 rounded-lg border border-white/10 bg-white/[0.03] p-8">
        <h2 className="mb-6 text-xl font-bold uppercase tracking-wide text-white">
          Waar wij voor staan
        </h2>
        <div className="space-y-5">
          {[
            {
              icon: (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#f97316" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
              ),
              title: "Onafhankelijk",
              description:
                "Wij worden niet betaald door merken. Onze aanbevelingen zijn gebaseerd op kwaliteit, niet op sponsordeals.",
            },
            {
              icon: (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#f97316" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              ),
              title: "Eerlijk",
              description:
                "Prijzen zijn indicatief en we linken direct naar de webshop. Geen verborgen kosten, geen misleidende claims.",
            },
            {
              icon: (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#f97316" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" y1="8" x2="12" y2="12" />
                  <line x1="12" y1="16" x2="12.01" y2="16" />
                </svg>
              ),
              title: "Geen medisch advies",
              description:
                "SupScanner is informatief. Raadpleeg altijd een arts of specialist voordat je supplementen gebruikt.",
            },
          ].map((value) => (
            <div key={value.title} className="flex gap-4">
              <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-md bg-orange-500/10">
                {value.icon}
              </div>
              <div>
                <h3 className="mb-1 text-sm font-bold uppercase tracking-wider text-white">
                  {value.title}
                </h3>
                <p className="text-sm leading-relaxed text-neutral-500">
                  {value.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <div className="text-center">
        <p className="mb-4 text-neutral-500">
          Klaar om je ideale supplement te vinden?
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-md bg-orange-500 px-6 py-3 text-sm font-bold uppercase tracking-wider text-white transition-all hover:bg-orange-400"
        >
          Start met scannen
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
            <line x1="5" y1="12" x2="19" y2="12" />
            <polyline points="12 5 19 12 12 19" />
          </svg>
        </Link>
      </div>
    </div>
  );
}
