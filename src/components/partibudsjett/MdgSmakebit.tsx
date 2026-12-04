import Link from "next/link";
import { lesMdgBordet, mdgSaker, MDG_LENKE } from "@/lib/mdg-bordet";
import { merke } from "./mdg-felles";

// Noen få saker fra MDG-siden med merket ved siden av, som lenke til hele gjennomgangen.
// Brukes i hovedsaken på forsiden. Uten titler vises de første sakene.
export default function MdgSmakebit({
  titler,
  antall = 6,
  hendelse = "mdg-smakebit",
}: {
  /** Titlene på sakene som skal vises, i denne rekkefølgen. Titler som ikke finnes, hoppes over. */
  titler?: string[];
  antall?: number;
  hendelse?: string;
}) {
  const alle = mdgSaker(lesMdgBordet());
  const valgt = (titler ?? [])
    .map((t) => alle.find((s) => s.tittel.trim().toLowerCase() === (t ?? "").trim().toLowerCase()))
    .filter((s) => s !== undefined);
  const rader = (valgt.length > 0 ? valgt : alle).slice(0, antall);
  if (rader.length === 0) return null;
  return (
    <Link href={MDG_LENKE} tabIndex={-1} aria-hidden="true" className="block overflow-hidden rounded-[10px] bg-white" data-umami-event={hendelse}>
      <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-3 border-b border-black px-3 py-2 text-[13px] font-semibold text-black">
        <span>MDG foreslo</span>
        <span>I avtalen?</span>
      </div>
      {rader.map((s) => (
        <div key={s.tittel} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 border-b border-border-light px-3 py-2.5 last:border-b-0">
          <span className="text-[15px] font-semibold leading-snug text-black">{s.tittel}</span>
          <span className={`rounded border px-1.5 py-0.5 text-right text-[12.5px] font-semibold ${merke(s.merke).klasse}`}>{merke(s.merke).tekst}</span>
        </div>
      ))}
    </Link>
  );
}
