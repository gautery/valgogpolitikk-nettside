// Byggeklossene som sider settes sammen av. Feltnavnene her må stemme med
// blokkene i .pages.yml. Hver kloss lagres med «type» som navn på klossen.

export type Bakgrunn = "hvit" | "lys";

export type Toppfelt = {
  type: "toppfelt";
  overlinje?: string;
  tittel?: string;
  ingress?: string;
  bilde?: string;
  bokrygger?: boolean;
  farge?: "mork" | "rosa";
  konfetti?: boolean;
  /** Lenke rett under ingressen på kommentarsider, f.eks. til et avsnitt lenger ned på siden (#lofter). */
  hoppTekst?: string;
  hoppLenke?: string;
};

export type Tekst = {
  type: "tekst";
  overskrift?: string;
  tekst?: string;
  /** Valgfri graf fra Datawrapper mellom overskriften og teksten. */
  graf?: string;
  grafBeskrivelse?: string;
  /** Teksten på knappen for denne grafen. Brukes bare når det også er en graf nummer to. */
  grafMerke?: string;
  /** Valgfri graf nummer to. Leseren bytter mellom de to med knapper over grafen. */
  graf2?: string;
  grafBeskrivelse2?: string;
  grafMerke2?: string;
  /** Valgfri knapp under teksten. */
  knapp?: string;
  knappLenke?: string;
  bakgrunn?: Bakgrunn;
};

/** Lovnader satt opp mot hva budsjettet gjør. Vises i kommentaroppsettet. */
export type Motstilling = {
  type: "motstilling";
  par?: { navn?: string; lovetEtikett?: string; lovet?: string; budsjettEtikett?: string; budsjett?: string }[];
};

/** Liste over løfter med kostnad, sortert etter størrelse, med søyler. Vises i kommentaroppsettet. */
export type Loftetabell = {
  type: "loftetabell";
  overskrift?: string;
  tekst?: string;
  rader?: { navn?: string; mrd?: number; belop?: string; programmet?: string; budsjettet?: string }[];
  sum?: string;
  kilder?: string;
};

export type Nokkeltall = {
  type: "nokkeltall";
  /** Liten linje over overskriften, f.eks. «Del 1». */
  merke?: string;
  overskrift?: string;
  /** Kort innledning mellom overskriften og tallene. */
  tekst?: string;
  tall?: { tall?: string; tekst?: string; kilde?: string; lenke?: string }[];
  bakgrunn?: Bakgrunn;
};

export type Bilde = {
  type: "bilde";
  bilde?: string;
  alt?: string;
  bildetekst?: string;
  bredde?: "normal" | "bred";
  bakgrunn?: Bakgrunn;
};

export type Datawrapper = {
  type: "datawrapper";
  lenke?: string;
  beskrivelse?: string;
  /** Teksten på knappen for denne grafen. Brukes bare når det også er en graf nummer to. */
  merke?: string;
  /** Valgfri graf nummer to. Leseren bytter mellom de to med knapper over grafen. */
  lenke2?: string;
  beskrivelse2?: string;
  merke2?: string;
  bredde?: "normal" | "bred";
  bakgrunn?: Bakgrunn;
};

/** Finner graf-ID-en (fem tegn) i en Datawrapper-lenke. Godtar delelenken
 *  (datawrapper.dwcdn.net/AbC12/1/) og redigeringslenken (app.datawrapper.de/chart/AbC12/...). */
export function datawrapperId(lenke?: string): string | null {
  if (!lenke) return null;
  const m =
    lenke.match(/datawrapper\.dwcdn\.net\/([A-Za-z0-9]{5})(?:[/?#]|$)/) ??
    lenke.match(/datawrapper\.de\/(?:_|chart|map|table)\/([A-Za-z0-9]{5})(?:[/?#]|$)/);
  return m ? m[1] : null;
}

/** Gjør én eller to Datawrapper-lenker om til grafene som skal vises. Grafer uten gyldig lenke faller bort. */
export function grafvalg(
  grafer: { lenke?: string; beskrivelse?: string; merke?: string }[],
): { id: string; tittel: string; merke: string }[] {
  return grafer.flatMap((g, i) => {
    const id = datawrapperId(g.lenke);
    return id ? [{ id, tittel: g.beskrivelse || "Graf fra Datawrapper", merke: g.merke || `Graf ${i + 1}` }] : [];
  });
}

/** Tabell skrevet som tekst: én rad per linje, kolonnene skilt med «|». Første linje er overskriftene. */
export type TabellKloss = {
  type: "tabell";
  overskrift?: string;
  /** Valgfri innledning over tabellen. */
  tekst?: string;
  /** Radene. En linje som begynner med * blir uthevet, f.eks. en sumlinje. */
  tabell?: string;
  /** Hva tabellen viser, i én setning, til skjermlesere. */
  beskrivelse?: string;
  /** Så mange rader vises før knappen «Vis alle». Tomt viser alle. */
  vis?: number;
  /** Tabellen ligger lukket bak en linje leseren kan åpne. Innledningen står alltid synlig over. */
  lukket?: boolean;
  /** Teksten på linja som åpner tabellen. Tom gir «Vis tabellen». */
  apneTekst?: string;
  /** Liten tekst under tabellen: kilde og forklaringer. */
  note?: string;
  bredde?: "normal" | "bred";
  bakgrunn?: Bakgrunn;
};

export type TabellRad = { celler: string[]; uthev: boolean };

const BARE_TALL = /^[+\-−–]?\s?\d[\d\s.,]*(\s?(%|prosent|kr|mill\.?|mrd\.?))*$/;

/** Gjør teksten fra Pages CMS om til overskrifter og rader, og finner kolonnene som bare har tall. */
export function lesTabell(tekst?: string): { hode: string[]; rader: TabellRad[]; tall: boolean[] } {
  const linjer = (tekst ?? "")
    .split("\n")
    .map((l) => l.trim())
    .filter((l) => l && !/^[|\s:-]+$/.test(l));
  const del = (l: string) =>
    l
      .replace(/^\|/, "")
      .replace(/\|$/, "")
      .split("|")
      .map((c) => c.trim());
  const [forste, ...resten] = linjer;
  const hode = forste ? del(forste) : [];
  const rader = resten.map((l) => {
    const uthev = l.startsWith("*") && !l.startsWith("**");
    return { celler: del(uthev ? l.slice(1).trim() : l), uthev };
  });
  const tall = hode.map((_, k) => {
    const celler = rader.map((r) => r.celler[k] ?? "").filter((c) => c !== "");
    return k > 0 && celler.length > 0 && celler.every((c) => BARE_TALL.test(c));
  });
  return { hode, rader, tall };
}

/** En del av en oversiktsside: overskrift, en kommentar og lenker til sidene som hører til. */
export type Saksliste = {
  type: "saksliste";
  /** Liten linje over overskriften, f.eks. «Del 1». */
  merke?: string;
  overskrift?: string;
  /** Kommentaren til denne delen. */
  tekst?: string;
  /**
   * Sidene som hører til. Uten lenke vises saken som «Kommer».
   * Peker lenken på en side som er utkast, vises saken bare når oversiktssiden selv er utkast.
   */
  saker?: {
    tittel?: string;
    lenke?: string;
    tekst?: string;
    /**
     * Bilde til saken. Har minst én sak bilde, tegnes lista som en nyhetsflate: første sak stort øverst,
     * resten som kort med bilde, to og to i bredden.
     */
    bilde?: string;
    bildeAlt?: string;
    /** F.eks. «Foto: Navn / Unsplash». Alle krediteringene samles i én linje under sakene. */
    bildeKreditt?: string;
    /** Den delen av bildet som skal være med når bildet beskjæres. Tomt gir midten. */
    bildeFokus?: "midt" | "venstre" | "hoyre" | "topp" | "bunn";
  }[];
  /** Lite merke oppå bildene når lista vises som nyhetsside, f.eks. «Myte». */
  kortmerke?: string;
  /**
   * F.eks. «Neste myte». Står det noe her, får hver side i lista en lenke til den neste saken nederst på siden.
   * Etter den siste saken kommer den første. Tomt gir ingen lenke.
   */
  nesteMerke?: string;
  /**
   * F.eks. «Forrige sak». Står det noe her (og i feltet over), leses sakene i rekkefølge: hver side får også en lenke
   * til saken foran, rekka går på tvers av sakslistene på siden, og den siste saken peker ikke tilbake til den første.
   */
  forrigeMerke?: string;
  /**
   * Bilde øverst. Står det noe her, blir lista en toppseksjon med overskriften som stor tittel og bildet ved siden av
   * (over på mobil). Sakene kommer rett under.
   */
  bilde?: string;
  bildeAlt?: string;
  bildeKreditt?: string;
  /** Lenke på overskriften og bildet i toppseksjonen, f.eks. til saken overskriften handler om. */
  toppLenke?: string;
  /** Knapp under sakene, f.eks. «Se alle mytene». Vises bare når både tekst og lenke er fylt ut. */
  knapp?: string;
  knappLenke?: string;
  bakgrunn?: Bakgrunn;
};

/** En liste der hvert punkt kan åpnes, med en forklaring og en egen kommentar under. */
export type Utdypingsliste = {
  type: "utdypingsliste";
  overskrift?: string;
  /** Valgfri tekst over lista. */
  tekst?: string;
  /** Merket foran kommentaren i hvert punkt. Tomt gir «I praksis». */
  kommentarmerke?: string;
  /** Lista skal ikke ha kommentarer (f.eks. ofte stilte spørsmål). Da vises ikke den tomme plassen til kommentar på utkast. */
  utenKommentar?: boolean;
  punkter?: {
    tittel?: string;
    /** Kort merkelapp til høyre, f.eks. «Ny rapportering». */
    merke?: string;
    /** Det som vises når punktet åpnes. */
    tekst?: string;
    /** Egen kommentar under forklaringen, f.eks. hva punktet betyr i praksis. */
    kommentar?: string;
    /** Farget bakgrunn, for punkter som skal stå fram. */
    uthev?: boolean;
  }[];
  /** Kilde og forklaringer under lista. */
  note?: string;
  bakgrunn?: Bakgrunn;
};

/** Boks rett under toppfeltet med det viktigste i to–fire korte punkter. Utdypingen kommer i klossene under. */
export type KortFortalt = {
  type: "kortfortalt";
  /** Står øverst i boksen. Tom gir «Kort fortalt». */
  overskrift?: string;
  /** Markdown. Helst en punktliste med to til fire korte punkter. */
  tekst?: string;
};

/** Liste med lenker til overskriftene lenger ned på siden. Lista lages av seg selv. */
export type Hopplenker = {
  type: "hopplenker";
  /** Står over lista. Tom gir «Hopp til». */
  overskrift?: string;
};

export type Sitat = {
  type: "sitat";
  sitat?: string;
  kilde?: string;
  bakgrunn?: Bakgrunn;
};

export type Kildeliste = {
  type: "kildeliste";
  overskrift?: string;
  kilder?: { navn?: string; utgiver?: string; lenke?: string; kommentar?: string; bruk?: string }[];
  bakgrunn?: Bakgrunn;
};

export type Knapp = {
  type: "knapp";
  tekst?: string;
  lenke?: string;
  forklaring?: string;
  bakgrunn?: Bakgrunn;
};

export type Karuseller = {
  type: "karuseller";
  overskrift?: string;
  antall?: number;
  /** Vis «Se alle karuseller» under raden (standard: ja). */
  visKnapp?: boolean;
  bakgrunn?: Bakgrunn;
};

export type Temaoversikt = {
  type: "temaoversikt";
  overskrift?: string;
  bakgrunn?: Bakgrunn;
};

export type SisteNytt = {
  type: "siste_nytt";
  overskrift?: string;
  tema?: string;
  antall?: number;
  bakgrunn?: Bakgrunn;
};

export type SkraablikkKloss = {
  type: "skraablikk";
  overskrift?: string;
  antall?: number;
  bakgrunn?: Bakgrunn;
};

export type Kildeband = {
  type: "kildeband";
  overskrift?: string;
  faneUtvalgt?: string;
  faneLopende?: string;
  oppdatert?: string;
  lenketekst?: string;
};

export type Analyser = { type: "analyser" };

export type SisteAnalyser = {
  type: "siste_analyser";
  overskrift?: string;
  antall?: number;
  bakgrunn?: Bakgrunn;
};

export type FeiringKloss = {
  type: "feiring";
  overlinje?: string;
  tittel?: string;
  ingress?: string;
  bilde?: string;
  bildetekst?: string;
  fotokreditt?: string;
  fotokredittLenke?: string;
  knapp?: string;
  knappLenke?: string;
  lenke?: string;
  lenkeTil?: string;
  /** Overskrift og tekst over påmeldingen til nyhetsbrevet. Tomt gir standardteksten. */
  nyhetsbrevTittel?: string;
  nyhetsbrevTekst?: string;
  /** Valgfri quiz som vises før feiringen. Alle påstandene skal være feil. */
  quiz?: FeiringQuiz;
};

export type FeiringQuiz = {
  tittel?: string;
  ingress?: string;
  pastander?: { pastand?: string; forklaring?: string }[];
  /** Vises til slutt, før resultatet. */
  avsloring?: string;
  /** {riktige} og {antall} byttes ut med tallene. */
  resultatBra?: string;
  resultatSvakt?: string;
  /** Så mange rette trengs for «resultatBra». Standard: 4. */
  grense?: number;
};

export type Nyhetsbrev = {
  type: "nyhetsbrev";
  overskrift?: string;
  tekst?: string;
  bakgrunn?: Bakgrunn;
};

export type OmMeg = {
  type: "om_meg";
  bilde?: string;
  alt?: string;
  navn?: string;
  undertittel?: string;
  tekst?: string;
  bakgrunn?: Bakgrunn;
};

export type Utforsk = {
  type: "utforsk";
  overskrift?: string;
  bakgrunn?: Bakgrunn;
};

/** Løfter fram én ting, f.eks. Grunnkurset: svart felt med overskrift, knapp og en nummerert liste. */
export type Fremhevet = {
  type: "fremhevet";
  overskrift?: string;
  tekst?: string;
  /** Siden overskriften lenker til, f.eks. /grunnkurs-i-ulikhet. */
  lenke?: string;
  knapp?: string;
  knappLenke?: string;
  /** Lenkene i lista. En linje uten lenke blir en mellomtittel. */
  lenker?: { tekst?: string; lenke?: string }[];
  /** Liten linje under teksten, f.eks. hvor lang tid det tar. */
  merknad?: string;
  /** Er denne satt, viser mobil bare første gruppe og en lenke med denne teksten til resten. */
  seAlle?: string;
};

/**
 * Smal stripe (svart eller i FrPs blå) øverst på forsiden som peker til én sak, f.eks. en ny kommentar.
 * Skjules så lenge siden den peker på er utkast.
 */
export type Banner = {
  type: "banner";
  /** Merkelappen foran tittelen. Tom gir «Kommentar». */
  merke?: string;
  /** Tom gir tittelen som står øverst på siden lenken peker på. */
  tittel?: string;
  lenke?: string;
  /** Bakgrunnen. «frp» gir FrPs blå. Tom gir svart. */
  farge?: "svart" | "frp";
};

/** Øverst på forsiden: én hovedsak. Enten en karusell med slidene til å sveipe i, eller ett funn med søyler. */
export type Hovedsak = {
  type: "hovedsak";
  /**
   * Filnavnet til en karusell eller et skråblikk, f.eks. «skatt-pa-de-rikeste».
   * Da hentes tittel, ingress og de første slidene derfra, og knappen går til karusellen.
   */
  karusell?: string;
  /**
   * «budsjettavtalen» viser de første radene av tavla fra siden om budsjettavtalen,
   * og henter tittel, ingress og lenke derfra. «mdg» viser noen få saker fra MDG-siden, i grønt.
   */
  tavle?: string;
  /** Med «mdg»: titlene på sakene som skal vises, i denne rekkefølgen. Tom gir de seks første. */
  tavleSaker?: string[];
  /** Lavt felt med tittel, kort tekst og knapp, uten smakebit. Til sak nummer to på forsiden. */
  kompakt?: boolean;
  /** En sak som hører til hovedsaken, f.eks. en kommentar. Vises som egen linje under knappen. */
  tilknyttetMerke?: string;
  tilknyttetTittel?: string;
  tilknyttetLenke?: string;
  overlinje?: string;
  tittel?: string;
  tekst?: string;
  /** Søylene. Den lengste fyller bredden, resten tegnes i forhold til den. */
  tall?: { etikett?: string; verdi?: number | string; uthev?: boolean }[];
  /** Står etter tallet. Standard er %. */
  enhet?: string;
  /** Liten tekst under søylene: hva tallene viser, og kilden. */
  forklaring?: string;
  knapp?: string;
  knappLenke?: string;
};

export type Samarbeid = {
  type: "samarbeid";
  overskrift?: string;
  tekst?: string;
  epost?: string;
  knapp?: string;
  bakgrunn?: Bakgrunn;
};

export type Kloss =
  | Toppfelt
  | Tekst
  | Motstilling
  | Loftetabell
  | Nokkeltall
  | KortFortalt
  | Hopplenker
  | Bilde
  | Datawrapper
  | TabellKloss
  | Saksliste
  | Utdypingsliste
  | Sitat
  | Kildeliste
  | Knapp
  | Karuseller
  | SkraablikkKloss
  | Temaoversikt
  | SisteNytt
  | Kildeband
  | Analyser
  | SisteAnalyser
  | Nyhetsbrev
  | FeiringKloss
  | Samarbeid
  | Fremhevet
  | Banner
  | Hovedsak
  | Utforsk
  | OmMeg;
