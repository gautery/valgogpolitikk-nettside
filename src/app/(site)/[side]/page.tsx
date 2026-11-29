import type { Metadata } from "next";
import { notFound } from "next/navigation";
import KarusellSide from "@/components/KarusellSide";
import KommentarSide, { passerSomKommentar } from "@/components/KommentarSide";
import Klosser from "@/components/klosser/Klosser";
import StrukturerteData from "@/components/StrukturerteData";
import { hentAlleKaruseller, lesKarusell } from "@/lib/karuseller";
import { artikkelData, brodsmuleData, norskDato, sideMeta } from "@/lib/seo";
import { forelderSide, hentAlleSider, lesSide, overlinje, type Side as SideType } from "@/lib/sider";

// Sider på toppnivå: valgogpolitikk.no/<adresse>.
// Adressen er enten en karusellside (content/karuseller) eller en side bygd av
// byggeklosser (content/sider). Karusellsider vinner hvis begge finnes.
// Bare adresser som finnes i filene blir sider; alt annet gir 404.
export const dynamicParams = false;
export const revalidate = 3600;

// Adresser som allerede brukes av faste sider.
const OPPTATT = new Set(["kilder", "innlegg", "tema", "kommer-snart", "kontrollsenter", "klosser", "api", "bilder", "skraablikk", "statsbudsjett", "trappa", "analyser", "karuseller"]);

export function generateStaticParams() {
  const slugs = new Set([
    ...hentAlleKaruseller().map((k) => k.slug),
    ...hentAlleSider().map((s) => s.slug),
  ]);
  return [...slugs].filter((s) => !OPPTATT.has(s)).map((side) => ({ side }));
}

// En side regnes som artikkel når den er en kommentar, eller hører inn under en annen side (en leksjon i kurset)
// og begynner med et vanlig toppfelt. Oversiktssider, Om og feiringen er ikke artikler.
function erArtikkel(s: SideType) {
  return s.mal === "kommentar" || (s.seksjoner[0]?.type === "toppfelt" && forelderSide(s) !== null);
}

export async function generateMetadata({ params }: { params: Promise<{ side: string }> }): Promise<Metadata> {
  const { side } = await params;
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
            { navn: forelder.tittel, sti: `/${forelder.slug}` },
            { navn: s.tittel, sti },
          ]),
        ]
      : []),
    ...(erArtikkel(s) ? [artikkelData({ tittel: s.tittel, beskrivelse: s.beskrivelse, sti, publisert: norskDato(overlinje(s)), oppdatert: s.oppdatert })] : []),
  ];
}

export default async function Side({ params }: { params: Promise<{ side: string }> }) {
  const { side } = await params;
  const k = lesKarusell(side);
  if (k) return <KarusellSide k={k} />;

  const s = lesSide(side);
  if (!s) notFound();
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
      {passerSomKommentar(s) ? <KommentarSide s={s} /> : <Klosser seksjoner={s.seksjoner} ktx={{ utkastSide: s.utkast, oppdatert: s.oppdatert }} />}
    </>
  );
}
