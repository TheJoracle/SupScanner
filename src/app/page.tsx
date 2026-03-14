import SearchBar from "@/components/SearchBar";
import Reviews from "@/components/Reviews";
import { getDictionary } from "@/lib/i18n";

export default function Home() {
  const t = getDictionary("nl");

  return (
    <div className="flex flex-col">
      {/* Hero Section with Video Background */}
      <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6">
        {/* Background Video */}
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 h-full w-full object-cover"
        >
          <source src="/videos/hero-gym.mp4" type="video/mp4" />
        </video>

        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/70" />

        {/* Bottom gradient fade to page background */}
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#0a0a0a] to-transparent" />

        <div className="relative z-10 flex flex-col items-center text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-md border border-orange-500/30 bg-orange-500/10 px-4 py-1.5 backdrop-blur-sm">
            <div className="h-1.5 w-1.5 rounded-full bg-orange-400" />
            <span className="text-xs font-bold uppercase tracking-wider text-orange-400">
              Vind de beste supplementen
            </span>
          </div>

          <h1 className="mb-4 max-w-4xl text-5xl font-black uppercase tracking-tight text-white drop-shadow-lg md:text-7xl">
            {t.site.tagline}
          </h1>
          <p className="mb-10 max-w-xl text-lg text-neutral-300 drop-shadow-md">
            {t.site.description}
          </p>

          <SearchBar />
        </div>
      </section>

      {/* Hoe bestel je */}
      <section className="relative border-t border-white/5 px-6 py-24">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-12 text-center text-2xl font-bold uppercase tracking-wider text-white">
            Zo eenvoudig werkt het
          </h2>
          <div className="grid gap-8 md:grid-cols-3">
            {[
              {
                step: "01",
                title: "Zoek op doel",
                desc: "Typ in wat je wilt bereiken — meer kracht, sneller herstel, betere focus — en wij doen de rest.",
              },
              {
                step: "02",
                title: "Vergelijk aanbevelingen",
                desc: "Bekijk de top 3 supplementen die bij jouw doel passen. Met prijzen, voordelen en reviews.",
              },
              {
                step: "03",
                title: "Bestel direct",
                desc: "Klik door naar de aanbieder en bestel het supplement van jouw keuze. Snel en zonder omwegen.",
              },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-md bg-orange-500/10 text-sm font-black text-orange-400">
                  {item.step}
                </div>
                <h3 className="mb-2 font-bold uppercase tracking-wide text-white">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-neutral-500">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Visual break — second video */}
      <section className="relative h-[50vh] overflow-hidden">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 h-full w-full object-cover"
        >
          <source src="/videos/hero-gym-2.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-black/60" />
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#0a0a0a] to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#0a0a0a] to-transparent" />

        <div className="relative z-10 flex h-full flex-col items-center justify-center text-center">
          <h2 className="text-3xl font-black uppercase tracking-wider text-white drop-shadow-lg md:text-5xl">
            Push your limits
          </h2>
          <p className="mt-3 text-lg text-neutral-300 drop-shadow-md">
            De juiste supplementen voor elk doel
          </p>
        </div>
      </section>

      {/* Reviews */}
      <Reviews />
    </div>
  );
}
