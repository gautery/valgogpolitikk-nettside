import Link from "next/link";
import Del from "@/components/Del";
import Klosser, { Markdown } from "@/components/klosser/Klosser";
import TavleSmakebit from "@/components/partibudsjett/TavleSmakebit";
import {
  AVTALE_LENKE,
  avtaleSaker,
  lesBudsjettavtalen,
} from "@/lib/budsjettavtalen";
import type { Loftetabell, Motstilling, Tekst, Toppfelt } from "@/lib/klosser";
import { norskDato } from "@/lib/seo";
import { lesForside, utenMerke, type Side } from "@/lib/sider";
import { DEMO, UTKAST } from "@/lib/utkast";

// Oppsettet for kommentarer: merkelapp og dato over tittelen, brødtekst i lesebredde med større første avsnitt, og saken kommentaren handler om
// ved siden av (under på mobil). Innholdet er de samme klossene som på andre sider:
// ett toppfelt og én eller flere tekstklosser. Sitat i teksten (>) blir uthevet sitat.

const BRODTEKST = [
  "max-w-[660px] text-[18.5px] leading-[1.7] text-text-primary",
  "[&>p]:mb-6",
  "[&>blockquote]:my-9 [&>blockquote]:border-l-[6px] [&>blockquote]:!border-rosa [&>blockquote]:pl-5 [&>blockquote]:!not-italic",
  "[&>blockquote]:font-display [&>blockquote]:text-[26px] [&>blockquote]:leading-[1.15] [&>blockquote]:text-black",
].join(" ");
// Avsnitt der hele teksten er i fet skrift, vises litt større. Slik kan en enkelt setning løftes fram fra Pages CMS.
const UTHEVET =
  "[&>p[data-hel-uthevet]]:mt-8 [&>p[data-hel-uthevet]]:text-[23px] [&>p[data-hel-uthevet]]:leading-[1.35] [&>p[data-hel-uthevet]]:text-black";
// Første avsnitt vises større. Åpner teksten med to avsnitt som begge har linjeskift (linjer satt opp mot hverandre),
// får det andre samme størrelse som det første.
const INGRESS = [
  "[&>p:first-child]:text-[21px] [&>p:first-child]:font-medium [&>p:first-child]:leading-[1.5] [&>p:first-child]:text-black",
  "[&>p:first-child:has(br)+p:has(br)]:text-[21px] [&>p:first-child:has(br)+p:has(br)]:font-medium",
  "[&>p:first-child:has(br)+p:has(br)]:leading-[1.5] [&>p:first-child:has(br)+p:has(br)]:text-black",
].join(" ");
const FOKUS =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black";

/** Kommentaroppsettet passer når siden er ett toppfelt fulgt av rene tekstklosser. */
export function passerSomKommentar(s: Side) {
  const [topp, ...resten] = s.seksjoner;
  return (
    s.mal === "kommentar" &&
    topp?.type === "toppfelt" &&
    resten.length > 0 &&
    resten.every(
      (k) =>
        (k.type === "tekst" && !k.graf) ||
        k.type === "motstilling" ||
        k.type === "loftetabell",
    )
  );
}

/** Lovnad og budsjett satt opp mot hverandre, i ett lyst panel. Sakene står side om side på stor skjerm. */
function MotstillingVisning({ par }: { par: NonNullable<Motstilling["par"]> }) {
  return (
    <div className="mb-10 max-w-[900px] rounded-[6px] bg-surface p-5 md:p-7">
      <div className={`grid gap-8 ${par.length > 1 ? "md:grid-cols-2 md:gap-10" : ""}`}>
        {par.map((p, i) => (
          <div key={i}>
            {p.navn && <h2 className="mb-4 font-display text-[24px] leading-[1.1] text-black">{p.navn}</h2>}
            <p className="text-[14px] font-semibold text-black">Lovet</p>
            <p className="mt-1 text-[19px] font-medium leading-[1.4] text-black">{p.lovet}</p>
            {p.lovetEtikett && <p className="mt-1 text-[14px] leading-[1.4] text-text-muted">{p.lovetEtikett}</p>}
            <div className="my-4 border-t border-border-light" />
            <p className="text-[14px] font-semibold text-black">Budsjettet</p>
            <p className="mt-1 text-[19px] leading-[1.4] text-black">{p.budsjett}</p>
            {p.budsjettEtikett && <p className="mt-1 text-[14px] leading-[1.4] text-text-muted">{p.budsjettEtikett}</p>}
          </div>
        ))}
      </div>
    </div>
  );
}

/** Løftene sortert etter kostnad. På mobil står hver rad som et kort. */
function LoftetabellVisning({ t }: { t: Loftetabell }) {
  const rader = [...(t.rader ?? [])].sort(
    (a, b) => (b.mrd ?? 0) - (a.mrd ?? 0),
  );
  return (
    <section id="lofter" className="scroll-mt-24">
      {t.overskrift && (
        <h2 className="mb-4 font-display text-[28px] leading-[1.1] text-black">
          {t.overskrift}
        </h2>
      )}
      {t.tekst && <Markdown kilde={t.tekst} klasse={BRODTEKST} />}
      <div className="mt-6 max-w-[900px] border-t-2 border-black">
        <div
          aria-hidden="true"
          className="hidden grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)_minmax(0,1.3fr)] gap-x-8 border-b border-black py-2 text-[14px] font-semibold text-text-secondary md:grid"
        >
          <span>Løfte og kostnad per år</span>
          <span>Programmet sier</span>
          <span>FrPs budsjett</span>
        </div>
        <ol>
          {rader.map((r, i) => (
            <li
              key={i}
              className="grid gap-x-8 gap-y-3 border-b border-black py-5 md:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)_minmax(0,1.3fr)]"
            >
              <div>
                <p className="font-display text-[21px] leading-[1.15] text-black">
                  {r.navn}
                </p>
                <p className="mt-1 text-[19px] font-semibold text-black">
                  {r.belop}
                </p>
              </div>
              <div>
                <p className="text-[13px] font-semibold text-text-secondary md:hidden">
                  Programmet sier
                </p>
                <p className="text-[16.5px] leading-[1.5] text-text-primary">
                  {r.programmet || "–"}
                </p>
              </div>
              <div>
                <p className="text-[13px] font-semibold text-text-secondary md:hidden">
                  FrPs budsjett
                </p>
                <p className="text-[16.5px] leading-[1.5] text-text-primary">
                  {r.budsjettet || "–"}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
      {t.sum && (
        <Markdown
          kilde={t.sum}
          klasse="mt-6 max-w-[660px] text-black [&>p]:mb-0 [&_strong]:font-display [&_strong]:text-[26px] [&_strong]:leading-[1.15]"
        />
      )}
      {t.kilder && (
        <Markdown
          kilde={t.kilder}
          klasse="mt-6 max-w-[660px] text-[15px] leading-[1.6] text-text-secondary"
        />
      )}
    </section>
  );
}

export default function KommentarSide({
  s,
  del,
}: {
  s: Side;
  del?: { tittel: string; lenke: string };
}) {
  const topp = s.seksjoner[0] as Toppfelt;
  const tekster = s.seksjoner.slice(1) as (Tekst | Motstilling | Loftetabell)[];
  // «Kommentar, 29. november 2026» → «29. november 2026». Merkelappen står for seg.
  const dato = (topp.overlinje ?? "")
    .replace(/^\s*kommentar\s*[,:–—-]?\s*/i, "")
    .trim();
  const tittel = utenMerke(topp.tittel || s.tittel, "Kommentar");
  // Lenker kommentaren til siden om budsjettavtalen, vises tavla ved siden av i stedet for en knapp.
  const medTavle =
    tekster.some((t) => t.type === "tekst" && t.knappLenke === AVTALE_LENKE) &&
    (DEMO || !UTKAST.budsjettavtalen);
  const avtale = medTavle ? lesBudsjettavtalen() : null;
  const nyhetsbrev = lesForside()
    .seksjoner.filter((k) => k.type === "nyhetsbrev")
    .slice(0, 1);

  return (
    <>
      <header className="border-b border-black bg-white px-6 pb-9 pt-10 md:pb-12 md:pt-14">
        <div className="mx-auto max-w-[1100px]">
          <p className="mb-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[15px] font-semibold text-black">
            <span className="rounded bg-black px-2 py-0.5 text-[13px] text-white">
              Kommentar
            </span>
            {dato &&
              (norskDato(dato) ? (
                <time dateTime={norskDato(dato)}>{dato}</time>
              ) : (
                <span>{dato}</span>
              ))}
          </p>
          <h1 className="max-w-[860px] font-display text-[38px] leading-[1.03] text-black sm:text-[54px] lg:text-[64px]">
            {tittel}
          </h1>
          {topp.ingress && (
            <p className="mt-6 max-w-[660px] text-[20px] leading-[1.5] text-black">
              {topp.ingress}
            </p>
          )}
          {topp.hoppTekst && topp.hoppLenke && (
            <Link
              href={topp.hoppLenke}
              className={`mt-6 flex max-w-[660px] items-start gap-3 rounded-[6px] border border-black px-4 py-3 text-[17px] font-semibold leading-[1.35] text-black hover:bg-surface ${FOKUS}`}
              data-umami-event="kommentar-hopp"
            >
              <span aria-hidden="true" className="mt-px shrink-0">↓</span>
              <span>{topp.hoppTekst}</span>
            </Link>
          )}
          {del && (
            <Del
              tittel={del.tittel}
              lenke={del.lenke}
              sted="topp"
              klasse="mt-6"
            />
          )}
        </div>
      </header>

      <div className="bg-white px-6 py-10 md:py-14">
        <div
          className={`mx-auto grid max-w-[1100px] grid-cols-1 gap-12 ${
            avtale
              ? "lg:grid-cols-[minmax(0,660px)_minmax(0,1fr)] lg:gap-16"
              : ""
          }`}
        >
          <article>
            {tekster.map((t, i) =>
              t.type === "motstilling" ? (
                <div key={i} className={i > 0 ? "mt-10" : undefined}>
                  <MotstillingVisning par={t.par ?? []} />
                </div>
              ) : t.type === "loftetabell" ? (
                <div key={i} className={i > 0 ? "mt-10" : undefined}>
                  <LoftetabellVisning t={t} />
                </div>
              ) : (
                <div key={i} className={i > 0 ? "mt-10" : undefined}>
                  {t.overskrift && (
                    <h2 className="mb-4 font-display text-[28px] leading-[1.1] text-black">
                      {t.overskrift}
                    </h2>
                  )}
                  {t.tekst && (
                    <Markdown
                      kilde={t.tekst}
                      klasse={`${BRODTEKST} ${UTHEVET} ${i === 0 ? INGRESS : ""}`}
                    />
                  )}
                  {t.knapp &&
                    t.knappLenke &&
                    !(avtale && t.knappLenke === AVTALE_LENKE) && (
                      <Link
                        href={t.knappLenke}
                        className={`mt-8 inline-block rounded-[6px] bg-black px-6 py-3.5 text-[16px] font-semibold text-white hover:bg-text-secondary ${FOKUS}`}
                      >
                        {t.knapp}
                      </Link>
                    )}
                </div>
              ),
            )}
            {del && (
              <div className="mt-12 border-t border-black pt-6">
                <h2 className="mb-4 font-display text-[24px] leading-[1.1] text-black">
                  Del denne kommentaren
                </h2>
                <Del tittel={del.tittel} lenke={del.lenke} sted="bunn" apen />
              </div>
            )}
          </article>

          {avtale && (
            <aside className="border-t border-black pt-6 lg:sticky lg:top-24 lg:self-start lg:border-t-0 lg:pt-0">
              <p className="text-[13px] font-semibold text-text-secondary">
                Bakgrunn
              </p>
              <h2 className="mb-4 mt-1 font-display text-[24px] leading-[1.1] text-black">
                <Link
                  href={AVTALE_LENKE}
                  className={`underline-offset-4 hover:underline ${FOKUS}`}
                >
                  {avtale.topp.tittel}
                </Link>
              </h2>
              <TavleSmakebit antall={5} ramme hendelse="kommentar-tavle" />
              <Link
                href={AVTALE_LENKE}
                className={`mt-5 inline-block rounded-[6px] bg-black px-6 py-3.5 text-[16px] font-semibold text-white hover:bg-text-secondary ${FOKUS}`}
                data-umami-event="kommentar-til-avtalen"
              >
                Se alle {avtaleSaker(avtale).length} sakene
              </Link>
            </aside>
          )}
        </div>
      </div>

      {nyhetsbrev.length > 0 && <Klosser seksjoner={nyhetsbrev} />}
    </>
  );
}
