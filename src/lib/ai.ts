import { SearchResult, Supplement } from "./types";

const GROQ_API_URL = "https://api.groq.com/openai/v1/chat/completions";

const SYSTEM_PROMPT = `Je bent een supplement-expert. De gebruiker geeft een gezondheidsdoel op en jij geeft exact 3 supplementen terug die daar het beste bij passen.

BELANGRIJK:
- Geef alleen supplementen die daadwerkelijk bestaan en verkrijgbaar zijn in Nederland via bol.com of andere grote webshops
- Gebruik de EXACTE productnaam zoals die op de verpakking staat (bijv. "Optimum Nutrition Gold Standard 100% Whey 908g" in plaats van "Whey Protein")
- Geef de officiële merknaam (bijv. "Optimum Nutrition", "Body & Fit", "NOW Foods", "Jarrow Formulas")
- Geef realistische prijzen in euro's — typische ranges: whey protein 25-45 euro, creatine 15-30 euro, vitamines 8-20 euro, omega-3 12-25 euro
- Beschrijf kort en helder waarom dit supplement bij het doel past
- Geef 3 concrete voordelen per supplement
- Antwoord ALLEEN met geldige JSON, geen andere tekst

Antwoord in dit exacte JSON-formaat:
[
  {
    "name": "Exacte productnaam met inhoud/dosering",
    "brand": "Officiële merknaam",
    "description": "Korte beschrijving waarom dit supplement past bij het doel (max 2 zinnen)",
    "benefits": ["Voordeel 1", "Voordeel 2", "Voordeel 3"],
    "price": "29,95",
    "rating": 4.5
  }
]`;

function buildBolComUrl(productName: string, brand: string): string {
  // Use exact product name for more specific search results
  const query = encodeURIComponent(`${brand} ${productName} supplement`);
  return `https://www.bol.com/nl/nl/s/?searchtext=${query}`;
}

async function fetchBolComImage(
  productName: string,
  brand: string,
): Promise<string | undefined> {
  try {
    const searchQuery = encodeURIComponent(`${brand} ${productName}`);
    const url = `https://www.bol.com/nl/nl/s/?searchtext=${searchQuery}`;

    const response = await fetch(url, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
        Accept:
          "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
        "Accept-Language": "nl-NL,nl;q=0.9",
      },
      signal: AbortSignal.timeout(5000),
    });

    if (!response.ok) return undefined;

    const html = await response.text();

    // Extract first product image from search results
    const imgMatch = html.match(
      /https:\/\/media\.s-bol\.com\/[A-Za-z0-9\/]+\.(jpg|png|webp)/,
    );
    return imgMatch ? imgMatch[0] : undefined;
  } catch {
    return undefined;
  }
}

export async function searchSupplements(
  query: string,
): Promise<SearchResult> {
  try {
    const response = await fetch(GROQ_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
      },
      body: JSON.stringify({
        model: "llama-3.3-70b-versatile",
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          { role: "user", content: `Doel van de gebruiker: "${query}"` },
        ],
        temperature: 0.7,
        max_tokens: 1024,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Groq API error ${response.status}: ${errorText}`);
    }

    const data = await response.json();
    const responseText = data.choices?.[0]?.message?.content || "";

    // Extract JSON from response (handle markdown code blocks)
    const jsonMatch = responseText.match(/\[[\s\S]*\]/);
    if (!jsonMatch) {
      throw new Error("Geen geldige JSON ontvangen");
    }

    const parsed = JSON.parse(jsonMatch[0]) as Array<{
      name: string;
      brand: string;
      description: string;
      benefits: string[];
      price: string;
      rating?: number;
    }>;

    const items = parsed.slice(0, 3);

    // Fetch product images in parallel
    const images = await Promise.all(
      items.map((item) => fetchBolComImage(item.name, item.brand)),
    );

    const supplements: Supplement[] = items.map((item, index) => ({
      id: String(index + 1),
      name: item.name,
      brand: item.brand,
      description: item.description,
      benefits: item.benefits.slice(0, 3),
      price: item.price,
      currency: "EUR",
      url: buildBolComUrl(item.name, item.brand),
      imageUrl: images[index],
      rating: item.rating || 4.5,
      source: "bol.com",
    }));

    return {
      query,
      supplements,
      disclaimer:
        "Deze informatie is uitsluitend bedoeld ter informatie en vormt geen medisch advies. Raadpleeg altijd een arts of specialist voordat je supplementen gebruikt. Prijzen zijn indicatief en kunnen afwijken.",
    };
  } catch (error) {
    console.error("Search API error:", error);

    return {
      query,
      supplements: [],
      disclaimer:
        "Er is iets misgegaan bij het ophalen van resultaten. Probeer het opnieuw.",
    };
  }
}
