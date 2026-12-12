import { delingsStorrelse, delingsType, lagDelingsbilde, lagNyhetsbilde } from "@/lib/delingsbilde";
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
  const topp = s ? toppsak(s) : null;
  // Nyhetsside: delingsbildet ligner toppsaken, med bildet og påstanden.
  if (s && topp) return lagNyhetsbilde({ sidetittel: s.tittel, tittel: topp.tittel, bilde: topp.bilde, fokus: topp.fokus });
  return lagDelingsbilde({ tittel: s?.tittel ?? "valg og politikk", undertekst: s?.beskrivelse, punkter: s ? oversiktssaker(s) : undefined });
}

/**
 * Sakene på en oversiktsside: et vanlig toppfelt som følges rett av en saksliste uten egen overskrift
 * (samme regel som `Oversiktstopp` i Klosser.tsx). Utkast og saker uten lenke er ikke med.
 */
function publiserteSaker(s: Side) {
  const [topp, liste] = s.seksjoner;
  if (topp?.type !== "toppfelt" || topp.farge === "rosa" || topp.bilde || topp.bokrygger) return [];
  if (liste?.type !== "saksliste" || liste.overskrift || liste.tekst || liste.merke) return [];
  return (liste.saker ?? []).flatMap((sak) => {
    const side = sak.lenke ? tilknyttetSide(sak.lenke) : null;
    if (!sak.lenke || side?.utkast) return [];
    const tittel = (sak.tittel || side?.tittel || "").trim();
    return tittel ? [{ tittel, bilde: sak.bilde, fokus: sak.bildeFokus }] : [];
  });
}

function oversiktssaker(s: Side): string[] {
  return publiserteSaker(s).map((sak) => sak.tittel);
}

/** Første sak på en nyhetsside (oversikt der sakene har bilder), hvis den har bilde. */
function toppsak(s: Side) {
  const [forste] = publiserteSaker(s);
  return forste?.bilde ? { tittel: forste.tittel, bilde: forste.bilde, fokus: forste.fokus } : null;
}
