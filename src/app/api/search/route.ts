import { NextRequest, NextResponse } from "next/server";
import { searchSupplements } from "@/lib/ai";
import { supabase } from "@/lib/supabase";

const CACHE_MAX_AGE_HOURS = 24;

export async function GET(request: NextRequest) {
  const query = request.nextUrl.searchParams.get("q");

  if (!query || !query.trim()) {
    return NextResponse.json(
      { error: "Zoekopdracht is verplicht" },
      { status: 400 },
    );
  }

  const normalizedQuery = query.trim().toLowerCase();

  // Check cache first
  try {
    const cutoff = new Date(
      Date.now() - CACHE_MAX_AGE_HOURS * 60 * 60 * 1000,
    ).toISOString();

    const { data: cached } = await supabase
      .from("search_cache")
      .select("results")
      .eq("query", normalizedQuery)
      .gte("created_at", cutoff)
      .order("created_at", { ascending: false })
      .limit(1)
      .single();

    if (cached?.results) {
      return NextResponse.json(cached.results);
    }
  } catch {
    // Cache miss or error — proceed with fresh search
  }

  // Fresh search via Groq
  const result = await searchSupplements(query.trim());

  // Store in cache (non-blocking, don't await)
  if (result.supplements.length > 0) {
    supabase
      .from("search_cache")
      .insert({ query: normalizedQuery, results: result })
      .then(({ error }) => {
        if (error) console.error("Cache insert error:", error);
      });
  }

  return NextResponse.json(result);
}
