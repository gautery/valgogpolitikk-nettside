import { delingsStorrelse, delingsType, lagDelingsbilde } from "@/lib/delingsbilde";
import { lesKarusell } from "@/lib/karuseller";
import { lesSide, tilknyttetSide, type Side } from "@/lib/sider";

export const alt = "valg og politikk";
export const size = delingsStorrelse;
export const contentType = delingsType;

export default async function Bilde({ params }: { params: Promise<{ side: string }> }) {
  const { side } = await params;
  const k = lesKarusell(side);
  if (k) return lagDelingsbilde({ overlinje: "Karusell", tittel: k.tittel, undertekst: k.ingress, bilde: k.slides[0]?.bilde });
  const s = lesSide(side);
  return lagDelingsbilde({ tittel: s?.tittel ?? "valg og politikk", undertekst: s?.beskrivelse, punkter: s ? oversiktssaker(s) : undefined });
}

/**
 * Sakene på en oversiktsside: et vanlig toppfelt som følges rett av en saksliste uten egen overskrift
 * (samme regel som `Oversiktstopp` i Klosser.tsx). Utkast og saker uten lenke er ikke med.
 */
function oversiktssaker(s: Side): string[] {
  const [topp, liste] = s.seksjoner;
  if (topp?.type !== "toppfelt" || topp.farge === "rosa" || topp.bilde || topp.bokrygger) return [];
  if (liste?.type !== "saksliste" || liste.overskrift || liste.tekst || liste.merke) return [];
  return (liste.saker ?? []).flatMap((sak) => {
    const side = sak.lenke ? tilknyttetSide(sak.lenke) : null;
    if (!sak.lenke || side?.utkast) return [];
    const tittel = (sak.tittel || side?.tittel || "").trim();
    return tittel ? [tittel] : [];
  });
}
