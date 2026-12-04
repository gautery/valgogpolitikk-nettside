import type { MetadataRoute } from "next";
import { lesBudsjettavtalen } from "@/lib/budsjettavtalen";
import { hentAlleKaruseller } from "@/lib/karuseller";
import { datoFelt } from "@/lib/seo";
import { hentAlleSider } from "@/lib/sider";
import { hentAlleSkraablikk } from "@/lib/skraablikk";
import { hentAlleTema } from "@/lib/tema";
import { UTKAST } from "@/lib/utkast";

// Nettstedskartet til søkemotorene. Bare sider som ikke er utkast står her,
// så en side kommer med av seg selv når «Utkast» fjernes i Pages CMS.
// Eksempelinnleggene under /analyser er holdt utenfor.

const ADRESSE = "https://www.valgogpolitikk.no";

// Sider som er publisert, men ikke er noe å lande på fra et søk. Quizen og feiringen etter kurset gir
// bare mening for den som har lest leksjonene. Siden kan fortsatt finnes og åpnes, den løftes bare ikke fram.
const UTENFOR_KARTET = new Set(["grunnkurset-fullfort"]);

export default function sitemap(): MetadataRoute.Sitemap {
  const karuseller = hentAlleKaruseller().filter((k) => !k.utkast);
  const skraablikk = hentAlleSkraablikk().filter((s) => !s.utkast);
  const stier = [
    "/",
    ...(UTKAST.kilder ? [] : ["/kilder"]),
    ...hentAlleSider().filter((s) => !s.utkast && !UTENFOR_KARTET.has(s.slug)).map((s) => `/${s.slug}`),
    ...(karuseller.length || skraablikk.length ? ["/karuseller"] : []),
    ...karuseller.map((k) => `/${k.slug}`),
    ...skraablikk.map((s) => `/skraablikk/${s.slug}`),
    ...hentAlleTema().filter((t) => !t.utkast).map((t) => `/tema/${t.slug}`),
    ...(UTKAST.trappa ? [] : ["/trappa"]),
    ...(UTKAST.statsbudsjett ? [] : ["/statsbudsjett"]),
    ...(UTKAST.budsjettavtalen ? [] : ["/statsbudsjett/partiene/avtalen"]),
    ...(UTKAST.mdg ? [] : ["/statsbudsjett/partiene/avtalen/mdg"]),
  ];
  // «Sist endret» tas bare med for sider der datoen er satt for hånd i Pages CMS («Sist oppdatert»).
  // Den kan ikke leses fra git hos Vercel, og Google ser bort fra datoer som ikke stemmer.
  const oppdatert = new Map<string, string>();
  for (const s of hentAlleSider()) if (s.oppdatert) oppdatert.set(`/${s.slug}`, s.oppdatert);
  const avtalen = datoFelt(lesBudsjettavtalen().topp.oppdatert);
  if (avtalen) oppdatert.set("/statsbudsjett/partiene/avtalen", avtalen);

  return [...new Set(stier)].map((sti) => ({
    url: `${ADRESSE}${sti === "/" ? "" : sti}`,
    ...(oppdatert.has(sti) ? { lastModified: oppdatert.get(sti) } : {}),
  }));
}
