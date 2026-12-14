// Hvor kom leseren fra? Brukes for å vise kilden til nye abonnenter i Beehiiv.
// Komponenten Besokskilde lagrer dette én gang per besøk (første side leseren lander på),
// og påmeldingsskjemaet sender det med når noen melder seg på.

export type Besokskilde = {
  utm_source?: string; // fra merkede lenker, f.eks. valgogpolitikk.no/ig → «instagram»
  utm_medium?: string; // f.eks. «bio»
  utm_campaign?: string;
  henvisning?: string; // nettstedet leseren kom fra (document.referrer), hvis det var et annet nettsted
  landingsside?: string; // første side i besøket
};

export const NOKKEL = "vop_besokskilde";

export function lesBesokskilde(): Besokskilde {
  try {
    const raa = sessionStorage.getItem(NOKKEL);
    return raa ? (JSON.parse(raa) as Besokskilde) : {};
  } catch {
    return {};
  }
}

// Gjør et nettsted om til et kort, lesbart kildenavn: l.facebook.com → «facebook».
export function kildeFraHenvisning(henvisning?: string): string | undefined {
  if (!henvisning) return undefined;
  let vert: string;
  try {
    vert = new URL(henvisning).hostname.toLowerCase().replace(/^www\./, "");
  } catch {
    return undefined;
  }
  const kjente: [RegExp, string][] = [
    [/(^|\.)(facebook\.com|fb\.com|fb\.me)$/, "facebook"],
    [/(^|\.)(instagram\.com)$/, "instagram"],
    [/(^|\.)(tiktok\.com)$/, "tiktok"],
    [/(^|\.)(threads\.net|threads\.com)$/, "threads"],
    [/(^|\.)(t\.co|x\.com|twitter\.com)$/, "x"],
    [/(^|\.)(linkedin\.com|lnkd\.in)$/, "linkedin"],
    [/(^|\.)(bsky\.app)$/, "bluesky"],
    [/(^|\.)(reddit\.com)$/, "reddit"],
    [/(^|\.)(beehiiv\.com)$/, "nyhetsbrevet"],
    [/(^|\.)google\./, "google"],
    [/(^|\.)bing\.com$/, "bing"],
    [/(^|\.)duckduckgo\.com$/, "duckduckgo"],
    [/(^|\.)(proton\.me|mail\.google\.com|outlook\.)/, "e-post"],
  ];
  for (const [monster, navn] of kjente) if (monster.test(vert)) return navn;
  return vert;
}
