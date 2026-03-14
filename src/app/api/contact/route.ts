import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, message } = body;

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Alle velden zijn verplicht" },
        { status: 400 },
      );
    }

    const { error } = await supabase
      .from("contact_messages")
      .insert({ name, email, message });

    if (error) {
      console.error("Supabase insert error:", error);
      return NextResponse.json(
        { error: "Bericht kon niet worden opgeslagen" },
        { status: 500 },
      );
    }

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: "Er ging iets mis" },
      { status: 500 },
    );
  }
}
