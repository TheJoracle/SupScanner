# SupScanner

> **BELANGRIJK:** Dit bestand wordt na elke significante wijziging bijgewerkt. Lees dit eerst bij het starten van een nieuwe sessie.

## Project Overzicht
AI-gestuurde supplement zoeksite. Gebruiker voert een gezondheidsdoel in (bijv. "spierherstel"), AI retourneert de 3 beste supplementen met prijs, functie en kooplink. Informatief, geen medisch advies.

## Tech Stack
- **Framework:** Next.js 16 (App Router) + TypeScript
- **Styling:** Tailwind CSS 4, donker thema, gym/hyrox/crossfit uitstraling
- **Font:** Inter
- **Hosting (gepland):** Vercel
- **AI:** Groq API (Llama 3.3 70B) — gratis, via `GROQ_API_KEY` in `.env.local`
- **Productafbeeldingen:** Server-side scraping van bol.com zoekresultaten (media.s-bol.com)
- **Database:** Supabase (PostgreSQL) — contactberichten + zoek-cache
- **Affiliate:** Kooplinks als bol.com zoeklinks (specifiek op productnaam + merk), nog geen echte affiliate koppeling

## Projectstructuur
```
src/
├── app/
│   ├── layout.tsx              # Root layout, Inter font, dark theme
│   ├── page.tsx                # Homepage met hero + zoekbalk
│   ├── globals.css             # Globale styling + animaties
│   ├── api/search/route.ts     # GET /api/search?q=... endpoint (met Supabase cache)
│   │   api/contact/route.ts    # POST /api/contact — slaat berichten op in Supabase
│   ├── zoeken/page.tsx         # Resultatenpagina met productkaarten
│   └── contact/page.tsx        # Contactpagina met formulier
├── components/
│   ├── Header.tsx              # Vaste navigatie header (Home, Contact)
│   ├── Footer.tsx              # Footer met disclaimer + links naar contact
│   ├── SearchBar.tsx           # Zoekbalk + voorbeeldtags
│   ├── ProductCard.tsx         # Productkaart (afbeelding, prijs, voordelen, link)
│   └── Reviews.tsx             # Reviews/testimonials sectie (6 mock reviews)
├── public/
│   └── videos/
│       ├── hero-gym.mp4        # Battle ropes achtergrondvideo (hero)
│       └── hero-gym-2.mp4      # Cable fly video (visuele break sectie)
└── lib/
    ├── types.ts                # Supplement, SearchResult, SearchRequest
    ├── i18n.ts                 # Vertalingen (NL actief, uitbreidbaar)
    ├── ai.ts                   # Zoeklogica (Groq/Llama 3.3 API + bol.com image scraping)
    └── supabase.ts             # Supabase client (contactberichten + zoek-cache)
```

## Belangrijke beslissingen
- **Taal:** Nederlands, maar i18n-ready via `lib/i18n.ts` dictionary-patroon
- **Verdienmodel:** Start met affiliate links, model staat nog open
- **AI data:** Moet producten opzoeken bij echte aanbieders (correctheid is key)
- **Accounts:** Bol.com-stijl: optioneel, niet verplicht
- **Disclaimer:** Kleine footnote + disclaimer in footer (juridisch vereist in NL)
- **Budget:** Zo goedkoop mogelijk, schaalbaar naar betere API's later
- **Design:** Gym/hyrox/crossfit vibe — kracht uitstralen, bold typografie, uppercase headings

## Database (Supabase)
- **Project:** `ibstpfxtolcyzbwjerbt.supabase.co`
- **Tabellen:**
  - `contact_messages` — naam, email, bericht (met RLS: alleen insert voor anon)
  - `search_cache` — query + resultaten als JSONB (24 uur geldig, met RLS: select + insert voor anon)
- **Env vars:** `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` in `.env.local`

## Wat nog gebouwd moet worden
- Echte affiliate koppeling (Bol.com Partner API / Amazon) voor live prijzen en commissie
- Account systeem (optioneel inloggen, zoekgeschiedenis)
- Meertaligheid activeren (structuur staat klaar)
- Responsive finetuning mobiel
- Juridische pagina's (privacy, voorwaarden)
- E-mail notificatie bij nieuw contactbericht (bijv. Resend, SendGrid)

## Commands
```bash
cd supscanner-app
npm run dev    # Dev server (standaard port 3000)
npm run build  # Productie build
npm run lint   # ESLint
```

## Stijl richtlijnen
- Kleurenschema: bg `#0a0a0a`, accent `orange-500` (#f97316), tekst `white`/`neutral-400`
- Typografie: `font-black`, `uppercase`, `tracking-wider` voor headings
- Border radius: `rounded-md` / `rounded-lg` (hoekig, niet te rond)
- Borders: `border-white/10`, hover: `border-orange-500/30`
- Buttons: `bg-orange-500`, bold uppercase tekst
- Animaties: `fadeInUp` voor productkaarten, spin voor loading
- Productkaarten: oranje top-accent lijn bij hover
- Video achtergronden: hero sectie + visuele break halverwege de pagina, met donkere overlay (bg-black/70)
- Video's: gratis van Mixkit (Mixkit License), opgeslagen in public/videos/
