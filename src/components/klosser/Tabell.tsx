"use client";

import { useId, useState, type ReactNode } from "react";
import type { TabellRad } from "@/lib/klosser";

// Tabell skrevet som tekst i Pages CMS: én rad per linje, kolonnene skilt med «|».
// Kolonner med bare tall høyrestilles. Lange tabeller kan vise de første radene
// og resten bak en knapp. Alle radene ligger i siden uansett, så søkemotorer ser dem.

const lenkeStil =
  "font-medium text-text-primary underline decoration-border-light underline-offset-[3px] hover:text-accent hover:decoration-accent";

// Lenker ([tekst](adresse)), fet skrift (**tekst**) og linjeskift (<br>) inne i en celle.
function celleInnhold(tekst: string): ReactNode[] {
  const biter: ReactNode[] = [];
  const monster = /\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*|\s*<br\s*\/?>\s*/g;
  let sist = 0;
  let treff: RegExpExecArray | null;
  while ((treff = monster.exec(tekst)) !== null) {
    if (treff.index > sist) biter.push(tekst.slice(sist, treff.index));
    if (treff[1]) {
      const ekstern = /^https?:\/\//.test(treff[2]);
      biter.push(
        <a
          key={treff.index}
          href={treff[2]}
          className={lenkeStil}
          {...(ekstern ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        >
          {treff[1]}
        </a>,
      );
    } else if (treff[3] === undefined) {
      // To linjer i samme celle, med litt luft mellom.
      biter.push(<span key={treff.index} className="block h-1.5" />);
    } else {
      biter.push(
        <strong key={treff.index} className="font-semibold text-text-primary">
          {treff[3]}
        </strong>,
      );
    }
    sist = monster.lastIndex;
  }
  if (sist < tekst.length) biter.push(tekst.slice(sist));
  return biter;
}

export default function Tabell({
  hode,
  rader,
  tall,
  vis,
  beskrivelse,
}: {
  hode: string[];
  rader: TabellRad[];
  /** Hvilke kolonner som bare har tall, og derfor høyrestilles. */
  tall: boolean[];
  /** Så mange rader vises før knappen «Vis alle». 0 eller tomt viser alle. */
  vis?: number;
  /** Hva tabellen viser, til skjermlesere. */
  beskrivelse?: string;
}) {
  const id = useId();
  const kanSkjule = !!vis && vis > 0 && rader.length > vis + 2;
  const [apen, setApen] = useState(false);

  // Tall brytes ikke over flere linjer. Overskriftene kan brytes, så smale skjermer får plass til alle kolonnene.
  const celle = (k: number, hode = false) =>
    `px-2 py-2.5 align-top first:pl-0 last:pr-0 sm:px-3 ${tall[k] ? `text-right tabular-nums ${hode ? "" : "whitespace-nowrap"}` : "text-left"}`;

  return (
    <div>
      <div className="overflow-x-auto">
        <table id={id} className="w-full border-collapse text-[14.5px] leading-[1.45] sm:text-[15.5px]">
          {beskrivelse && <caption className="sr-only">{beskrivelse}</caption>}
          <thead>
            <tr className="border-b-2 border-black">
              {hode.map((h, k) => (
                <th key={k} scope="col" className={`${celle(k, true)} align-bottom text-[13px] font-semibold leading-snug text-black`}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rader.map((r, i) => (
              <tr
                key={i}
                hidden={kanSkjule && !apen && i >= vis!}
                className={`border-b border-border ${r.uthev ? "bg-accent-light font-semibold text-black" : "text-text-secondary"}`}
              >
                {hode.map((_, k) =>
                  k === 0 ? (
                    <th key={k} scope="row" className={`${celle(k)} ${r.uthev ? "pl-2 font-semibold first:pl-2 sm:first:pl-3" : "font-medium"} text-text-primary`}>
                      {celleInnhold(r.celler[k] ?? "")}
                    </th>
                  ) : (
                    <td key={k} className={`${celle(k)} ${r.uthev ? "last:pr-2 sm:last:pr-3" : ""}`}>
                      {celleInnhold(r.celler[k] ?? "")}
                    </td>
                  ),
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {kanSkjule && (
        <button
          type="button"
          aria-expanded={apen}
          aria-controls={id}
          onClick={() => setApen(!apen)}
          className="mt-4 rounded-[6px] border border-black bg-white px-4 py-2.5 text-[14px] font-semibold text-black hover:bg-black hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
        >
          {apen ? "Vis færre rader" : "Vis hele tabellen"}
        </button>
      )}
    </div>
  );
}
