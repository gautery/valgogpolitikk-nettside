// Påmelding til nyhetsbrevet på Beehiiv.
// Krever to miljøvariabler i Vercel (Settings → Environment Variables):
//   BEEHIIV_API_KEY         – API-nøkkel fra Beehiiv (Settings → API)
//   BEEHIIV_PUBLICATION_ID  – starter med «pub_», står på samme side i Beehiiv

import { kildeFraHenvisning, type Besokskilde } from "@/lib/besokskilde";

// Slik vises kilden i Beehiiv (abonnentlista og «Acquisition source»): «api: KILDE / SIDE»
//   KILDE = hvor besøket kom fra: merket lenke (valgogpolitikk.no/ig → instagram), ellers nettstedet
//           leseren kom fra (facebook, google …), ellers «direkte» (ingen henvisning, f.eks. skrevet inn
//           eller åpnet fra en app som skjuler hvor trafikken kommer fra)
//   SIDE  = siden leseren meldte seg på fra, f.eks. «myter/finland» eller «forside»
// Hele nettadressen leseren kom fra lagres som «Referring site» på abonnenten.
function sideNavn(sti?: string): string {
  const s = (sti ?? "").replace(/^\/+|\/+$/g, "");
  return s || "forside";
}

export async function subscribeToNewsletter(
  email: string,
  opphav: { side?: string; besok?: Besokskilde } = {}
): Promise<{ ok: boolean; error?: string; beehiiv?: number; ugyldigAdresse?: boolean }> {
  const besok = opphav.besok ?? {};
  const kilde = besok.utm_source || kildeFraHenvisning(besok.henvisning) || "direkte";
  const apiKey = process.env.BEEHIIV_API_KEY;
  const publicationId = process.env.BEEHIIV_PUBLICATION_ID;

  if (!apiKey || !publicationId) {
    return { ok: false, error: "Nyhetsbrevet er ikke koblet til ennå." };
  }

  const res = await fetch(
    `https://api.beehiiv.com/v2/publications/${publicationId}/subscriptions`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email,
        reactivate_existing: false,
        send_welcome_email: true,
        utm_source: kilde,
        utm_medium: besok.utm_medium || "nettside",
        utm_campaign: sideNavn(opphav.side),
        referring_site: besok.henvisning || "valgogpolitikk.no",
      }),
    }
  );

  if (res.ok) {
    return { ok: true };
  }

  // Beehiiv sa nei. Statuskoden sendes med i svaret og skrives i Vercel-loggen, så feilen kan finnes:
  // 401 = feil API-nøkkel, 403 = nøkkelen eller abonnementet har ikke tilgang, 404 = feil publikasjons-ID,
  // 400 = Beehiiv godtok ikke adressen. Svaret fra Beehiiv inneholder ikke nøkkelen.
  const svar = await res.text().catch(() => "");
  // Beehiiv sjekker adressen selv og svarer 422 med koden EMAIL_INVALID når den ikke finnes eller er feil skrevet.
  if (svar.includes("EMAIL_INVALID")) {
    return {
      ok: false,
      error: "E-postadressen ser ikke ut til å være gyldig. Sjekk at den er riktig skrevet.",
      beehiiv: res.status,
      ugyldigAdresse: true,
    };
  }
  console.error("Beehiiv svarte", res.status, svar.slice(0, 500));
  return { ok: false, error: "Noe gikk galt. Prøv igjen senere.", beehiiv: res.status };
}
