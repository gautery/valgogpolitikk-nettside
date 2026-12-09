"use client";

import { useState } from "react";
import DatawrapperGraf from "@/components/klosser/DatawrapperGraf";

// Én eller to grafer fra Datawrapper på samme plass. Med to grafer får leseren
// to knapper over grafen og kan bytte mellom dem, f.eks. faste og løpende kroner.
// Den første grafen vises først.

export type GrafValg = { id: string; tittel: string; merke: string };

export default function GrafMedValg({ grafer }: { grafer: GrafValg[] }) {
  const [valgt, setValgt] = useState(0);
  // Høyden følger med når leseren bytter graf, så siden ikke hopper.
  const [hoyde, setHoyde] = useState<number | undefined>(undefined);
  const graf = grafer[valgt] ?? grafer[0];
  if (!graf) return null;
  if (grafer.length < 2) return <DatawrapperGraf id={graf.id} tittel={graf.tittel} />;

  return (
    <div>
      <div role="group" aria-label="Velg hvordan grafen vises" className="mb-3 inline-flex flex-wrap gap-0.5 rounded-[8px] border border-black bg-white p-0.5">
        {grafer.map((g, i) => (
          <button
            key={g.id}
            type="button"
            aria-pressed={i === valgt}
            onClick={() => setValgt(i)}
            className={`min-h-[44px] rounded-[6px] px-4 text-[14px] font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black ${
              i === valgt ? "bg-black text-white" : "bg-white text-black hover:bg-black/[0.06]"
            }`}
          >
            {g.merke}
          </button>
        ))}
      </div>
      <DatawrapperGraf key={graf.id} id={graf.id} tittel={graf.tittel} startHoyde={hoyde} onHoyde={setHoyde} />
    </div>
  );
}
