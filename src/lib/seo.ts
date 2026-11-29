import type { Metadata, ResolvingMetadata } from "next";
import { SKJULT_FOR_SOK } from "@/lib/utkast";

// Det søkemotorer og delingskort leser om en side: tittel, beskrivelse, sidens ene riktige
// adresse (canonical) og strukturerte data. Alle sider henter metadataene sine herfra, så
// delingskortet alltid viser sidens egen tittel og ikke bare navnet på nettstedet.

export const NETTSTED = "https://www.valgogpolitikk.no";
export const NAVN = "valg og politikk";

type SideMeta = {
  /** Sidens tittel uten «— valg og politikk». */
  tittel: string;
  beskrivelse?: string;
  /** Adressen uten domene, f.eks. «/om». */
  sti: string;
  /** Utkast og andre sider som ikke skal i søkemotorene. */
  skjult?: boolean;
  /** Artikler (leksjoner, kommentarer, gjennomganger) i stedet for oversiktssider. */
  artikkel?: boolean;
  /** Publiseringsdato som ÅÅÅÅ-MM-DD, når den er kjent. */
  publisert?: string;
};

export function sideMeta({ tittel, beskrivelse, sti, skjult, artikkel, publisert }: SideMeta): Metadata {
  const b = beskrivelse?.trim() || undefined;
  const felles = { title: tittel, description: b, url: sti, siteName: NAVN, locale: "nb_NO" };
  return {
    title: `${tittel} — ${NAVN}`,
    description: b,
    alternates: { canonical: sti },
    openGraph: artikkel
      ? { ...felles, type: "article", ...(publisert ? { publishedTime: publisert } : {}) }
      : { ...felles, type: "website" },
    robots: skjult ? SKJULT_FOR_SOK : undefined,
  };
}

/**
 * For sider uten eget delingsbilde (opengraph-image.tsx i samme mappe). Når en side setter sitt eget delingskort,
 * mister den ellers bildet den arvet fra siden over. Her tas bildet med videre.
 */
export async function sideMetaMedArvetBilde(inn: SideMeta, forelder: ResolvingMetadata): Promise<Metadata> {
  const meta = sideMeta(inn);
  const bilder = (await forelder).openGraph?.images;
  return bilder?.length ? { ...meta, openGraph: { ...meta.openGraph, images: bilder } } : meta;
}

const MAANEDER = ["januar", "februar", "mars", "april", "mai", "juni", "juli", "august", "september", "oktober", "november", "desember"];

/** «Kommentar, 29. november 2026» → «2026-11-29». Gir undefined når teksten ikke har en hel dato. */
export function norskDato(tekst?: string): string | undefined {
  const m = (tekst ?? "").toLowerCase().match(/(\d{1,2})\.\s*([a-zæøå]+)\s+(\d{4})/);
  if (!m) return undefined;
  const maaned = MAANEDER.indexOf(m[2]) + 1;
  const dag = Number(m[1]);
  if (!maaned || dag < 1 || dag > 31) return undefined;
  return `${m[3]}-${String(maaned).padStart(2, "0")}-${String(dag).padStart(2, "0")}`;
}

// ── Strukturerte data (schema.org), se src/components/StrukturerteData.tsx ──

const UTGIVER = { "@type": "Organization", name: NAVN, url: NETTSTED };

/** Forsiden: nettstedets navn, og kontoene i sosiale medier som hører til det. */
export function nettstedData(beskrivelse: string, kontoer: string[]) {
  return [
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: NAVN,
      alternateName: "valgogpolitikk",
      url: NETTSTED,
      description: beskrivelse,
      inLanguage: "nb",
    },
    {
      "@context": "https://schema.org",
      ...UTGIVER,
      logo: `${NETTSTED}/bilder/logo.png`,
      ...(kontoer.length ? { sameAs: kontoer } : {}),
    },
  ];
}

/** En artikkel. Avsenderen er nettstedet, ikke en navngitt person. */
export function artikkelData({ tittel, beskrivelse, sti, publisert }: { tittel: string; beskrivelse?: string; sti: string; publisert?: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: tittel,
    ...(beskrivelse?.trim() ? { description: beskrivelse.trim() } : {}),
    ...(publisert ? { datePublished: publisert } : {}),
    inLanguage: "nb",
    mainEntityOfPage: `${NETTSTED}${sti}`,
    author: UTGIVER,
    publisher: UTGIVER,
  };
}

/** Stien fra forsiden og ned til siden, f.eks. Forsiden › Grunnkurs i ulikhet › leksjonen. */
export function brodsmuleData(ledd: { navn: string; sti: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: ledd.map((l, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: l.navn,
      item: `${NETTSTED}${l.sti === "/" ? "" : l.sti}`,
    })),
  };
}
