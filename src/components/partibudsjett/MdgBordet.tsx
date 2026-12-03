"use client";

import SakBlar from "./SakBlar";
import { Merke, merke, MERKER, REKKEFOLGE, type MdgSak } from "./mdg-felles";

// MDGs forslag sak for sak, mot budsjettavtalen. Rammen (tavle, kort, forrige og neste)
// ligger i SakBlar.tsx. Teksten ligger i content/budsjettavtalen-mdg.yml.

const KOLONNER = "grid grid-cols-[minmax(0,1fr)_64px] items-center";

function Kort({ s }: { s: MdgSak }) {
  const m = merke(s.merke);
  return (
    <>
      <p className="mt-3">
        <span className={`inline-flex items-center gap-2 rounded-[3px] border px-2 py-1 text-[13.5px] font-semibold leading-tight ${m.klasse}`}>{m.tekst}</span>
      </p>
      <p className="mt-4 text-[16.5px] leading-[1.5] text-black">
        <strong className="font-semibold">MDG ville:</strong> {s.mdg}
      </p>
      <p className="mt-3 border-t border-border-light pt-3 text-[16.5px] leading-[1.5] text-black">
        <strong className="font-semibold">Avtalen:</strong> {s.avtalen}
      </p>
    </>
  );
}

export default function MdgBordet({ saker }: { saker: MdgSak[] }) {
  return (
    <SakBlar
      saker={saker}
      tittel={(s) => s.tittel}
      gruppe={(s) => s.tema ?? ""}
      kolonner={KOLONNER}
      hode={<span className="text-center">I avtalen?</span>}
      rad={(s) => (
        <>
          <span className="pr-3 text-[15px] font-semibold leading-snug text-black">{s.tittel}</span>
          <span className="flex justify-center">
            <Merke m={s.merke} />
            <span className="sr-only">{merke(s.merke).tekst}.</span>
          </span>
        </>
      )}
      tegnforklaring={
        <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-[13.5px] text-text-secondary">
          {REKKEFOLGE.map((m) => (
            <li key={m} className="flex items-center gap-1.5">
              <Merke m={m} /> {MERKER[m].tekst}
            </li>
          ))}
        </ul>
      }
      kort={(s) => <Kort s={s} />}
    />
  );
}
