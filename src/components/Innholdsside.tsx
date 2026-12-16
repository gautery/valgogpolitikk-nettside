import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Del from "@/components/Del";
import KarusellSide from "@/components/KarusellSide";
import KommentarSide, { passerSomKommentar } from "@/components/KommentarSide";
import Klosser from "@/components/klosser/Klosser";
import NesteSak from "@/components/NesteSak";
import StrukturerteData from "@/components/StrukturerteData";
import { hentAlleKaruseller, lesKarusell } from "@/lib/karuseller";
import { artikkelData, brodsmuleData, NETTSTED, norskDato, sideMeta } from "@/lib/seo";
import { forelderSide, hentAlleSider, lesForside, lesSide, overlinje, sakrekke, type Side as SideType } from "@/lib/sider";

// Visningen av sider med adresse fra innholdet: valgogpolitikk.no/<adresse> (app/(site)/[side]) og
// valgogpolitikk.no/<gruppe>/<sak> (app/(site)/[side]/[sak]). Adressen er enten en karusellside (content/karuseller)
// eller en side bygd av byggeklosser (content/sider, der mapper gir gruppe/sak, se src/lib/sider.ts).
// Karusellsider vinner hvis begge finnes. Faste sider (/tema, /statsbudsjett …) går foran.

// Adresser som allerede brukes av faste sider.
export const OPPTATT = new Set(["kilder", "innlegg", "tema", "kommer-snart", "kontrollsenter", "klosser", "api", "bilder", "skraablikk", "statsbudsjett", "trappa", "analyser", "karuseller", "budsjett", "kurs", "ig", "tt", "fb"]);

/** Alle adresser fra innholdet, som «om», «frp» og «frp/bompenger». Faste sider (OPPTATT) er tatt ut. */
export function innholdsAdresser(): string[] {
  const slugs = new Set([
    ...hentAlleKaruseller().map((k) => k.slug),
    ...hentAlleSider().map((s) => s.slug),
  ]);
  return [...slugs].filter((s) => !OPPTATT.has(s.split("/")[0]));
}

// En side regnes som artikkel når den er en kommentar, eller hører inn under en annen side (en leksjon i kurset)
// og begynner med et vanlig toppfelt. Oversiktssider, Om og feiringen er ikke artikler.
function erArtikkel(s: SideType) {
  return s.mal === "kommentar" || (s.seksjoner[0]?.type === "toppfelt" && forelderSide(s) !== null);
}

// Påmelding til nyhetsbrevet står nederst på alle artikkelsider: sider som begynner med et toppfelt med en linje over
// tittelen («Myter om norsk politikk», «Grunnkurs …, leksjon 1 av 8», «Spørsmål og svar»). Oversiktssider har ingen
// slik linje eller har en saksliste, og får den ikke. Har siden alt en egen påmelding eller en oppfordring om å ta
// kontakt, legges det ikke til en til. Teksten er den som står i nyhetsbrev-klossen på forsiden, så den endres ett sted.
// Har oversiktssiden over (f.eks. «Myter om norsk politikk») sin egen nyhetsbrev-kloss, brukes teksten derfra i stedet.
// Kommentarsider har samme påmelding fra KommentarSide.
const UTEN_NYHETSBREV = new Set(["saksliste", "samarbeid", "nyhetsbrev", "feiring", "fremhevet"]);
function nyhetsbrevNederst(s: SideType) {
  const artikkel = s.seksjoner[0]?.type === "toppfelt" && overlinje(s) !== "" && !s.seksjoner.some((k) => UTEN_NYHETSBREV.has(k.type));
  if (!artikkel) return [];
  const fraForelder = (forelderSide(s)?.seksjoner ?? []).filter((k) => k.type === "nyhetsbrev").slice(0, 1);
  if (fraForelder.length > 0) return fraForelder;
  return lesForside()
    .seksjoner.filter((k) => k.type === "nyhetsbrev")
    .slice(0, 1);
}

export function innholdsMeta(side: string): Metadata {
  const k = lesKarusell(side);
  if (k) return sideMeta({ tittel: k.tittel, beskrivelse: k.ingress, sti: `/${side}`, skjult: k.utkast, artikkel: true });
  const s = lesSide(side);
  if (!s) return {};
  return sideMeta({
    tittel: s.tittel,
    beskrivelse: s.beskrivelse,
    sti: `/${side}`,
    skjult: s.utkast,
    artikkel: erArtikkel(s),
    publisert: norskDato(overlinje(s)),
    oppdatert: s.oppdatert,
  });
}

// Strukturerte data til søkemotorene: stien fra forsiden, og for artikler tittel, beskrivelse og dato.
function strukturert(s: SideType) {
  const sti = `/${s.slug}`;
  const forelder = forelderSide(s);
  return [
    ...(forelder
      ? [
          brodsmuleData([
            { navn: "Forsiden", sti: "/" },
            { navn: forelder.kortnavn || forelder.tittel, sti: `/${forelder.slug}` },
            { navn: s.tittel, sti },
          ]),
        ]
      : []),
    ...(erArtikkel(s) ? [artikkelData({ tittel: s.tittel, beskrivelse: s.beskrivelse, sti, publisert: norskDato(overlinje(s)), oppdatert: s.oppdatert })] : []),
  ];
}

export function Innholdsside({ side }: { side: string }) {
  const k = lesKarusell(side);
  if (k) return <KarusellSide k={k} />;

  const s = lesSide(side);
  if (!s) notFound();
  // Utkast får ingen «Del»-knapp.
  const del = s.utkast ? undefined : { tittel: s.tittel, lenke: `${NETTSTED}/${s.slug}` };
  const kommentar = passerSomKommentar(s);
  const nyhetsbrev = kommentar ? [] : nyhetsbrevNederst(s);
  // «Neste myte», «Neste sak» og «Forrige sak»: lenker til sakene ved siden av i lista på oversiktssiden. Slutter siden
  // med en knapp tilbake til oversikten, står lenkene rett over knappen. Ellers står de etter innholdet.
  const rekke = kommentar ? null : sakrekke(s);
  // Linja over tittelen («Myter om norsk politikk») lenker tilbake til oversiktssiden siden hører til.
  const forelder = forelderSide(s);
  const linje = overlinje(s).toLowerCase();
  const navn = forelder ? [forelder.tittel, forelder.kortnavn].find((n) => n?.trim() && linje.startsWith(n.trim().toLowerCase())) : undefined;
  const oversikt = forelder && navn ? { sti: `/${forelder.slug}`, tegn: navn.trim().length } : undefined;
  const siste = s.seksjoner.at(-1);
  const tilbakeknapp = rekke && siste?.type === "knapp" && (siste.lenke ?? "").trim().replace(/\/$/, "") === rekke.oversikt ? siste : null;
  const innhold = tilbakeknapp ? s.seksjoner.slice(0, -1) : s.seksjoner;
  return (
    <>
      {!s.utkast && <StrukturerteData data={strukturert(s)} />}
      {s.utkast && (
        <div className="border-b border-amber-300 bg-amber-50 px-6 py-3">
          <p className="mx-auto max-w-[1100px] text-[13px] text-amber-900">
            <strong>Utkast.</strong> Siden er ikke ferdig og vises ikke i søkemotorer.
          </p>
        </div>
      )}
      {kommentar ? <KommentarSide s={s} del={del} /> : <Klosser seksjoner={innhold} ktx={{ utkastSide: s.utkast, oppdatert: s.oppdatert, del, oversikt }} />}
      {rekke && <NesteSak rekke={rekke} />}
      {tilbakeknapp && <Klosser seksjoner={[tilbakeknapp]} />}
      {nyhetsbrev.length > 0 && <Klosser seksjoner={nyhetsbrev} />}
      {del && erArtikkel(s) && !kommentar && (
        <div className="border-t border-black bg-white px-6 py-10 md:py-12">
          <div className="mx-auto max-w-[1100px]">
            <h2 className="mb-4 font-display text-[24px] leading-[1.1] text-black">Del denne sida</h2>
            <Del tittel={del.tittel} lenke={del.lenke} sted="bunn" apen />
          </div>
        </div>
      )}
    </>
  );
}
