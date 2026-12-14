import { NextRequest, NextResponse } from "next/server";
import { subscribeToNewsletter } from "@/lib/beehiiv";
import type { Besokskilde } from "@/lib/besokskilde";

// Bare korte tekster slipper gjennom til Beehiiv.
function tekst(v: unknown, maks: number): string | undefined {
  return typeof v === "string" && v.trim() ? v.trim().slice(0, maks) : undefined;
}

export async function POST(req: NextRequest) {
  try {
    const { email, side, kilde } = await req.json();

    if (!email || !email.includes("@")) {
      return NextResponse.json(
        { ok: false, error: "Ugyldig e-postadresse." },
        { status: 400 }
      );
    }

    const k = (kilde && typeof kilde === "object" ? kilde : {}) as Record<string, unknown>;
    const besok: Besokskilde = {
      utm_source: tekst(k.utm_source, 100),
      utm_medium: tekst(k.utm_medium, 100),
      utm_campaign: tekst(k.utm_campaign, 100),
      henvisning: tekst(k.henvisning, 300),
      landingsside: tekst(k.landingsside, 200),
    };

    const result = await subscribeToNewsletter(email, { side: tekst(side, 200), besok });
    return NextResponse.json(result, { status: result.ok ? 200 : result.ugyldigAdresse ? 400 : 500 });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Noe gikk galt." },
      { status: 500 }
    );
  }
}
