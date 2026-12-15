import Image from "next/image";
import Del from "@/components/Del";
import SistOppdatert from "@/components/SistOppdatert";
import Link from "next/link";
import { compileMDX } from "next-mdx-remote/rsc";
import { Children, isValidElement, type ComponentProps, type ReactNode } from "react";
import BookSpines from "@/components/BookSpines";
import NewsletterForm from "@/components/NewsletterForm";
import PostList from "@/components/PostList";
import { KildeBand, TEMAFARGER } from "@/components/SisteFraKildene";
import Feiring from "@/components/Feiring";
import FeiringMedQuiz from "@/components/FeiringMedQuiz";
import Konfetti from "@/components/Konfetti";
import Tabell from "@/components/klosser/Tabell";
import GrafMedValg from "@/components/klosser/GrafMedValg";
import { grafvalg, lesTabell, type Bakgrunn, type Kloss } from "@/lib/klosser";
import { hentKildeoversikt } from "@/lib/kilder";
import { hentAlleKaruseller, lesKarusell } from "@/lib/karuseller";
import { AVTALE_LENKE, avsnitt, avtaleSaker, lesBudsjettavtalen } from "@/lib/budsjettavtalen";
import TavleSmakebit from "@/components/partibudsjett/TavleSmakebit";
import MdgSmakebit from "@/components/partibudsjett/MdgSmakebit";
import { lesMdgBordet, mdgSaker, MDG_LENKE } from "@/lib/mdg-bordet";
import { getAllPosts } from "@/lib/posts";
import { erEkstern, lesInnstillinger, lesSide, tilknyttetSide, utenMerke } from "@/lib/sider";
import { hentAlleTema } from "@/lib/tema";
import { hentAlleSkraablikk, lesSkraablikk } from "@/lib/skraablikk";
import { DEMO, UTKAST } from "@/lib/utkast";

// Tegner en side bygd av byggeklosser. Hver kloss er en seksjon i full bredde.

export type KlossKontekst = {
  /** Ta med karusell- og temasider som er merket som utkast (brukes i kloss-katalogen). */
  visUtkast?: boolean;
  /** Siden er et utkast: vis plassholdere der noe mangler (f.eks. bilde). */
  utkastSide?: boolean;
  /** Sider som alt er løftet fram på samme side, og derfor ikke gjentas i «Utforsk». */
  fremhevet?: string[];
  /** Sidens «Sist oppdatert» (ÅÅÅÅ-MM-DD). Vises under ingressen i toppfeltet. */
  oppdatert?: string;
  /** Vis «Del»-knappen i toppfeltet: tittelen og hele adressen som deles. Utelates på utkast. */
  del?: { tittel: string; lenke: string };
  /** Klossen hører til seksjonen rett over (en tabell uten egen overskrift): ingen strek og mindre luft mellom dem. */
  fortsetter?: boolean;
  /**
   * Oversiktssiden denne siden hører til (f.eks. /myter). Da blir navnet på oversikten i linja over tittelen en lenke
   * tilbake dit. «tegn» er hvor mange tegn av linja som er navnet på oversikten.
   */
  oversikt?: { sti: string; tegn: number };
  /** Overskriftene i klossene under en «Hopp til»-kloss. Settes av Klosser. */
  overskrifter?: string[];
};

// Karusell eller skråblikk etter filnavn, i samme form, til hovedsaken på forsiden.
function finnKarusell(navn?: string) {
  const slug = (navn ?? "").trim().replace(/^\//, "").replace(/\.md$/, "");
  if (!slug) return null;
  const k = lesKarusell(slug);
  if (k) return { href: `/${k.slug}`, tittel: k.tittel, ingress: k.ingress, utkast: k.utkast, slides: k.slides };
  const b = lesSkraablikk(slug);
  if (b) return { href: `/skraablikk/${b.slug}`, tittel: b.tittel, ingress: b.ingress, utkast: b.utkast, slides: b.slides };
  return null;
}

// «2026-11-22» → «22. november 2026». Tom streng hvis datoen mangler eller er ugyldig.
function langDato(dato?: string) {
  if (!dato) return "";
  const d = new Date(`${dato}T12:00:00`);
  return Number.isNaN(d.getTime()) ? "" : d.toLocaleDateString("nb-NO", { day: "numeric", month: "long", year: "numeric" });
}

// «/grunnkurs-i-ulikhet» → siden i content/sider, hvis lenken går dit.
function sideFraLenke(lenke?: string) {
  const slug = (lenke ?? "").trim().replace(/^\//, "").replace(/\/$/, "");
  return slug && !slug.includes("/") ? lesSide(slug) : null;
}

const MND = ["jan", "feb", "mar", "apr", "mai", "jun", "jul", "aug", "sep", "okt", "nov", "des"];
function datoTekst(iso: string) {
  const d = new Date(new Date(iso).toLocaleString("en-US", { timeZone: "Europe/Oslo" }));
  return `${d.getDate()}. ${MND[d.getMonth()]}`;
}
function postDato(dato: string) {
  const d = new Date(dato);
  return isNaN(d.getTime()) ? "" : d.toLocaleDateString("nb-NO", { day: "numeric", month: "long", year: "numeric" });
}

function Seksjon({ bakgrunn, fortsetter, children }: { bakgrunn?: Bakgrunn; fortsetter?: boolean; children: ReactNode }) {
  // «fortsetter»: seksjonen henger sammen med den over. Den legges én piksel opp, så streken under forrige seksjon dekkes.
  return (
    <section
      className={`px-6 ${fortsetter ? "relative -mt-px pb-12 md:pb-14" : "py-12 md:py-14"} ${
        bakgrunn === "lys" ? `border-border bg-surface ${fortsetter ? "border-b" : "border-y"}` : "bg-background"
      }`}
    >
      <div className="mx-auto max-w-[1100px]">{children}</div>
    </section>
  );
}

function KnappLenke({ href, children }: { href: string; children: ReactNode }) {
  return (
    <div className="mt-6">
      <Link
        href={href}
        className="inline-block rounded-[6px] border border-black bg-white px-5 py-3 text-[15px] font-semibold text-black hover:bg-black hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
      >
        {children}
      </Link>
    </div>
  );
}

// Overskriften får et anker av teksten («Skatt på lønn» → #skatt-pa-lonn), så det går an å lenke rett til seksjonen.
function Overskrift({ children }: { children?: ReactNode }) {
  if (!children) return null;
  return (
    <h2 id={anker(children)} className="mb-6 scroll-mt-24 font-display text-[30px] leading-tight text-black sm:text-[36px]">
      {children}
    </h2>
  );
}

const lenkeStil =
  "break-words font-medium text-text-primary underline decoration-border-light underline-offset-[3px] hover:text-accent hover:decoration-accent";

function Lenke({ href, className, children }: { href: string; className?: string; children: ReactNode }) {
  return erEkstern(href) ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
    </a>
  ) : (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}

function Sterk(p: ComponentProps<"strong">) {
  return <strong className="font-semibold text-text-primary" {...p} />;
}

// Et avsnitt der hele teksten er satt i fet skrift, merkes med data-hel-uthevet.
// Kommentarsidene viser slike avsnitt i litt større skrift. Andre sider bruker ikke merket.
function Avsnitt(p: ComponentProps<"p">) {
  const barn = Children.toArray(p.children).filter((b) => !(typeof b === "string" && b.trim() === ""));
  const helUthevet = barn.length === 1 && isValidElement(barn[0]) && barn[0].type === Sterk;
  return <p className="mb-4 last:mb-0" data-hel-uthevet={helUthevet ? "" : undefined} {...p} />;
}

// Markdown fra rik tekst-feltet i Pages CMS. «md» betyr ren markdown: ingen kode kjøres.
/** «Høyre» → «hoyre». Brukes som anker på mellomtitler, så det går an å lenke rett til dem (/side#hoyre). */
function anker(barn: ReactNode): string | undefined {
  const tekst = Children.toArray(barn)
    .map((b) => (typeof b === "string" || typeof b === "number" ? String(b) : ""))
    .join("");
  const id = tekst
    .toLowerCase()
    .replace(/æ/g, "ae")
    .replace(/ø/g, "o")
    .replace(/å/g, "a")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  return id || undefined;
}

export async function Markdown({ kilde, klasse }: { kilde: string; klasse?: string }) {
  const { content } = await compileMDX({
    source: kilde,
    options: { mdxOptions: { format: "md" } },
    components: {
      h2: (p) => <h3 id={anker(p.children)} className="mb-3 mt-8 scroll-mt-24 font-display text-xl text-text-primary" {...p} />,
      h3: (p) => <h4 className="mb-2 mt-6 text-[17px] font-semibold text-text-primary" {...p} />,
      p: Avsnitt,
      a: ({ href = "", children }) => (
        <Lenke href={href} className={lenkeStil}>
          {children}
        </Lenke>
      ),
      ul: (p) => <ul className="mb-4 list-disc space-y-1.5 pl-5" {...p} />,
      ol: (p) => <ol className="mb-4 list-decimal space-y-1.5 pl-5" {...p} />,
      strong: Sterk,
      blockquote: (p) => <blockquote className="mb-4 border-l-2 border-accent pl-4 italic" {...p} />,
    },
  });
  return <div className={klasse ?? "max-w-[680px] text-[16px] leading-[1.8] text-text-secondary"}>{content}</div>;
}

async function EnKloss({ kloss, ktx }: { kloss: Kloss; ktx: KlossKontekst }) {
  switch (kloss.type) {
    case "toppfelt": {
      const rosa = kloss.farge === "rosa";
      const tekst = "text-black";
      return (
        <div className={`relative px-6 py-14 md:py-20 ${rosa ? "bg-rosa" : "border-b border-black bg-white"}`}>
          {kloss.konfetti && <Konfetti />}
          <div className="relative mx-auto max-w-[1100px]">
            <div className="flex flex-col gap-10 md:flex-row md:items-center md:justify-between">
              <div className="max-w-[640px]">
                {kloss.overlinje && (
                  <p className={`mb-5 text-[15px] font-semibold ${tekst}`}>
                    {ktx.oversikt ? (
                      <>
                        {/* Navnet på oversikten er en lenke tilbake dit. Det som står etter navnet (f.eks. «, leksjon 1 av 8»), er vanlig tekst. */}
                        <Link
                          href={ktx.oversikt.sti}
                          className="-my-2 inline-block py-2 underline decoration-2 underline-offset-4 hover:text-accent-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
                          data-umami-event="overlinje-til-oversikt"
                        >
                          <span aria-hidden="true">← </span>
                          {kloss.overlinje.trim().slice(0, ktx.oversikt.tegn)}
                        </Link>
                        {kloss.overlinje.trim().slice(ktx.oversikt.tegn)}
                      </>
                    ) : (
                      kloss.overlinje
                    )}
                  </p>
                )}
                {kloss.tittel && (
                  <h1 className={`font-display text-[42px] leading-[1.02] sm:text-[56px] lg:text-[68px] ${tekst}`}>
                    {kloss.tittel}
                  </h1>
                )}
                {kloss.ingress && (
                  <p className={`mt-6 max-w-[520px] text-[18px] leading-[1.55] ${rosa ? "text-black" : "text-text-secondary"}`}>
                    {kloss.ingress}
                  </p>
                )}
                <SistOppdatert dato={ktx.oppdatert} klasse={`mt-6 text-[15px] ${rosa ? "text-black" : "text-text-secondary"}`} />
                {ktx.del && <Del tittel={ktx.del.tittel} lenke={ktx.del.lenke} sted="topp" klasse="mt-6" />}
              </div>
              {kloss.bilde ? (
                <Image
                  src={kloss.bilde}
                  alt=""
                  width={1080}
                  height={1350}
                  priority
                  sizes="260px"
                  className="hidden w-[260px] rounded-[10px] md:block"
                />
              ) : rosa && kloss.bokrygger ? (
                <Image
                  src="/bilder/bokrad.webp"
                  alt=""
                  width={900}
                  height={470}
                  priority
                  sizes="(min-width: 768px) 400px, 100vw"
                  className="w-full max-w-[400px] md:w-[400px]"
                />
              ) : (
                kloss.bokrygger && <BookSpines className="hidden h-24 w-auto opacity-40 md:block" />
              )}
            </div>
          </div>
        </div>
      );
    }

    case "tekst": {
      if (!kloss.tekst && !kloss.overskrift) return null;
      const grafer = grafvalg([
        { lenke: kloss.graf, beskrivelse: kloss.grafBeskrivelse, merke: kloss.grafMerke },
        { lenke: kloss.graf2, beskrivelse: kloss.grafBeskrivelse2, merke: kloss.grafMerke2 },
      ]);
      return (
        <Seksjon bakgrunn={kloss.bakgrunn} fortsetter={ktx.fortsetter}>
          <Overskrift>{kloss.overskrift}</Overskrift>
          {grafer.length > 0 && (
            <div className="mb-8 max-w-[680px] rounded-[10px] bg-white p-3 sm:p-4">
              <GrafMedValg grafer={grafer} />
            </div>
          )}
          {kloss.tekst && <Markdown kilde={kloss.tekst} />}
          {kloss.knapp && kloss.knappLenke && (
            <div className="mt-6">
              <Link
                href={kloss.knappLenke}
                className="inline-block rounded-[6px] bg-black px-6 py-3.5 text-[16px] font-semibold text-white hover:bg-text-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
              >
                {kloss.knapp}
              </Link>
            </div>
          )}
        </Seksjon>
      );
    }

    case "nokkeltall": {
      const tall = (kloss.tall ?? []).filter((t) => t?.tall);
      if (tall.length === 0) return null;
      return (
        <Seksjon bakgrunn={kloss.bakgrunn}>
          {kloss.merke && <p className="mb-3 text-[15px] font-semibold text-black">{kloss.merke}</p>}
          <Overskrift>{kloss.overskrift}</Overskrift>
          {kloss.tekst && (
            <div className="mb-10 max-w-[720px]">
              <Markdown kilde={kloss.tekst} />
            </div>
          )}
          <dl className="grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {tall.map((n, i) => (
              <div key={i} className="border-t-2 border-text-primary pt-4">
                <dt className="font-display text-[40px] leading-none text-text-primary">
                  {n.tall}
                </dt>
                <dd className="mt-3 text-[14px] leading-relaxed text-text-secondary">
                  {n.tekst}
                  {n.kilde &&
                    (n.lenke ? (
                      <a
                        href={n.lenke}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 block text-[12px] font-medium text-text-muted underline decoration-border underline-offset-2 hover:text-accent"
                      >
                        Kilde: {n.kilde}
                      </a>
                    ) : (
                      <span className="mt-2 block text-[12px] font-medium text-text-muted">Kilde: {n.kilde}</span>
                    ))}
                </dd>
              </div>
            ))}
          </dl>
        </Seksjon>
      );
    }

    case "bilde":
      if (!kloss.bilde) return null;
      return (
        <Seksjon bakgrunn={kloss.bakgrunn}>
          <figure className={kloss.bredde === "bred" ? "" : "max-w-[680px]"}>
            <Image
              src={kloss.bilde}
              alt={kloss.alt ?? ""}
              width={1600}
              height={1000}
              sizes={kloss.bredde === "bred" ? "(min-width: 1100px) 1100px, 100vw" : "(min-width: 728px) 680px, 100vw"}
              className="h-auto w-full rounded-md border border-border"
            />
            {kloss.bildetekst && (
              <figcaption className="mt-3 text-[13.5px] leading-relaxed text-text-muted">{kloss.bildetekst}</figcaption>
            )}
          </figure>
        </Seksjon>
      );

    case "datawrapper": {
      const grafer = grafvalg([
        { lenke: kloss.lenke, beskrivelse: kloss.beskrivelse, merke: kloss.merke },
        { lenke: kloss.lenke2, beskrivelse: kloss.beskrivelse2, merke: kloss.merke2 },
      ]);
      if (grafer.length === 0) return null;
      return (
        <Seksjon bakgrunn={kloss.bakgrunn}>
          <div className={kloss.bredde === "bred" ? "" : "max-w-[680px]"}>
            <GrafMedValg grafer={grafer} />
          </div>
        </Seksjon>
      );
    }

    case "tabell": {
      const { hode, rader, tall } = lesTabell(kloss.tabell);
      if (hode.length === 0 || rader.length === 0) return null;
      const bredde = kloss.bredde === "bred" ? "max-w-[900px]" : "max-w-[680px]";
      const figur = (
        <figure className={bredde}>
          <Tabell hode={hode} rader={rader} tall={tall} vis={kloss.vis} beskrivelse={kloss.beskrivelse} />
          {kloss.note && (
            <figcaption className="mt-4">
              <Markdown kilde={kloss.note} klasse="text-[13.5px] leading-relaxed text-text-muted" />
            </figcaption>
          )}
        </figure>
      );
      return (
        <Seksjon bakgrunn={kloss.bakgrunn} fortsetter={ktx.fortsetter}>
          <Overskrift>{kloss.overskrift}</Overskrift>
          {kloss.tekst && (
            <div className="mb-6">
              <Markdown kilde={kloss.tekst} />
            </div>
          )}
          {kloss.lukket ? (
            // Et vanlig <details>-element: åpnes med mus, berøring og tastatur uten skript. Tabellen ligger i siden hele tiden.
            <details className={`group ${bredde}`}>
              <summary className="flex cursor-pointer list-none items-center gap-3 border-y border-black px-3 py-4 hover:bg-black/[0.04] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-black group-open:border-b-0 [&::-webkit-details-marker]:hidden">
                <span className="flex-1 text-[16px] font-semibold leading-snug text-black">{kloss.apneTekst || "Vis tabellen"}</span>
                <span aria-hidden="true" className="w-4 shrink-0 text-center text-[22px] leading-none text-black transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <div className="pt-2">{figur}</div>
            </details>
          ) : (
            figur
          )}
        </Seksjon>
      );
    }

    case "saksliste": {
      const saker = synligeSaker(kloss, ktx);
      if (!kloss.overskrift && !kloss.tekst && saker.length === 0) return null;
      const toppLenke = kloss.toppLenke?.trim();
      const knapp =
        kloss.knapp?.trim() && kloss.knappLenke?.trim() ? <KnappLenke href={kloss.knappLenke.trim()}>{kloss.knapp.trim()}</KnappLenke> : null;
      if (kloss.bilde) {
        const bilde = (
          <Image
            src={kloss.bilde}
            alt={kloss.bildeAlt ?? ""}
            width={1600}
            height={900}
            priority
            sizes="(min-width: 1100px) 560px, (min-width: 768px) 50vw, 100vw"
            className="aspect-[16/10] w-full rounded-[6px] border border-black object-cover"
          />
        );
        // Toppseksjon med bilde: tittelen står ved siden av bildet (under det på mobil), og sakene kommer rett under.
        return (
          <>
            <section className="bg-rosa px-6 py-10 md:py-14">
              <div className="mx-auto grid max-w-[1100px] items-center gap-8 md:grid-cols-[1fr_1.05fr] md:gap-12">
                <div className="order-2 md:order-1">
                  {kloss.merke && <p className="mb-3 text-[15px] font-semibold text-black">{kloss.merke}</p>}
                  {kloss.overskrift && (
                    <h1 className={`font-display text-[32px] text-black sm:text-[42px] lg:text-[50px] ${toppLenke ? "leading-[1.24]" : "leading-[1.08]"}`}>
                      {toppLenke ? (
                        <Link
                          href={toppLenke}
                          className="underline decoration-[3px] underline-offset-[5px] hover:decoration-[5px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
                          data-umami-event="forside-topp"
                        >
                          {kloss.overskrift}
                        </Link>
                      ) : (
                        kloss.overskrift
                      )}
                    </h1>
                  )}
                  {kloss.tekst && (
                    <div className="mt-4 max-w-[520px] font-display text-[21px] leading-[1.25] text-black sm:text-[25px] [&_a]:underline [&_a]:underline-offset-4 [&_p]:m-0 [&_p]:text-[21px] [&_p]:leading-[1.25] sm:[&_p]:text-[25px] [&_p]:text-black">
                      <Markdown kilde={kloss.tekst} />
                    </div>
                  )}
                </div>
                <figure className="order-1 m-0 md:order-2">
                  {toppLenke ? (
                    // Bildet peker samme sted som overskriften. Det er skjult for tastatur og skjermleser, så lenken ikke leses to ganger.
                    <Link href={toppLenke} tabIndex={-1} aria-hidden="true" data-umami-event="forside-topp-bilde">
                      {bilde}
                    </Link>
                  ) : (
                    bilde
                  )}
                  {kloss.bildeKreditt && <figcaption className="mt-2 text-[12.5px] text-black/70">{kloss.bildeKreditt}</figcaption>}
                </figure>
              </div>
            </section>
            {(saker.length > 0 || knapp) && (
              <Seksjon bakgrunn={kloss.bakgrunn}>
                {saker.length > 0 && <Saksrader saker={saker} klasse="max-w-[720px]" />}
                {knapp}
              </Seksjon>
            )}
          </>
        );
      }
      return (
        <Seksjon bakgrunn={kloss.bakgrunn} fortsetter={ktx.fortsetter}>
          {kloss.merke && <p className="mb-3 text-[15px] font-semibold text-black">{kloss.merke}</p>}
          <Overskrift>{kloss.overskrift}</Overskrift>
          {kloss.tekst && <Markdown kilde={kloss.tekst} />}
          {saker.length > 0 &&
            (harBilder(saker) ? (
              <div className={kloss.tekst ? "mt-8" : ""}>
                <Nyhetsflate saker={saker} merke={kloss.kortmerke?.trim()} />
              </div>
            ) : (
              <Saksrader saker={saker} klasse={`max-w-[720px] ${kloss.tekst ? "mt-8" : ""}`} />
            ))}
          {knapp}
        </Seksjon>
      );
    }

    case "utdypingsliste": {
      const punkter = (kloss.punkter ?? []).filter((p) => p?.tittel);
      if (!kloss.overskrift && !kloss.tekst && punkter.length === 0) return null;
      const kommentarmerke = kloss.kommentarmerke || "I praksis";
      // Hvert punkt er et vanlig <details>-element. Det åpnes med mus, berøring og tastatur uten skript.
      return (
        <Seksjon bakgrunn={kloss.bakgrunn} fortsetter={ktx.fortsetter}>
          <Overskrift>{kloss.overskrift}</Overskrift>
          {kloss.tekst && <Markdown kilde={kloss.tekst} />}
          {punkter.length > 0 && (
            <ul className={`max-w-[720px] ${kloss.tekst ? "mt-8" : ""}`}>
              {punkter.map((p, i) => {
                // På et utkast vises plassen til kommentaren selv om den er tom, så den er lett å finne.
                const tomKommentar = !p.kommentar && !kloss.utenKommentar && (ktx.utkastSide || DEMO);
                const kanApnes = Boolean(p.tekst || p.kommentar || tomKommentar);
                const rad = (
                  <span className="flex items-start gap-3">
                    <span className="flex-1">
                      <span className="block font-display text-[19px] leading-snug text-black sm:text-[21px]">{p.tittel}</span>
                      {p.merke && <span className="mt-1 block text-[13px] font-semibold text-text-secondary">{p.merke}</span>}
                    </span>
                    {kanApnes && (
                      <span aria-hidden="true" className="mt-0.5 w-4 shrink-0 text-center text-[22px] leading-none text-black transition-transform group-open:rotate-45">
                        +
                      </span>
                    )}
                  </span>
                );
                return (
                  <li key={i} className={`border-t border-black last:border-b ${p.uthev ? "bg-accent-light" : ""}`}>
                    {kanApnes ? (
                      <details className="group">
                        <summary className="cursor-pointer list-none px-3 py-4 hover:bg-black/[0.04] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-black [&::-webkit-details-marker]:hidden">
                          {rad}
                        </summary>
                        <div className="px-3 pb-6 pt-1">
                          {p.tekst && <Markdown kilde={p.tekst} />}
                          {(p.kommentar || tomKommentar) && (
                            <div className={`border-l-[3px] border-accent pl-4 ${p.tekst ? "mt-5" : ""}`}>
                              <p className="mb-1 text-[14px] font-semibold text-black">{kommentarmerke}</p>
                              {p.kommentar ? (
                                <Markdown kilde={p.kommentar} />
                              ) : (
                                <p className="rounded-[4px] bg-amber-100 px-2 py-1 text-[14px] text-amber-900">
                                  Ikke skrevet ennå. Feltet «Kommentar» på dette punktet i Pages CMS.
                                </p>
                              )}
                            </div>
                          )}
                        </div>
                      </details>
                    ) : (
                      <div className="px-3 py-4">{rad}</div>
                    )}
                  </li>
                );
              })}
            </ul>
          )}
          {kloss.note && (
            <div className="mt-4 max-w-[720px] text-[13.5px] leading-[1.6] text-text-muted [&_a]:font-medium [&_a]:text-text-secondary [&_a]:underline [&_a]:underline-offset-2 [&_p]:m-0 [&_p]:text-[13.5px] [&_p]:leading-[1.6]">
              <Markdown kilde={kloss.note} />
            </div>
          )}
        </Seksjon>
      );
    }

    case "kortfortalt": {
      if (!kloss.tekst) return null;
      // Samme lyse rosa felt som overskriftene i karusellene. Punktene er større enn brødteksten, så boksen kan leses alene.
      return (
        <section className="bg-background px-6 pb-2 pt-10 md:pt-12">
          <div className="mx-auto max-w-[1100px]">
            <div className="max-w-[680px] rounded-[10px] bg-accent-light px-6 py-6 sm:px-8 sm:py-7">
              <h2 className="mb-4 font-display text-[22px] leading-tight text-black sm:text-[24px]">
                {kloss.overskrift || "Kort fortalt"}
              </h2>
              <Markdown
                kilde={kloss.tekst}
                klasse="text-[17px] leading-[1.55] text-black [&_li]:pl-1 [&_ol]:space-y-3 [&_ul]:space-y-3 [&_ul]:marker:text-accent"
              />
            </div>
          </div>
        </section>
      );
    }

    case "hopplenker": {
      const lenker = (ktx.overskrifter ?? []).map((o) => ({ tekst: o, id: anker(o) })).filter((l) => l.id);
      if (lenker.length < 2) return null;
      const navn = kloss.overskrift || "Hopp til";
      // Hver lenke står på egen linje og er høy nok til å treffe med en finger.
      return (
        <section className="bg-background px-6 pb-2 pt-8">
          <div className="mx-auto max-w-[1100px]">
            <nav aria-label={navn} className="max-w-[680px]">
              <p className="mb-2 text-[15px] font-semibold text-black">{navn}</p>
              <ul className="grid gap-x-10 sm:grid-cols-2">
                {lenker.map((l) => (
                  <li key={l.id}>
                    <a href={`#${l.id}`} className={`${lenkeStil} inline-block py-1.5 text-[16px] leading-snug`}>
                      {l.tekst}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </section>
      );
    }

    case "sitat":
      if (!kloss.sitat) return null;
      return (
        <Seksjon bakgrunn={kloss.bakgrunn}>
          <figure className="max-w-[760px] border-l-[3px] border-accent pl-6 sm:pl-8">
            <blockquote className="font-display text-[24px] leading-snug text-text-primary sm:text-[30px]">
              {kloss.sitat}
            </blockquote>
            {kloss.kilde && <figcaption className="mt-4 text-[14px] text-text-muted">{kloss.kilde}</figcaption>}
          </figure>
        </Seksjon>
      );

    case "kildeliste": {
      const kilder = (kloss.kilder ?? []).filter((k) => k?.navn);
      if (kilder.length === 0) return null;
      return (
        <Seksjon bakgrunn={kloss.bakgrunn}>
          <Overskrift>{kloss.overskrift}</Overskrift>
          <ol className="max-w-[720px]">
            {kilder.map((k, i) => (
              <li key={i} className="border-t border-border py-6">
                {k.lenke ? (
                  <a
                    href={k.lenke}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-display text-[20px] leading-snug text-text-primary hover:text-black underline underline-offset-4 hover:text-accent-dark"
                  >
                    {k.navn}
                  </a>
                ) : (
                  <span className="font-display text-[20px] leading-snug text-text-primary">
                    {k.navn}
                  </span>
                )}
                {k.utgiver && <div className="mt-1 text-[13px] text-text-muted">{k.utgiver}</div>}
                {k.kommentar && <p className="mt-3 text-[15px] leading-[1.75] text-text-secondary">{k.kommentar}</p>}
                {k.bruk && (
                  <p className="mt-3 border-l-2 border-accent pl-3 text-[14px] text-text-primary">
                    <span className="font-semibold">Bruk den til:</span> {k.bruk}
                  </p>
                )}
              </li>
            ))}
          </ol>
        </Seksjon>
      );
    }

    case "knapp":
      if (!kloss.tekst || !kloss.lenke) return null;
      return (
        <Seksjon bakgrunn={kloss.bakgrunn}>
          <div className="flex max-w-[680px] flex-col items-start gap-4">
            {kloss.forklaring && <p className="text-[16px] leading-relaxed text-text-secondary">{kloss.forklaring}</p>}
            <Lenke
              href={kloss.lenke}
              className="rounded-md bg-accent px-5 py-3 text-[14px] font-semibold text-white hover:bg-accent-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              {kloss.tekst}
            </Lenke>
          </div>
        </Seksjon>
      );

    case "karuseller": {
      // Karuseller og skråblikk i samme liste. Samme oppsett på hvert kort: bilde, merkelapp, tittel,
      // én til to linjer sammendrag, og dato og antall slides. Hovedsaken øverst gjentas ikke her.
      type Omslag = {
        key: string;
        href: string;
        tittel: string;
        bilde?: string;
        merke: "Karusell" | "Skråblikk";
        ingress: string;
        meta: string;
        utkast: boolean;
      };
      const meta = (dato: string, antall: number) => [langDato(dato), `${antall} slides`].filter(Boolean).join(", ");
      const karuseller: Omslag[] = hentAlleKaruseller()
        .filter((k) => ktx.visUtkast || DEMO || !k.utkast)
        .map((k) => ({
          key: `k-${k.slug}`,
          href: `/${k.slug}`,
          tittel: k.tittel,
          bilde: k.slides[0]?.bilde,
          merke: "Karusell",
          ingress: k.ingress,
          meta: meta(k.dato, k.slides.length),
          utkast: k.utkast,
        }));
      const skraablikk: Omslag[] = hentAlleSkraablikk()
        .filter((s) => ktx.visUtkast || DEMO || !s.utkast)
        .map((s) => ({
          key: `s-${s.slug}`,
          href: `/skraablikk/${s.slug}`,
          tittel: s.tittel,
          bilde: s.slides[0]?.bilde,
          merke: "Skråblikk",
          ingress: s.ingress,
          meta: meta(s.dato, s.slides.length),
          utkast: s.utkast,
        }));
      const liste = [...karuseller, ...skraablikk]
        .filter((o) => !ktx.fremhevet?.includes(o.href))
        .slice(0, kloss.antall || 8);
      if (liste.length === 0) return null;
      return (
        <Seksjon bakgrunn={kloss.bakgrunn}>
          <Overskrift>{kloss.overskrift}</Overskrift>
          <ul className="grid grid-cols-1 gap-y-8 sm:grid-cols-3 sm:gap-x-5 sm:gap-y-10 lg:grid-cols-4">
            {liste.map((o) => (
              <li key={o.key}>
                <Link
                  href={o.href}
                  className="group flex gap-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black sm:block"
                >
                  <div className="w-[116px] shrink-0 sm:w-full">
                    {o.bilde ? (
                      <Image
                        src={o.bilde}
                        alt=""
                        width={1080}
                        height={1350}
                        sizes="(min-width: 1024px) 260px, (min-width: 640px) 33vw, 116px"
                        className="w-full rounded-[10px]"
                      />
                    ) : (
                      <div className="aspect-[4/5] rounded-[10px] bg-surface" />
                    )}
                  </div>
                  <div className="min-w-0 sm:mt-3">
                    <div className="flex flex-wrap items-center gap-2 text-[12.5px] font-semibold">
                      <span className={`rounded px-1.5 py-0.5 ${o.merke === "Skråblikk" ? "bg-rosa text-black" : "bg-black text-white"}`}>
                        {o.merke}
                      </span>
                      {o.utkast && <span className="rounded bg-amber-100 px-1.5 py-0.5 font-normal text-amber-900">Utkast</span>}
                    </div>
                    <div className="mt-2 hyphens-auto break-words text-[17px] font-extrabold leading-snug tracking-[-0.01em] text-black group-hover:underline">
                      {o.tittel}
                    </div>
                    {o.ingress && (
                      <p className="mt-1.5 line-clamp-2 text-[14.5px] leading-snug text-text-secondary sm:line-clamp-3">{o.ingress}</p>
                    )}
                    <div className="mt-1.5 text-[13px] text-text-muted">{o.meta}</div>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
          {kloss.visKnapp !== false && <KnappLenke href="/karuseller">Se alle karuseller</KnappLenke>}
        </Seksjon>
      );
    }

    case "skraablikk": {
      const liste = hentAlleSkraablikk()
        .filter((s) => ktx.visUtkast || !s.utkast)
        .slice(0, kloss.antall || 4);
      if (liste.length === 0) return null;
      return (
        <Seksjon bakgrunn={kloss.bakgrunn}>
          <Overskrift>{kloss.overskrift}</Overskrift>
          <ul className="grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-3 lg:grid-cols-4">
            {liste.map((s) => (
              <li key={s.slug}>
                <Link href={`/skraablikk/${s.slug}`} className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent">
                  {s.slides[0]?.bilde && (
                    <Image
                      src={s.slides[0].bilde}
                      alt=""
                      width={1080}
                      height={1350}
                      sizes="(min-width: 1024px) 260px, (min-width: 640px) 33vw, 50vw"
                      className="w-full rounded-[10px]"
                    />
                  )}
                  <div className="mt-3 hyphens-auto break-words text-[17px] font-extrabold leading-snug tracking-[-0.01em] text-black group-hover:underline">{s.tittel}</div>
                  <div className="mt-1 text-[13.5px] text-text-muted">
                    Med forklaringer
                    {s.utkast && <span className="ml-2 rounded bg-amber-100 px-1.5 py-0.5 text-amber-900">Utkast</span>}
                  </div>
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/skraablikk" className="mt-6 inline-block text-[15px] font-semibold text-black underline underline-offset-4 hover:text-accent">
            Alle skråblikk
          </Link>
        </Seksjon>
      );
    }

    case "temaoversikt": {
      const liste = hentAlleTema().filter((t) => ktx.visUtkast || !t.utkast);
      if (liste.length === 0) return null;
      return (
        <Seksjon bakgrunn={kloss.bakgrunn}>
          <Overskrift>{kloss.overskrift}</Overskrift>
          <ul className="grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
            {liste.map((t) => (
              <li
                key={t.slug}
                className="border-t-[3px] pt-4"
                style={{ borderTopColor: TEMAFARGER[t.temaer[0]] ?? "var(--color-text-primary)" }}
              >
                <Link
                  href={`/tema/${t.slug}`}
                  className="font-display text-[20px] leading-snug text-text-primary hover:text-accent"
                >
                  {t.tittel}
                </Link>
                {t.ingress && <p className="mt-2 text-[14px] leading-relaxed text-text-secondary">{t.ingress}</p>}
                {t.utkast && (
                  <span className="mt-2 inline-block rounded bg-amber-100 px-1.5 py-0.5 text-[12px] text-amber-900">
                    Utkast
                  </span>
                )}
              </li>
            ))}
          </ul>
        </Seksjon>
      );
    }

    case "siste_nytt": {
      if (UTKAST.kilder && !DEMO && !ktx.visUtkast) return null;
      const oversikt = await hentKildeoversikt();
      const perKilde = new Map<string, number>();
      const saker = (oversikt?.saker ?? [])
        .filter((s) => {
          if (s.kilde === "Stortinget – høringer i komiteene") return false;
          if (kloss.tema ? !s.temaer.includes(kloss.tema) : s.temaer.length === 0) return false;
          const n = perKilde.get(s.kilde) ?? 0;
          if (n >= 2) return false;
          perKilde.set(s.kilde, n + 1);
          return true;
        })
        .slice(0, kloss.antall || 6);
      if (saker.length === 0) return null;
      return (
        <Seksjon bakgrunn={kloss.bakgrunn}>
          <Overskrift>{kloss.overskrift}</Overskrift>
          <ol className="grid gap-x-8 sm:grid-cols-2">
            {saker.map((s) => (
              <li key={s.id} className="border-t border-border py-3">
                <div className="text-[12px] text-text-muted">
                  {s.kilde}, {datoTekst(s.dato)}
                </div>
                <a
                  href={s.lenke}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-0.5 line-clamp-2 text-[14.5px] font-medium leading-snug text-text-primary hover:text-accent"
                >
                  {s.tittel}
                </a>
              </li>
            ))}
          </ol>
          <Link href="/kilder" className="mt-4 inline-block text-[13px] font-semibold text-black underline underline-offset-4 hover:text-accent-dark">
            Alle saker fra kildene
          </Link>
        </Seksjon>
      );
    }

    case "kildeband": {
      if (UTKAST.kilder && !DEMO && !ktx.visUtkast) return null;
      const kilder = await hentKildeoversikt();
      if (!kilder) return null;
      return (
        <KildeBand
          saker={kilder.saker}
          utvalgt={kilder.utvalgt}
          oppdatert={kilder.oppdatert}
          tekster={{
            overskrift: kloss.overskrift,
            faneUtvalgt: kloss.faneUtvalgt,
            faneLopende: kloss.faneLopende,
            oppdatert: kloss.oppdatert,
            lenketekst: kloss.lenketekst,
          }}
        />
      );
    }

    case "analyser": {
      const om = lesInnstillinger().om;
      return <PostList posts={getAllPosts()} om={om} />;
    }

    case "siste_analyser": {
      const poster = getAllPosts().slice(0, kloss.antall || 3);
      if (poster.length === 0) return null;
      return (
        <Seksjon bakgrunn={kloss.bakgrunn}>
          <Overskrift>{kloss.overskrift || "Siste analyser"}</Overskrift>
          <ul className="grid gap-x-8 gap-y-2 md:grid-cols-3">
            {poster.map((p) => (
              <li key={p.slug} className="border-t border-black pt-4 pb-6">
                <div className="text-[14px] text-text-muted">{postDato(p.date)}</div>
                <h3 className="mt-2 font-display text-[24px] leading-[1.12]">
                  <Link href={`/innlegg/${p.slug}`} className="text-black underline-offset-[5px] hover:underline">
                    {p.title}
                  </Link>
                </h3>
                <p className="mt-3 line-clamp-3 text-[15.5px] leading-relaxed text-text-secondary">{p.summary}</p>
              </li>
            ))}
          </ul>
          <KnappLenke href="/analyser">Se alle analyser</KnappLenke>
        </Seksjon>
      );
    }

    case "feiring": {
      const Komponent = kloss.quiz?.pastander?.some((x) => x.pastand?.trim()) ? FeiringMedQuiz : Feiring;
      return (
        <Komponent
          quiz={kloss.quiz ?? {}}
          overlinje={kloss.overlinje}
          tittel={kloss.tittel}
          ingress={kloss.ingress}
          bilde={kloss.bilde}
          bildetekst={kloss.bildetekst}
          fotokreditt={
            kloss.fotokreditt ? (
              kloss.fotokredittLenke ? (
                <a href={kloss.fotokredittLenke} className="underline underline-offset-2">
                  {kloss.fotokreditt}
                </a>
              ) : (
                kloss.fotokreditt
              )
            ) : undefined
          }
          knapp={kloss.knapp}
          knappLenke={kloss.knappLenke}
          lenke={kloss.lenke}
          lenkeTil={kloss.lenkeTil}
        >
          <NewsletterForm tittel={kloss.nyhetsbrevTittel?.trim() || undefined} tekst={kloss.nyhetsbrevTekst?.trim() || undefined} />
        </Komponent>
      );
    }

    case "nyhetsbrev":
      return (
        <Seksjon bakgrunn={kloss.bakgrunn}>
          <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-[minmax(0,1fr)_400px] md:gap-12">
            <div>
              <Overskrift>{kloss.overskrift}</Overskrift>
              {kloss.tekst && (
                <div className="-mt-2 max-w-[520px] space-y-3 text-[16px] leading-relaxed text-text-secondary">
                  {avsnitt(kloss.tekst).map((a) => (
                    <p key={a}>{a}</p>
                  ))}
                </div>
              )}
            </div>
            <NewsletterForm />
          </div>
        </Seksjon>
      );

    case "om_meg": {
      if (!kloss.tekst && !kloss.navn && !kloss.bilde) return null;
      return (
        <Seksjon bakgrunn={kloss.bakgrunn}>
          <div className="grid gap-8 md:grid-cols-[300px_minmax(0,1fr)] md:gap-14">
            <div>
              {kloss.bilde ? (
                <Image
                  src={kloss.bilde}
                  alt={kloss.alt ?? ""}
                  width={900}
                  height={1125}
                  sizes="(min-width: 768px) 300px, 100vw"
                  className="w-full max-w-[300px] rounded-[10px] object-cover"
                />
              ) : (
                ktx.utkastSide && (
                  <div className="flex aspect-[4/5] w-full max-w-[300px] items-center justify-center rounded-[10px] border-2 border-dashed border-border-light p-6 text-center text-[15px] text-text-muted">
                    Plass til bilde (valgfritt). Legg det inn i Pages CMS.
                  </div>
                )
              )}
            </div>
            <div className="max-w-[640px]">
              {kloss.navn && <h2 className="font-display text-[34px] leading-tight text-black sm:text-[42px]">{kloss.navn}</h2>}
              {kloss.undertittel && <p className="mt-2 text-[17px] font-semibold text-text-secondary">{kloss.undertittel}</p>}
              {kloss.tekst && (
                <div className="mt-6">
                  <Markdown kilde={kloss.tekst} klasse="text-[17px] leading-[1.75] text-text-secondary" />
                </div>
              )}
            </div>
          </div>
        </Seksjon>
      );
    }

    case "banner": {
      // Smal stripe øverst på forsiden som peker til én sak, f.eks. en ny kommentar.
      // Som tilknyttet sak i hovedsaken: tittelen hentes fra siden hvis feltet står tomt,
      // og stripa skjules etter lansering så lenge siden den peker på er utkast.
      const lenke = kloss.lenke?.trim();
      const side = tilknyttetSide(lenke);
      const merke = kloss.merke?.trim() || "Kommentar";
      const tittel = kloss.tittel?.trim() || side?.tittel;
      const visUtkast = DEMO || ktx.visUtkast === true || ktx.utkastSide === true;
      if (!lenke || !tittel || (side?.utkast && !visUtkast)) return null;
      // Svart stripe har rosa merkelapp. I FrPs blå er merkelappen hvit, så rosa og blått ikke står mot hverandre.
      const blaa = kloss.farge === "frp";
      return (
        <div className={`${blaa ? "bg-frp" : "bg-black"} px-6`}>
          <Link
            href={lenke}
            className="group mx-auto flex max-w-[1100px] items-center gap-3 py-3.5 text-white focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white"
            data-umami-event="forside-banner"
          >
            <span className={`shrink-0 rounded px-1.5 py-0.5 text-[12.5px] font-semibold text-black ${blaa ? "bg-white" : "bg-rosa"}`}>{merke}</span>
            <span className="min-w-0 text-[17px] font-extrabold leading-snug underline-offset-4 group-hover:underline">
              {utenMerke(tittel, merke)}
            </span>
            <span aria-hidden="true" className="ml-auto shrink-0 text-[18px] leading-none">
              →
            </span>
          </Link>
        </div>
      );
    }

    case "hovedsak": {
      const kar = finnKarusell(kloss.karusell);
      // Tavla fra siden om budsjettavtalen: de seks første sakene som smakebit.
      const avtale = kloss.tavle === "budsjettavtalen" ? lesBudsjettavtalen() : null;
      const avtaleRader = avtale ? avtaleSaker(avtale) : [];
      // «mdg»: noen få saker fra MDG-siden, i MDGs grønne i stedet for rosa.
      const mdg = kloss.tavle === "mdg" ? lesMdgBordet() : null;
      const mdgRader = mdg ? mdgSaker(mdg) : [];
      const gronn = Boolean(mdg);
      // Etter lansering vises ikke en hovedsak som peker på noe som fortsatt er utkast.
      // Unntaket er sider som selv er utkast: der vises den, slik at en ny forside kan prøves ut.
      const visUtkast = DEMO || ktx.visUtkast === true || ktx.utkastSide === true;
      const utkast = avtale ? UTKAST.budsjettavtalen : mdg ? UTKAST.mdg : kar?.utkast === true;
      if (utkast && !visUtkast) return null;
      const tittel = kloss.tittel || avtale?.topp.tittel || mdg?.topp.tittel || kar?.tittel;
      if (!tittel) return null;
      const tekst =
        kloss.tekst || (avtale ? avsnitt(avtale.topp.ingress)[0] : mdg ? avsnitt(mdg.topp.ingress)[0] : kar?.ingress);
      const lenke = kloss.knappLenke || (avtale ? AVTALE_LENKE : mdg ? MDG_LENKE : kar?.href);
      const knapp =
        kloss.knapp ||
        (avtale
          ? `Se alle ${avtaleRader.length} sakene`
          : mdg
            ? `Se alle ${mdgRader.length} sakene`
            : kar
              ? "Se hele karusellen"
              : undefined);
      const harTavle = avtaleRader.length > 0 || mdgRader.length > 0;
      // Tilknyttet sak, f.eks. en kommentar. Tittelen hentes fra siden hvis feltet står tomt,
      // og linja skjules etter lansering så lenge siden den peker på er utkast.
      const tilSide = tilknyttetSide(kloss.tilknyttetLenke);
      const tilTittel = kloss.tilknyttetTittel?.trim() || tilSide?.tittel;
      const tilknyttet =
        Boolean(tilTittel && kloss.tilknyttetLenke?.trim()) && !(tilSide?.utkast && !visUtkast);
      const slides = (kar?.slides ?? []).filter((sl) => sl.bilde).slice(0, 4);
      const rader = (kloss.tall ?? [])
        .map((t) => ({
          etikett: t?.etikett?.trim() ?? "",
          verdi: Number(String(t?.verdi ?? "").replace(",", ".")),
          uthev: t?.uthev === true,
        }))
        .filter((t) => t.etikett && Number.isFinite(t.verdi) && t.verdi > 0);
      const maks = Math.max(1, ...rader.map((r) => r.verdi));
      const enhet = kloss.enhet ?? "%";
      // Grønt felt har hvit tekst og hvit knapp. Rosa felt har svart.
      const farge = gronn ? "text-white" : "text-black";
      const fokus = `focus-visible:outline-2 focus-visible:outline-offset-4 ${gronn ? "focus-visible:outline-white" : "focus-visible:outline-black"}`;
      const knappStil = `rounded-[6px] px-6 py-3.5 text-[16px] font-semibold ${
        gronn ? "bg-white text-black hover:bg-black hover:text-white" : "bg-black text-white hover:bg-white hover:text-black"
      } ${fokus}`;
      const harKnapp = Boolean(knapp && lenke);
      const harSlides = slides.length > 0 && Boolean(lenke);
      const tilknyttetLinje = (klasse: string) =>
        tilknyttet && (
          <p className={`border-t pt-4 text-[17px] leading-snug ${gronn ? "border-white" : "border-black"} ${farge} ${klasse}`}>
            <span className={`mr-2 rounded px-1.5 py-0.5 text-[12.5px] font-semibold ${gronn ? "bg-white text-black" : "bg-black text-white"}`}>
              {kloss.tilknyttetMerke?.trim() || "Kommentar"}
            </span>
            <Link
              href={kloss.tilknyttetLenke!.trim()}
              className={`font-extrabold underline underline-offset-4 ${fokus}`}
              data-umami-event="forside-hovedsak-tilknyttet"
            >
              {utenMerke(tilTittel ?? "", kloss.tilknyttetMerke?.trim() || "Kommentar")}
            </Link>
          </p>
        );
      // Kompakt: lavt felt med tittel, kort tekst og knapp, til sak nummer to på forsiden.
      if (kloss.kompakt) {
        return (
          <div className={`${gronn ? "bg-mdg" : "bg-rosa"} px-6 py-8 md:py-10`}>
            <div className="mx-auto grid max-w-[1100px] grid-cols-1 gap-5 md:grid-cols-[minmax(0,1fr)_auto] md:items-center md:gap-10">
              <div>
                {kloss.overlinje && <p className={`mb-3 text-[15px] font-semibold ${farge}`}>{kloss.overlinje}</p>}
                <h2 className={`font-display text-[26px] leading-[1.08] sm:text-[32px] ${farge}`}>{tittel}</h2>
                {utkast && (
                  <span className="mt-3 inline-block rounded bg-amber-100 px-1.5 py-0.5 text-[13px] text-amber-900">Utkast</span>
                )}
                {kloss.tekst?.trim() && (
                  <div className={`mt-3 max-w-[620px] space-y-2 text-[16.5px] leading-[1.5] ${farge}`}>
                    {avsnitt(kloss.tekst).map((a) => (
                      <p key={a}>{a}</p>
                    ))}
                  </div>
                )}
              </div>
              {harKnapp && (
                <Link href={lenke!} className={`justify-self-start ${knappStil}`} data-umami-event="forside-hovedsak-knapp">
                  {knapp}
                </Link>
              )}
              {tilknyttetLinje("md:col-span-2")}
            </div>
          </div>
        );
      }
      return (
        <div className={`${gronn ? "bg-mdg" : "bg-rosa"} px-6 pb-10 pt-8 md:py-16`}>
          <div className="mx-auto grid max-w-[1100px] grid-cols-1 gap-7 md:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] md:items-center md:gap-16">
            <div>
              {kloss.overlinje && <p className={`mb-4 text-[15px] font-semibold ${farge}`}>{kloss.overlinje}</p>}
              <h2 className={`font-display text-[31px] leading-[1.06] sm:text-[44px] lg:text-[52px] ${farge}`}>{tittel}</h2>
              {utkast && (
                <span className="mt-4 inline-block rounded bg-amber-100 px-1.5 py-0.5 text-[13px] text-amber-900">Utkast</span>
              )}
              {tekst && (
                <div className={`mt-5 max-w-[520px] space-y-3 text-[18px] leading-[1.5] ${farge} ${harSlides || harTavle ? "hidden md:block" : ""}`}>
                  {avsnitt(tekst).map((a) => (
                    <p key={a}>{a}</p>
                  ))}
                </div>
              )}
              {harKnapp && (
                <Link
                  href={lenke!}
                  className={`mt-8 hidden md:inline-block ${knappStil}`}
                  data-umami-event="forside-hovedsak-knapp"
                >
                  {knapp}
                </Link>
              )}
            </div>
            {mdg ? (
              <MdgSmakebit titler={kloss.tavleSaker} hendelse="forside-hovedsak-mdg" />
            ) : harTavle ? (
              <TavleSmakebit hendelse="forside-hovedsak-tavle" />
            ) : harSlides ? (
              <ul
                tabIndex={0}
                aria-label={`De første slidene i karusellen, ${kar!.slides.length} i alt`}
                className={`-mx-6 flex min-w-0 snap-x snap-mandatory gap-3 overflow-x-auto px-6 pb-2 [scrollbar-width:none] md:mx-0 md:px-0 md:[scrollbar-width:thin] ${fokus}`}
              >
                {slides.map((sl, i) => (
                  <li key={sl.bilde} className="w-[62%] max-w-[250px] shrink-0 snap-start md:w-[230px]">
                    <Link href={lenke!} tabIndex={-1} className="block" data-umami-event="forside-hovedsak-slide">
                      <Image
                        src={sl.bilde}
                        alt={sl.tekst}
                        width={1080}
                        height={1350}
                        priority={i < 2}
                        sizes="250px"
                        className="w-full rounded-[10px]"
                      />
                    </Link>
                  </li>
                ))}
                <li className="flex w-[44%] max-w-[180px] shrink-0 snap-start items-center">
                  <Link
                    href={lenke!}
                    tabIndex={-1}
                    className="font-display text-[22px] leading-[1.1] text-black underline underline-offset-4"
                  >
                    Se alle {kar!.slides.length} slidene
                  </Link>
                </li>
              </ul>
            ) : (
              rader.length > 0 && (
                <figure>
                  <ul className="flex flex-col gap-4">
                    {rader.map((r, i) => (
                      <li key={r.etikett}>
                        <div className="mb-1.5 text-[15px] font-semibold leading-snug text-black">{r.etikett}</div>
                        <div className="flex items-center gap-3">
                          <div className="h-8 min-w-0 flex-1">
                            <div
                              className={`soyle-voks h-full rounded-[3px] ${
                                r.uthev ? "border-2 border-black bg-white" : "bg-black"
                              }`}
                              style={{ width: `${Math.max(4, (r.verdi / maks) * 100)}%`, animationDelay: `${i * 130}ms` }}
                            />
                          </div>
                          <div className="font-display w-[84px] shrink-0 text-right text-[28px] leading-none tabular-nums text-black">
                            {r.verdi.toLocaleString("nb-NO")}
                            {enhet ? `\u00a0${enhet}` : ""}
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                  {kloss.forklaring && (
                    <figcaption className="mt-4 text-[13px] leading-snug text-black/80">{kloss.forklaring}</figcaption>
                  )}
                </figure>
              )
            )}
            {harKnapp && (
              <Link href={lenke!} className={`justify-self-start md:hidden ${knappStil}`} data-umami-event="forside-hovedsak-knapp">
                {knapp}
              </Link>
            )}
            {tilknyttetLinje("md:col-span-2")}
          </div>
        </div>
      );
    }

    case "fremhevet": {
      const side = sideFraLenke(kloss.lenke);
      const utkast = side?.utkast === true;
      // Etter lansering vises ikke et felt som peker på en side som fortsatt er utkast.
      if (utkast && !DEMO && !ktx.visUtkast) return null;
      if (!kloss.overskrift) return null;
      const rader = (kloss.lenker ?? []).filter((l) => l?.tekst?.trim());
      // Mellomtitler deler lista i grupper. Tallene løper videre fra gruppe til gruppe.
      const grupper: { tittel?: string; punkter: { nr: number; tekst: string; lenke: string }[] }[] = [];
      let nr = 0;
      for (const r of rader) {
        if (!r.lenke?.trim()) {
          grupper.push({ tittel: r.tekst, punkter: [] });
          continue;
        }
        if (grupper.length === 0) grupper.push({ punkter: [] });
        nr += 1;
        grupper[grupper.length - 1].punkter.push({ nr, tekst: r.tekst!, lenke: r.lenke.trim() });
      }
      const fokus = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rosa";
      return (
        <section className="bg-black px-6 py-14 text-white md:py-20">
          <div className="mx-auto grid max-w-[1100px] gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
            <div>
              <h2 className="font-display text-[38px] leading-[1.02] sm:text-[48px]">
                {kloss.lenke ? (
                  <Link href={kloss.lenke} className={`underline-offset-[6px] hover:underline ${fokus}`}>
                    {kloss.overskrift}
                  </Link>
                ) : (
                  kloss.overskrift
                )}
              </h2>
              {utkast && (
                <span className="mt-4 inline-block rounded bg-amber-100 px-1.5 py-0.5 text-[13px] text-amber-900">Utkast</span>
              )}
              {kloss.tekst && (
                <div className="mt-5 max-w-[440px] space-y-3 text-[18px] leading-[1.55] text-white/85">
                  {avsnitt(kloss.tekst).map((a) => (
                    <p key={a}>{a}</p>
                  ))}
                </div>
              )}
              {kloss.merknad && <p className="mt-3 text-[15px] font-semibold text-rosa">{kloss.merknad}</p>}
              {kloss.knapp && kloss.knappLenke && (
                <Link
                  href={kloss.knappLenke}
                  className={`mt-8 inline-block rounded-[6px] bg-rosa px-6 py-3.5 text-[16px] font-semibold text-black hover:bg-white ${fokus}`}
                  data-umami-event="forside-fremhevet-knapp"
                >
                  {kloss.knapp}
                </Link>
              )}
            </div>
            {grupper.length > 0 && (
              <div className="grid gap-10 sm:grid-cols-2 sm:gap-8">
                {grupper.map((g, i) => (
                  <div key={i} className={kloss.seAlle && i > 0 ? "hidden sm:block" : undefined}>
                    {g.tittel && <h3 className="mb-1 text-[15px] font-semibold text-rosa">{g.tittel}</h3>}
                    <ol>
                      {g.punkter.map((p) => (
                        <li key={p.lenke} className="border-t border-white/25 last:border-b">
                          <Link href={p.lenke} className={`group flex gap-4 py-4 ${fokus}`}>
                            <span aria-hidden="true" className="font-display w-7 shrink-0 text-[22px] leading-[1.25] tabular-nums text-rosa">
                              {p.nr}
                            </span>
                            <span className="text-[17px] font-semibold leading-snug group-hover:underline group-hover:underline-offset-4">
                              <span className="sr-only">{p.nr}. </span>
                              {p.tekst}
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ol>
                  </div>
                ))}
                {kloss.seAlle && kloss.lenke && grupper.length > 1 && (
                  <Link
                    href={kloss.lenke}
                    className={`-mt-4 justify-self-start text-[16px] font-semibold text-white underline underline-offset-4 sm:hidden ${fokus}`}
                  >
                    {kloss.seAlle}
                  </Link>
                )}
              </div>
            )}
          </div>
        </section>
      );
    }

    case "utforsk": {
      const tema = hentAlleTema().filter((t) => DEMO || !t.utkast);
      type Punkt = { tittel: string; tekst: string; href: string; utkast?: boolean };
      const alle: Punkt[] = [
        { tittel: "Trappa til toppen", tekst: "Hvor står du i inntektstrappa, og hvor mye skatt betaler de på toppen?", href: "/trappa", utkast: UTKAST.trappa },
        { tittel: "Statsbudsjettet", tekst: "Hvor pengene kommer fra, og hva de går til.", href: "/statsbudsjett", utkast: UTKAST.statsbudsjett },
        ...(lesSide("grunnkurs-i-ulikhet")
          ? [{ tittel: "Grunnkurs i økonomisk ulikhet", tekst: "Åtte korte sider om ulikhet i Norge, steg for steg og med kilder.", href: "/grunnkurs-i-ulikhet", utkast: lesSide("grunnkurs-i-ulikhet")?.utkast }]
          : []),
        ...tema.map((t) => ({ tittel: t.tittel, tekst: t.ingress || "Alt om temaet, samlet på ett sted.", href: `/tema/${t.slug}`, utkast: t.utkast })),
        { tittel: "Nytt fra kildene", tekst: "Rapporter og tall fra SSB, regjeringen, Stortinget og andre.", href: "/kilder", utkast: UTKAST.kilder },
        { tittel: "Om valgogpolitikk", tekst: "Hvem som står bak, og hvordan jeg jobber med kildene.", href: "/om", utkast: lesSide("om")?.utkast },
      ];
      const punkter = alle.filter((p) => (DEMO || !p.utkast) && !ktx.fremhevet?.includes(p.href));
      return (
        <Seksjon bakgrunn={kloss.bakgrunn}>
          <Overskrift>{kloss.overskrift || "Utforsk"}</Overskrift>
          <ul className="grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
            {punkter.map((p) => (
              <li key={p.href} className="border-t border-black">
                <Link href={p.href} className="group block py-5 pr-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black">
                  <span className="block text-[21px] font-extrabold leading-snug tracking-[-0.015em] text-black group-hover:underline">
                    {p.tittel}
                  </span>
                  <span className="mt-1.5 block text-[15.5px] leading-relaxed text-text-secondary">{p.tekst}</span>
                  {p.utkast && <span className="mt-2 inline-block rounded bg-amber-100 px-1.5 py-0.5 text-[13px] text-amber-900">Utkast</span>}
                </Link>
              </li>
            ))}
          </ul>
        </Seksjon>
      );
    }

    case "samarbeid": {
      const epost = (kloss.epost || "valgogpolitikk@proton.me").trim();
      return (
        <Seksjon bakgrunn={kloss.bakgrunn}>
          <div className="grid gap-6 border-t border-black pt-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-end md:gap-12">
            <div>
              <h2 className="font-display text-[30px] leading-tight text-black sm:text-[36px]">
                {kloss.overskrift || "Samarbeid og tips"}
              </h2>
              {kloss.tekst && (
                <div className="mt-4 max-w-[560px] space-y-3 text-[18px] leading-[1.55] text-text-secondary">
                  {avsnitt(kloss.tekst).map((a) => (
                    <p key={a}>{a}</p>
                  ))}
                </div>
              )}
            </div>
            <div className="flex flex-col items-start gap-2">
              <a
                href={`mailto:${epost}`}
                className="rounded-[6px] bg-black px-6 py-3.5 text-[16px] font-semibold text-white hover:bg-text-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
                data-umami-event="samarbeid-epost"
              >
                {kloss.knapp || "Send en melding"}
              </a>
              <span className="text-[14px] text-text-muted">{epost}</span>
            </div>
          </div>
        </Seksjon>
      );
    }

    default:
      return null;
  }
}

// En tabell eller en liste som kan åpnes, uten egen overskrift, hører til seksjonen over når de har samme bakgrunn.
// Det samme gjelder tekst uten overskrift rett etter en slik kloss. Andre klosser står som før.
type Sak = { tittel: string; lenke?: string; tekst?: string; bilde?: string; bildeAlt?: string; bildeKreditt?: string; bildeFokus?: string; utkast: boolean };

/** Saker som peker på et utkast, vises bare mens oversiktssiden selv er utkast. Da er de merket «Utkast». */
function synligeSaker(kloss: Extract<Kloss, { type: "saksliste" }>, ktx: KlossKontekst): Sak[] {
  return (kloss.saker ?? [])
    .map((sak) => {
      const side = sak.lenke ? tilknyttetSide(sak.lenke) : null;
      return { ...sak, tittel: sak.tittel || side?.tittel || "", utkast: side?.utkast === true };
    })
    .filter((sak) => sak.tittel && (!sak.utkast || ktx.utkastSide || DEMO));
}

/**
 * Lite bilde til høyre for saken i en vanlig liste (f.eks. mytene på forsiden). Teksten flyter rundt bildet,
 * så raden blir nesten ikke høyere. Bildet peker samme sted som tittelen, men er skjult for tastatur og skjermleser.
 */
function Minibilde({ sak }: { sak: Sak }) {
  const bilde = (
    <Image
      src={sak.bilde!}
      alt=""
      width={240}
      height={240}
      sizes="104px"
      className={`size-[84px] rounded-[6px] border border-black object-cover sm:size-[104px] ${FOKUS[sak.bildeFokus ?? ""] ?? ""}`}
    />
  );
  return sak.lenke ? (
    <Link href={sak.lenke} tabIndex={-1} aria-hidden="true" className="float-right mb-1 ml-4 block">
      {bilde}
    </Link>
  ) : (
    <span className="float-right mb-1 ml-4 block">{bilde}</span>
  );
}

function Saksrader({ saker, klasse = "" }: { saker: Sak[]; klasse?: string }) {
  return (
    <ul className={klasse}>
      {saker.map((sak, i) => (
        <li key={i} className="flow-root border-t border-black py-5 last:border-b">
          {sak.bilde && <Minibilde sak={sak} />}
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            {sak.lenke ? (
              <Lenke
                href={sak.lenke}
                className="font-display text-[20px] leading-snug text-black underline decoration-2 underline-offset-4 hover:text-accent-dark sm:text-[22px]"
              >
                {sak.tittel}
              </Lenke>
            ) : (
              <span className="font-display text-[20px] leading-snug text-text-muted sm:text-[22px]">{sak.tittel}</span>
            )}
            {!sak.lenke && <span className="text-[13px] font-semibold text-text-muted">Kommer</span>}
            {sak.utkast && <span className="rounded-[4px] bg-amber-100 px-1.5 py-0.5 text-[12px] font-semibold text-amber-900">Utkast</span>}
          </div>
          {sak.tekst && <p className="mt-2 max-w-[640px] text-[15px] leading-[1.7] text-text-secondary">{sak.tekst}</p>}
        </li>
      ))}
    </ul>
  );
}

/** Har minst én sak bilde, tegnes lista som en nyhetsflate i stedet for en liste. */
function harBilder(saker: Sak[]) {
  return saker.some((s) => s.bilde);
}

type Kortform = "topp" | "smal" | "bred" | "liggende";

const FOKUS: Record<string, string> = { venstre: "object-left", hoyre: "object-right", topp: "object-top", bunn: "object-bottom" };

/** «Foto: A / Unsplash» og «Foto: B / Unsplash» → «A og B / Unsplash». Ulike kilder står hver for seg. */
function samletKreditt(saker: Sak[]) {
  const alle = [...new Set(saker.map((s) => (s.bildeKreditt ?? "").trim().replace(/^foto:\s*/i, "")).filter(Boolean))];
  const kilder = new Map<string, string[]>();
  for (const k of alle) {
    const skille = k.lastIndexOf(" / ");
    const [navn, kilde] = skille > 0 ? [k.slice(0, skille), k.slice(skille + 3)] : [k, ""];
    kilder.set(kilde, [...(kilder.get(kilde) ?? []), navn]);
  }
  const liste = (navn: string[]) => (navn.length > 1 ? `${navn.slice(0, -1).join(", ")} og ${navn[navn.length - 1]}` : navn[0]);
  return [...kilder].map(([kilde, navn]) => (kilde ? `${liste(navn)} / ${kilde}` : liste(navn))).join(". ");
}

function Sakskort({ sak, form, merke }: { sak: Sak; form: Kortform; merke?: string }) {
  const merker = (
    <>
      {!sak.lenke && <span className="text-[13px] font-semibold text-text-muted">Kommer</span>}
      {sak.utkast && <span className="rounded-[4px] bg-amber-100 px-1.5 py-0.5 text-[12px] font-semibold text-amber-900">Utkast</span>}
    </>
  );
  const fokus = FOKUS[sak.bildeFokus ?? ""] ?? "";
  // Merket (f.eks. «Myte») ligger oppå bildet. Det står foran tittelen i koden, så skjermlesere leser «Myte» først.
  const bildemerke = merke && sak.bilde && (
    <p className="absolute left-3 top-3 z-10 rounded-[4px] bg-black px-2.5 py-1 text-[13px] font-semibold leading-none text-white">{merke}</p>
  );
  // Hele kortet er trykkbart: lenken ligger på tittelen og strekkes ut over kortet.
  const tittel = (klasse: string) => (
    <h2 className={`font-display text-black ${klasse}`}>
      {sak.lenke ? (
        <Lenke
          href={sak.lenke}
          className="decoration-[0.06em] underline-offset-[0.14em] after:absolute after:inset-0 after:z-20 after:content-[''] hover:underline focus-visible:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black group-hover:underline"
        >
          {sak.tittel}
        </Lenke>
      ) : (
        <span className="text-text-muted">{sak.tittel}</span>
      )}
    </h2>
  );

  if (form === "topp") {
    return (
      <article className="group relative overflow-hidden rounded-[6px] border border-black bg-rosa">
        {bildemerke}
        {sak.bilde && (
          <Image
            src={sak.bilde}
            alt={sak.bildeAlt ?? ""}
            width={1600}
            height={900}
            preload
            sizes="(min-width: 1148px) 1100px, 100vw"
            className={`aspect-[16/10] w-full border-b border-black object-cover sm:aspect-[2/1] lg:aspect-[2.2/1] ${fokus}`}
          />
        )}
        <div className="px-5 pb-6 pt-5 sm:px-8 sm:pb-9 sm:pt-7">
          {tittel("text-[31px] leading-[1.06] sm:text-[46px] lg:text-[60px] lg:leading-[1.02]")}
          {sak.tekst && <p className="mt-3 max-w-[760px] text-[17px] leading-[1.5] text-black sm:mt-4 sm:text-[20px]">{sak.tekst}</p>}
          <div className="mt-2 flex gap-2 empty:hidden">{merker}</div>
        </div>
      </article>
    );
  }

  const liggende = form === "liggende";
  // Smalt og bredt kort i samme rad får like høye bilder: 8:9 i en tredel er like høyt som 16:9 i to tredeler.
  const format = form === "smal" ? "md:aspect-[8/9]" : "md:aspect-[16/9]";
  return (
    <article className={`group relative ${liggende ? "md:grid md:grid-cols-2 md:items-center md:gap-8" : ""}`}>
      {bildemerke}
      {sak.bilde && (
        <Image
          src={sak.bilde}
          alt={sak.bildeAlt ?? ""}
          width={1600}
          height={1066}
          sizes={form === "smal" ? "(min-width: 1148px) 356px, (min-width: 768px) 33vw, 100vw" : "(min-width: 1148px) 712px, (min-width: 768px) 66vw, 100vw"}
          className={`aspect-[3/2] w-full rounded-[6px] border border-black object-cover ${format} ${fokus}`}
        />
      )}
      <div className={sak.bilde && !liggende ? "mt-4" : sak.bilde ? "mt-4 md:mt-0" : "border-t border-black pt-4"}>
        {tittel(form === "smal" ? "text-[25px] leading-[1.12] md:text-[24px] lg:text-[27px]" : "text-[25px] leading-[1.12] md:text-[30px] lg:text-[36px] lg:leading-[1.08]")}
        {sak.tekst && <p className="mt-2.5 max-w-[640px] text-[16px] leading-[1.55] text-text-secondary">{sak.tekst}</p>}
        <div className="mt-2 flex gap-2 empty:hidden">{merker}</div>
      </div>
    </article>
  );
}

/**
 * Nyhetsflate: første sak stort øverst, resten to og to i bredden. Første rad har det brede kortet til venstre,
 * neste rad til høyre, og så videre. En sak som blir alene til slutt, får bildet ved siden av teksten.
 * På telefon står alt under hverandre. «mellom» (f.eks. påmelding til nyhetsbrevet) står etter første rad, altså etter sak tre.
 */
function Nyhetsflate({ saker, merke, mellom }: { saker: Sak[]; merke?: string; mellom?: ReactNode }) {
  const [topp, ...resten] = saker;
  const rader: Sak[][] = [];
  for (let i = 0; i < resten.length; i += 2) rader.push(resten.slice(i, i + 2));
  const kreditt = samletKreditt(saker);
  return (
    <div>
      <Sakskort sak={topp} form="topp" merke={merke} />
      {rader.map((rad, i) => {
        const bredForst = i % 2 === 0;
        return (
          <div key={i}>
            {rad.length === 2 ? (
              <div className={`mt-10 grid gap-x-8 gap-y-10 md:mt-12 ${bredForst ? "md:grid-cols-[2fr_1fr]" : "md:grid-cols-[1fr_2fr]"}`}>
                <Sakskort sak={rad[0]} form={bredForst ? "bred" : "smal"} merke={merke} />
                <Sakskort sak={rad[1]} form={bredForst ? "smal" : "bred"} merke={merke} />
              </div>
            ) : (
              <div className="mt-10 md:mt-12">
                <Sakskort sak={rad[0]} form="liggende" merke={merke} />
              </div>
            )}
            {i === 0 && mellom}
          </div>
        );
      })}
      {kreditt && <p className="mt-8 text-[12.5px] leading-[1.5] text-text-muted">Foto: {kreditt}</p>}
    </div>
  );
}

/** Påmelding til nyhetsbrevet inne i nyhetsflaten: overskriften og skjemaet på én linje, med strek over og under. */
function NyhetsbrevIFlaten({ kloss }: { kloss: Extract<Kloss, { type: "nyhetsbrev" }> }) {
  return (
    <aside className="mt-10 grid items-center gap-5 border-y border-black py-7 md:mt-12 md:grid-cols-[minmax(0,1fr)_400px] md:gap-12 md:py-8">
      <div>
        {kloss.overskrift && <h2 className="font-display text-[25px] leading-[1.12] text-black md:text-[30px]">{kloss.overskrift}</h2>}
        {kloss.tekst && (
          <div className="mt-2.5 hidden max-w-[520px] space-y-3 text-[16px] leading-relaxed text-text-secondary md:block">
            {avsnitt(kloss.tekst).map((a) => (
              <p key={a}>{a}</p>
            ))}
          </div>
        )}
      </div>
      <NewsletterForm />
    </aside>
  );
}

/**
 * Oversiktsside: et vanlig toppfelt som følges rett av en saksliste uten egen overskrift.
 * Da er lista selve innholdet. På brede skjermer står den ved siden av tittelen, så leseren ser sakene med en gang.
 * På telefon står den rett under ingressen, uten strek og ekstra luft imellom.
 */
function erOversiktstopp(topp: Kloss | undefined, liste: Kloss | undefined) {
  return (
    topp?.type === "toppfelt" && topp.farge !== "rosa" && !topp.bilde && !topp.bokrygger &&
    liste?.type === "saksliste" && !liste.overskrift && !liste.tekst && !liste.merke && (liste.saker ?? []).length > 0
  );
}

function Oversiktstopp({
  topp,
  liste,
  nyhetsbrev,
  ktx,
}: {
  topp: Extract<Kloss, { type: "toppfelt" }>;
  liste: Extract<Kloss, { type: "saksliste" }>;
  /** Påmeldingen som står rett etter lista. På en nyhetsside tegnes den inne i flaten, etter sak tre. */
  nyhetsbrev?: Extract<Kloss, { type: "nyhetsbrev" }>;
  ktx: KlossKontekst;
}) {
  const saker = synligeSaker(liste, ktx);
  if (harBilder(saker)) {
    // Nyhetsside: sidens tittel står som en liten linje øverst, og sakene med bilder er selve siden.
    // Dato og «Del» står til høyre for tittelen på brede skjermer. På telefon står de under sakene, så første sak kommer høyere.
    return (
      <div className="border-b border-black bg-white px-6 pb-12 pt-5 md:pb-16 md:pt-6">
        <div className="mx-auto grid max-w-[1100px] md:grid-cols-[minmax(0,1fr)_auto] md:gap-x-8">
          <header className="order-1 mb-4">
            {topp.overlinje && <p className="mb-1 text-[14px] font-semibold text-black">{topp.overlinje}</p>}
            {topp.tittel && <h1 className="font-display text-[24px] leading-[1.1] text-black sm:text-[28px]">{topp.tittel}</h1>}
            {topp.ingress && <p className="mt-1 max-w-[620px] text-[16px] leading-[1.5] text-text-secondary">{topp.ingress}</p>}
          </header>
          <div className="order-3 mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 md:order-2 md:mb-4 md:mt-0 md:self-end">
            <SistOppdatert dato={ktx.oppdatert} klasse="text-[14px] text-text-muted" />
            {ktx.del && <Del tittel={ktx.del.tittel} lenke={ktx.del.lenke} sted="topp" />}
          </div>
          <div className="order-2 md:order-3 md:col-span-2">
            <Nyhetsflate saker={saker} merke={liste.kortmerke?.trim()} mellom={nyhetsbrev && <NyhetsbrevIFlaten kloss={nyhetsbrev} />} />
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className="border-b border-black bg-white px-6 py-10 md:py-14">
      <div className="mx-auto grid max-w-[1100px] gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16">
        <div>
          {topp.overlinje && <p className="mb-5 text-[15px] font-semibold text-black">{topp.overlinje}</p>}
          {topp.tittel && <h1 className="font-display text-[42px] leading-[1.02] text-black sm:text-[56px] lg:text-[60px]">{topp.tittel}</h1>}
          {topp.ingress && <p className="mt-6 max-w-[520px] text-[18px] leading-[1.55] text-text-secondary">{topp.ingress}</p>}
          <SistOppdatert dato={ktx.oppdatert} klasse="mt-6 text-[15px] text-text-secondary" />
          {ktx.del && <Del tittel={ktx.del.tittel} lenke={ktx.del.lenke} sted="topp" klasse="mt-6" />}
        </div>
        <Saksrader saker={saker} klasse="lg:mt-2" />
      </div>
    </div>
  );
}

/**
 * På en nyhetsside (oversikt der sakene har bilder) med fire saker eller flere flyttes påmeldingen til nyhetsbrevet,
 * når den står rett etter lista, inn i flaten: etter sak tre. Ellers ville den havnet langt nede på telefon.
 * «listeNr» er plassen til sakslista. Gir klossen som skal flyttes, ellers undefined.
 */
function nyhetsbrevIFlaten(seksjoner: Kloss[], listeNr: number, ktx: KlossKontekst) {
  const liste = seksjoner[listeNr];
  const brev = seksjoner[listeNr + 1];
  if (liste?.type !== "saksliste" || brev?.type !== "nyhetsbrev" || !erOversiktstopp(seksjoner[listeNr - 1], liste)) return undefined;
  const saker = synligeSaker(liste, ktx);
  return harBilder(saker) && saker.length >= 4 ? brev : undefined;
}

function fortsetter(forrige: Kloss | undefined, k: Kloss) {
  if (!forrige || forrige.type === "toppfelt" || !("bakgrunn" in forrige)) return false;
  const lik = ("bakgrunn" in k ? k.bakgrunn ?? "hvit" : "") === (forrige.bakgrunn ?? "hvit");
  if (!lik) return false;
  if (k.type === "tabell" || k.type === "utdypingsliste") return !k.overskrift;
  // En saksliste uten egen overskrift rett under nøkkeltall hører til de samme tallene (f.eks. «Del 1» på /frp).
  if (k.type === "saksliste" && forrige.type === "nokkeltall") return !k.overskrift && !k.merke;
  return k.type === "tekst" && !k.overskrift && (forrige.type === "tabell" || forrige.type === "utdypingsliste");
}

// Klossene som viser overskriften sin med anker. Kilder, nyhetsbrev og knapper er ikke med i «Hopp til».
function overskrifterUnder(klosser: Kloss[]): string[] {
  return klosser.flatMap((k) =>
    (k.type === "tekst" || k.type === "tabell" || k.type === "utdypingsliste" || k.type === "saksliste") && k.overskrift?.trim()
      ? [k.overskrift.trim()]
      : [],
  );
}

export default function Klosser({ seksjoner, ktx = {} }: { seksjoner: Kloss[]; ktx?: KlossKontekst }) {
  // Det som alt er løftet fram på siden (Grunnkurs-feltet, hovedsaken), gjentas ikke i listene under.
  const fremhevet = seksjoner.flatMap((k) => {
    if (k.type === "fremhevet" && k.lenke) return [k.lenke.trim()];
    if (k.type === "hovedsak") return [finnKarusell(k.karusell)?.href ?? ""].filter(Boolean);
    return [];
  });
  const medFremhevet = { ...ktx, fremhevet };
  return (
    <>
      {seksjoner.map((k, i) => {
        const neste = seksjoner[i + 1];
        if (k.type === "toppfelt" && neste?.type === "saksliste" && erOversiktstopp(k, neste)) {
          return <Oversiktstopp key={i} topp={k} liste={neste} nyhetsbrev={nyhetsbrevIFlaten(seksjoner, i + 1, medFremhevet)} ktx={medFremhevet} />;
        }
        // Lista er alt vist ved siden av tittelen.
        if (k.type === "saksliste" && erOversiktstopp(seksjoner[i - 1], k)) return null;
        // Påmeldingen er alt vist inne i nyhetsflaten.
        if (k.type === "nyhetsbrev" && nyhetsbrevIFlaten(seksjoner, i - 1, medFremhevet) === k) return null;
        const overskrifter = k.type === "hopplenker" ? overskrifterUnder(seksjoner.slice(i + 1)) : undefined;
        return <EnKloss key={i} kloss={k} ktx={{ ...medFremhevet, fortsetter: fortsetter(seksjoner[i - 1], k), overskrifter }} />;
      })}
    </>
  );
}
