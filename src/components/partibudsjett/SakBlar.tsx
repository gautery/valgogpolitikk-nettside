"use client";

import { useRef, useState, type ReactNode } from "react";

// Felles ramme for «sak for sak»: tavla med alle sakene som rader til venstre, og kortet for
// den valgte saken til høyre (under tavla på mobil). Vanlig visning er ett kort om gangen,
// med knapper for forrige og neste. «Vis som sammenhengende tekst» viser alt under hverandre.
// Brukes av budsjettavtalen (Avtale.tsx) og av MDG-siden (MdgBordet.tsx).

const FOKUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";
const KNAPP = `rounded-md border border-black px-5 py-3 text-[15.5px] font-semibold ${FOKUS}`;
const LITEN = `rounded-md border border-black px-3.5 py-2 text-[14.5px] font-semibold ${FOKUS}`;

type Props<T> = {
  saker: T[];
  tittel: (s: T) => string;
  /** Tailwind-klasser for rutenettet i tavla: én kolonne for saken og én per merke. */
  kolonner: string;
  /** Kolonneoverskriftene etter «Trykk på en sak». */
  hode: ReactNode;
  /** Innholdet i én rad: tittelen og merkene. */
  rad: (s: T) => ReactNode;
  radKlasse?: (s: T) => string;
  tegnforklaring: ReactNode;
  /** Innholdet i kortet, under overskriften. */
  kort: (s: T) => ReactNode;
  /** Valgfritt: tema saken hører til. Sakene må komme sortert etter tema; tavla får en overskrift per tema. */
  gruppe?: (s: T) => string;
  /** Valgfritt: egne farger på overskriften til en gruppe i tavla (ellers grå), og en kort forklaring under den. */
  gruppeKlasse?: (navn: string) => string | undefined;
  gruppeTekst?: (navn: string) => string | undefined;
};

// Deler sakene i grupper som følger hverandre, og husker hvor i hele lista hver sak står.
function grupper<T>(saker: T[], gruppe?: (s: T) => string) {
  const ut: { navn: string; saker: { s: T; i: number }[] }[] = [];
  saker.forEach((s, i) => {
    const navn = gruppe ? gruppe(s) : "";
    if (!ut.length || ut[ut.length - 1].navn !== navn) ut.push({ navn, saker: [] });
    ut[ut.length - 1].saker.push({ s, i });
  });
  return ut;
}

export default function SakBlar<T>({ saker, tittel, kolonner, hode, rad, radKlasse, tegnforklaring, kort, gruppe, gruppeKlasse, gruppeTekst }: Props<T>) {
  const [tekst, settTekst] = useState(false);
  const [nr, settNr] = useState(0);
  const topp = useRef<HTMLHeadingElement>(null);
  const kortet = useRef<HTMLDivElement>(null);
  const n = saker.length;

  function gaTil(i: number) {
    settNr(i);
    settTekst(false);
    requestAnimationFrame(() => {
      // På brede skjermer står kortet fast ved siden av tavla og følger med når man blar.
      // Da skal siden ikke hoppe. På smale skjermer ligger kortet under tavla, og siden ruller dit.
      const bred = window.matchMedia("(min-width: 1024px)").matches;
      if (bred) {
        if (kortet.current) kortet.current.scrollTop = 0;
      } else {
        const rolig = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        topp.current?.scrollIntoView({ block: "start", behavior: rolig ? "auto" : "smooth" });
      }
      topp.current?.focus({ preventScroll: true });
    });
  }

  if (n === 0) return null;
  const valgt = tekst ? null : nr;
  const deler = grupper(saker, gruppe);
  const medGrupper = !!gruppe;
  const Saktittel = medGrupper ? "h4" : "h3";

  const knapp = (s: T, i: number) => (
    <li key={tittel(s)} className="border-b border-border-light">
      <button
        type="button"
        onClick={() => gaTil(i)}
        aria-current={valgt === i ? "true" : undefined}
        className={`${kolonner} w-full px-2 py-2.5 text-left hover:shadow-[inset_3px_0_0_#000] ${FOKUS} ${radKlasse?.(s) ?? "bg-white"} ${
          valgt === i ? "shadow-[inset_3px_0_0_#000]" : ""
        }`}
      >
        {rad(s)}
      </button>
    </li>
  );

  return (
    <div className="lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:items-start lg:gap-14">
      <div>
        <div aria-hidden="true" className={`${kolonner} border-b border-black px-2 pb-2 text-[13px] font-semibold text-black`}>
          <span>Trykk på en sak</span>
          {hode}
        </div>
        {medGrupper ? (
          deler.map((g) => (
            <div key={g.navn}>
              <h3 className={`border-b border-black px-2 text-[15px] font-bold ${gruppeKlasse?.(g.navn) ?? "bg-surface pb-1.5 pt-5 text-black"}`}>{g.navn}</h3>
              {gruppeTekst?.(g.navn) && (
                <p className="border-b border-border-light px-2 py-2 text-[13.5px] leading-snug text-text-secondary">{gruppeTekst(g.navn)}</p>
              )}
              <ol>{g.saker.map(({ s, i }) => knapp(s, i))}</ol>
            </div>
          ))
        ) : (
          <ol>{saker.map((s, i) => knapp(s, i))}</ol>
        )}
        {tegnforklaring}
        <button
          type="button"
          aria-pressed={tekst}
          onClick={() => settTekst(!tekst)}
          className={`mt-6 ${LITEN} ${tekst ? "bg-black text-white" : "bg-white text-black hover:bg-surface"}`}
        >
          {tekst ? "Vis ett tema om gangen" : "Vis som sammenhengende tekst"}
        </button>
      </div>

      {tekst ? (
        <div className="mt-8 border-t border-black lg:mt-0">
          {deler.map((g) => (
            <div key={g.navn || "alle"}>
              {medGrupper && <h3 className="mt-10 font-display text-[28px] leading-tight text-black first:mt-6">{g.navn}</h3>}
              {medGrupper && gruppeTekst?.(g.navn) && <p className="mt-2 text-[15px] leading-snug text-text-secondary">{gruppeTekst(g.navn)}</p>}
              <ol>
                {g.saker.map(({ s }) => (
                  <li key={tittel(s)} className="border-b border-border-light py-7">
                    <Saktittel className="font-display text-[24px] leading-tight text-black">{tittel(s)}</Saktittel>
                    {kort(s)}
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      ) : (
        <div
          ref={kortet}
          className="mt-10 border-t border-black pt-6 lg:sticky lg:top-24 lg:mt-0 lg:max-h-[calc(100vh-7.5rem)] lg:self-start lg:overflow-y-auto lg:pr-1"
        >
          <p className="text-[14.5px] font-semibold text-text-muted">
            {medGrupper ? `${gruppe!(saker[nr])}, sak ${nr + 1} av ${n}` : `Tema ${nr + 1} av ${n}`}
          </p>
          <div aria-live="polite">
            <h3
              ref={topp}
              tabIndex={-1}
              className="mt-1.5 scroll-mt-28 font-display text-[30px] leading-[1.08] text-black outline-none sm:text-[38px]"
            >
              {tittel(saker[nr])}
            </h3>
            {kort(saker[nr])}
          </div>
          <div className="sticky bottom-0 z-10 -mx-6 mt-8 flex items-center justify-between gap-3 border-t border-black bg-white px-6 py-3 lg:static lg:mx-0 lg:px-0">
            <button type="button" disabled={nr === 0} onClick={() => gaTil(nr - 1)} className={`${KNAPP} bg-white px-4 text-black hover:bg-surface disabled:cursor-not-allowed disabled:border-border disabled:text-text-muted`}>
              Forrige
            </button>
            <button type="button" disabled={nr === n - 1} onClick={() => gaTil(nr + 1)} className={`${KNAPP} bg-black text-white hover:bg-accent disabled:cursor-not-allowed disabled:border-border disabled:bg-surface disabled:text-text-muted`}>
              {nr === n - 1 ? "Siste tema" : `Neste: ${tittel(saker[nr + 1])}`}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
