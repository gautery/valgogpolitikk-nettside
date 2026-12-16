import fs from "fs";
import path from "path";
import matter from "gray-matter";
import type { Kloss } from "@/lib/klosser";
import { datoFelt } from "@/lib/seo";

// Sider bygd av byggeklosser. Forsiden ligger i content/forside.md, andre sider i content/sider. Alt redigeres i
// Pages CMS. Sider som hører sammen, ligger i en mappe, og mappa er første del av adressen:
//   content/sider/om.md               → valgogpolitikk.no/om
//   content/sider/frp/index.md        → valgogpolitikk.no/frp            (oversiktssiden for gruppa)
//   content/sider/frp/bompenger.md    → valgogpolitikk.no/frp/bompenger
// Gamle adresser fra før sidene ble lagt i mapper, sendes videre i next.config.ts (FLYTTET).

const INNHOLD = path.join(process.cwd(), "content");

export type Side = {
  slug: string;
  tittel: string;
  /**
   * Kort navn på en oversiktsside, f.eks. «Skattereformen 2027». Sider som har dette i linja over tittelen, hører til
   * oversiktssiden. Trengs bare når tittelen er for lang til å stå i den linja.
   */
  kortnavn: string;
  beskrivelse: string;
  utkast: boolean;
  /** «Sist oppdatert» som ÅÅÅÅ-MM-DD. Vises under ingressen i toppfeltet og sendes til søkemotorene. */
  oppdatert?: string;
  /** «kommentar» gir kommentaroppsettet. Sider med adresse som begynner på «kommentar-» får det også. */
  mal: string;
  seksjoner: Kloss[];
};

function lesFil(fil: string, slug: string): Side | null {
  if (!fs.existsSync(fil)) return null;
  const { data } = matter(fs.readFileSync(fil, "utf-8"));
  return {
    slug,
    tittel: data.tittel ?? "",
    kortnavn: typeof data.kortnavn === "string" ? data.kortnavn.trim() : "",
    beskrivelse: data.beskrivelse ?? "",
    utkast: data.utkast === true,
    oppdatert: datoFelt(data.oppdatert),
    mal: data.mal === "kommentar" || slug.startsWith("kommentar/") || slug.startsWith("kommentar-") ? "kommentar" : "",
    seksjoner: (data.seksjoner ?? []).filter((s: Kloss | null) => s && s.type),
  };
}

export function lesForside(): Side {
  return (
    lesFil(path.join(INNHOLD, "forside.md"), "") ?? {
      slug: "",
      tittel: "",
      kortnavn: "",
      beskrivelse: "",
      utkast: false,
      mal: "",
      seksjoner: [],
    }
  );
}

/** Gyldig adresse: små bokstaver, tall og bindestrek, eventuelt delt med skråstrek («frp/bompenger»). */
function gyldigSlug(slug: string) {
  return /^[a-z0-9æøå-]+(\/[a-z0-9æøå-]+)*$/.test(slug);
}

/** «frp/bompenger» → content/sider/frp/bompenger.md. «frp» → content/sider/frp.md eller content/sider/frp/index.md. */
export function lesSide(slug: string): Side | null {
  if (!gyldigSlug(slug)) return null;
  const sider = path.join(INNHOLD, "sider");
  return lesFil(path.join(sider, `${slug}.md`), slug) ?? lesFil(path.join(sider, slug, "index.md"), slug);
}

export function hentAlleSider(): Side[] {
  const dir = path.join(INNHOLD, "sider");
  if (!fs.existsSync(dir)) return [];
  const slugs: string[] = [];
  const gaa = (mappe: string, forran: string) => {
    for (const f of fs.readdirSync(mappe, { withFileTypes: true })) {
      if (f.isDirectory()) gaa(path.join(mappe, f.name), `${forran}${f.name}/`);
      else if (f.name === "index.md" && forran) slugs.push(forran.slice(0, -1));
      else if (f.name.endsWith(".md")) slugs.push(`${forran}${f.name.replace(/\.md$/, "")}`);
    }
  };
  gaa(dir, "");
  return slugs.map((s) => lesSide(s)).filter((s): s is Side => s !== null);
}

/** «/frp/bompenger#tall» eller «https://www.valgogpolitikk.no/frp/bompenger/» → «frp/bompenger». */
export function slugFraLenke(lenke?: string) {
  return (lenke ?? "")
    .trim()
    .replace(/^https?:\/\/(www\.)?valgogpolitikk\.no/, "")
    .replace(/[#?].*$/, "")
    .replace(/^\//, "")
    .replace(/\/$/, "");
}

/** Linja over tittelen øverst på siden, f.eks. «Grunnkurs i økonomisk ulikhet, leksjon 1 av 8» eller «Kommentar, 29. november 2026». */
export function overlinje(s: Side): string {
  const forste = s.seksjoner[0];
  return forste && "overlinje" in forste && typeof forste.overlinje === "string" ? forste.overlinje.trim() : "";
}

/**
 * Siden denne hører inn under. En leksjon med overlinja «Grunnkurs i økonomisk ulikhet, leksjon 1 av 8» hører til siden
 * som heter «Grunnkurs i økonomisk ulikhet». Har oversiktssiden et kort navn («Skattereformen 2027»), holder det at
 * overlinja begynner med det. Brukes til brødsmulestien søkemotorene får, og til «Neste sak».
 * En oversiktsside som er utkast, regnes bare med for sider som selv er utkast.
 */
export function forelderSide(s: Side): Side | null {
  const o = overlinje(s).toLowerCase();
  if (!o) return null;
  const passer = (navn: string) => navn.trim() !== "" && o.startsWith(navn.trim().toLowerCase());
  return hentAlleSider().find((a) => a.slug !== s.slug && (!a.utkast || s.utkast) && (passer(a.tittel) || passer(a.kortnavn))) ?? null;
}

/**
 * Lenkene nederst på en side som står i en saksliste på oversiktssiden over: neste sak, og eventuelt forrige.
 * Gjelder bare når sakslista har fått et merke i feltet «Lenke til neste sak» (nesteMerke), og siden selv står i lista.
 *
 * Uten merke for forrige sak (f.eks. mytene): bare «neste», og etter den siste saken kommer den første.
 * Med merke for forrige sak (f.eks. skattereformen): sakene leses i rekkefølge, på tvers av alle sakslistene på
 * oversiktssiden som har slikt merke. Den første har ingen «forrige», og den siste har ingen «neste».
 *
 * Saker som er utkast, regnes bare med når siden selv er utkast.
 */
export type SakLenke = { merke: string; tittel: string; lenke: string; tekst?: string };
export type Sakrekke = { neste?: SakLenke; forrige?: SakLenke; oversikt: string };
export function sakrekke(s: Side): Sakrekke | null {
  const forelder = forelderSide(s);
  if (!forelder) return null;
  const slugFra = slugFraLenke;
  const lister = forelder.seksjoner.flatMap((kloss) => {
    if (kloss.type !== "saksliste" || !kloss.nesteMerke?.trim()) return [];
    const saker = (kloss.saker ?? [])
      .map((sak) => ({ sak, slug: slugFra(sak.lenke), side: tilknyttetSide(sak.lenke) }))
      .filter((x) => x.side && (!x.side.utkast || s.utkast));
    return [{ neste: kloss.nesteMerke.trim(), forrige: kloss.forrigeMerke?.trim() ?? "", saker }];
  });
  const min = lister.find((l) => l.saker.some((x) => x.slug === s.slug));
  if (!min) return null;
  const lenke = (x: (typeof min.saker)[number], merke: string): SakLenke => ({
    merke,
    tittel: x.sak.tittel || x.side!.tittel,
    lenke: `/${x.slug}`,
    tekst: x.sak.tekst,
  });
  const oversikt = `/${forelder.slug}`;
  if (!min.forrige) {
    const her = min.saker.findIndex((x) => x.slug === s.slug);
    if (min.saker.length < 2) return null;
    return { neste: lenke(min.saker[(her + 1) % min.saker.length], min.neste), oversikt };
  }
  const rekke = lister.filter((l) => l.forrige).flatMap((l) => l.saker);
  const her = rekke.findIndex((x) => x.slug === s.slug);
  const neste = rekke[her + 1];
  const forrige = rekke[her - 1];
  if (!neste && !forrige) return null;
  return {
    neste: neste ? lenke(neste, min.neste) : undefined,
    forrige: forrige ? lenke(forrige, min.forrige) : undefined,
    oversikt,
  };
}

// ── Innstillinger: meny, bunntekst og «Om»-boksen ───────────────

export type Lenke = { tekst: string; lenke?: string };
export type Innstillinger = {
  meny: Lenke[];
  bunntekst: {
    beskrivelse: string;
    grupper: { overskrift: string; lenker: Lenke[] }[];
    merknad: string;
  };
  om: { tittel: string; tekst: string };
};

export function lesInnstillinger(): Innstillinger {
  const fil = path.join(INNHOLD, "innstillinger.yml");
  const data = fs.existsSync(fil) ? matter(`---\n${fs.readFileSync(fil, "utf-8")}\n---`).data : {};
  return {
    meny: (data.meny ?? []).filter((l: Lenke | null) => l && l.tekst),
    bunntekst: {
      beskrivelse: data.bunntekst?.beskrivelse ?? "",
      grupper: (data.bunntekst?.grupper ?? []).map((g: { overskrift?: string; lenker?: Lenke[] }) => ({
        overskrift: g?.overskrift ?? "",
        lenker: (g?.lenker ?? []).filter((l) => l && l.tekst),
      })),
      merknad: data.bunntekst?.merknad ?? "",
    },
    om: { tittel: data.om?.tittel ?? "", tekst: data.om?.tekst ?? "" },
  };
}

/**
 * Siden en intern lenke peker på («/kommentar/budsjettavtalen»), med tittelen slik den står øverst på siden.
 * Brukes der en sak lenker til en tilknyttet sak, så tittelen bare må endres ett sted.
 */
export function tilknyttetSide(lenke?: string): { tittel: string; utkast: boolean } | null {
  const slug = slugFraLenke(lenke);
  if (!slug || erEkstern(lenke)) return null;
  const side = lesSide(slug);
  if (!side) return null;
  const topp = side.seksjoner.find((k) => k.type === "toppfelt");
  return { tittel: (topp && "tittel" in topp && topp.tittel) || side.tittel, utkast: side.utkast };
}

/** «Kommentar: Er dette …» → «Er dette …» når merkelappen foran allerede sier «Kommentar». */
export function utenMerke(tittel: string, merke: string) {
  const m = merke.trim().toLowerCase();
  const t = tittel.trim();
  if (!m || !t.toLowerCase().startsWith(m)) return t;
  const rest = t.slice(m.length).replace(/^\s*[:–—-]\s*/, "");
  return rest && rest !== t.slice(m.length) ? rest : t;
}

export function erEkstern(lenke?: string) {
  return !!lenke && /^https?:\/\//.test(lenke);
}
