"use client";

import SakBlar from "./SakBlar";
import { NYTT } from "./mdg-felles";
import { KOLONNER, RadInnhold, REKKEFOLGE, Tegnforklaring, vinner, type AvtaleSak, type Utfall } from "./avtale-felles";

export type { AvtaleSak };

// Budsjettavtalen sak for sak. Øverst står tavla: alle sakene som rader, med ett merke per
// parti. Et trykk på en rad åpner kortet for saken. Rammen (tavle, kort, forrige og neste)
// ligger i SakBlar.tsx. Teksten ligger i content/budsjettavtalen.yml og redigeres i Pages CMS.

const UTFALL: Record<Utfall, { tekst: string; klasse: string }> = {
  "fikk det": { tekst: "Fikk det", klasse: "border-black bg-black text-white" },
  "fikk noe": { tekst: "Fikk noe", klasse: "border-black bg-white text-black" },
  "fikk lite": { tekst: "Fikk lite", klasse: "border-black border-dashed bg-white text-black" },
  "fikk ikke": { tekst: "Fikk ikke", klasse: "border-border bg-surface text-text-muted" },
  "ville ikke prioritere": { tekst: "Ville ikke prioritere", klasse: "border-black bg-[#ffd1ee] text-black" },
  "nytt tiltak": { tekst: "Nytt tiltak", klasse: "border-mdg bg-mdg text-white" },
};

function Prikk({ ap }: { ap: boolean }) {
  return <span aria-hidden="true" className={`h-[10px] w-[10px] shrink-0 ${ap ? "rounded-full bg-accent" : "rounded-[2px] bg-black"}`} />;
}

function Kort({ s }: { s: AvtaleSak }) {
  return (
    <>
      <p className="mt-3 flex items-center gap-2 text-[15px] font-semibold text-black">
        <Prikk ap={vinner(s).ap} />
        {vinner(s).tekst}
      </p>
      {s.forklaring?.trim() && (
        <p className="mt-3 text-[16.5px] leading-[1.5] text-black">
          <strong className="font-semibold">Kort forklart:</strong> {s.forklaring.trim()}
        </p>
      )}
      <p className="mt-3 text-[16.5px] leading-[1.5] text-black">
        <strong className="font-semibold">Avtalen:</strong> {s.avtalen}
      </p>
      <p className="mt-1.5 text-[15px] leading-[1.5] text-text-secondary">
        <strong className="font-semibold text-black">Regjeringen foreslo:</strong> {s.regjeringen}
      </p>
      <ul className="mt-5 space-y-3 border-t border-border-light pt-4">
        {s.krav.map((k) => (
          <li key={k.parti} className="flex items-start justify-between gap-4">
            <p className="text-[15.5px] leading-[1.5] text-text-secondary">
              <strong className="font-semibold text-black">{k.parti} ville:</strong> {k.krav}
            </p>
            <span className={`inline-block shrink-0 rounded-[3px] border px-2 py-0.5 text-[12.5px] font-semibold leading-tight ${(UTFALL[k.utfall] ?? UTFALL["fikk ikke"]).klasse}`}>
              {k.mer ? "Fikk mer enn de ba om" : (UTFALL[k.utfall] ?? UTFALL["fikk ikke"]).tekst}
            </span>
          </li>
        ))}
      </ul>
    </>
  );
}

export default function Avtale({ saker, nyttTekst }: { saker: AvtaleSak[]; nyttTekst?: string }) {
  return (
    <SakBlar
      saker={saker}
      tittel={(s) => s.tittel}
      gruppe={(s) => s.tema ?? ""}
      gruppeKlasse={(navn) => (navn === NYTT ? "bg-mdg py-2 text-white" : undefined)}
      gruppeTekst={(navn) => (navn === NYTT ? nyttTekst?.trim() || undefined : undefined)}
      kolonner={KOLONNER}
      hode={REKKEFOLGE.map((p) => (
        <span key={p} className="text-center">
          {p}
        </span>
      ))}
      rad={(s) => <RadInnhold s={s} />}
      radKlasse={(s) => (vinner(s).ap ? "bg-[#ffd1ee]" : "bg-white")}
      tegnforklaring={<Tegnforklaring className="mt-4 text-text-secondary" />}
      kort={(s) => <Kort s={s} />}
    />
  );
}
