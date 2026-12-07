import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { ANDRE, REKKEFOLGE, TEMAER, type MdgSak } from "@/components/partibudsjett/mdg-felles";

// «Hva fikk MDG gjennomslag for?» (het «Hva sa MDG nei til?» fram til 7. desember 2026): MDGs alternative budsjett mot budsjettavtalen de fire andre
// partiene inngikk. All tekst ligger i content/budsjettavtalen-mdg.yml og redigeres i
// Pages CMS (se .pages.yml). Kildene til hver sak står i docs/kildetabell-mdg.md.

export const MDG_LENKE = "/statsbudsjett/partiene/avtalen/mdg";

export type MdgInnhold = {
  /** kommentarLenke: lenke til en kommentar om MDG, f.eks. /kommentar-mdg. Tittelen hentes fra kommentarsiden. */
  topp: { tittel: string; overlinje?: string; ingress: string; kommentarLenke?: string };
  /** nyttTekst: kort forklaring under overskriften «Nytt 7. desember» i tavla. */
  saker: { overskrift: string; nyttTekst?: string; liste: MdgSak[] };
  viktigste?: { overskrift?: string; punkter?: { tittel: string; tekst: string }[] };
  ogsaa?: { overskrift?: string; ingress?: string; punkter?: { tittel: string; tekst: string }[] };
  metode: { overskrift: string; tekst: string };
  kilder: { tekst: string; lenke?: string }[];
};

export function lesMdgBordet(): MdgInnhold {
  const fil = path.join(process.cwd(), "content", "budsjettavtalen-mdg.yml");
  return matter(`---\n${fs.readFileSync(fil, "utf-8")}\n---`).data as MdgInnhold;
}

// Saker uten tittel skal ikke velte siden mens de redigeres.
// Sakene sorteres etter tema (TEMAER), og innenfor hvert tema etter merke: først det som ligger i
// avtalen, sist det avtalen går motsatt vei på. Ellers beholdes rekkefølgen fra fila.
// Gaute valgte denne sorteringen 3. desember 2026.
export function mdgSaker(d: MdgInnhold): MdgSak[] {
  const temaNr = (s: MdgSak) => {
    const i = (TEMAER as readonly string[]).indexOf(s.tema ?? "");
    return i < 0 ? TEMAER.length : i;
  };
  const merkeNr = (s: MdgSak) => {
    const i = REKKEFOLGE.indexOf(s.merke);
    return i < 0 ? REKKEFOLGE.length : i;
  };
  return (d.saker?.liste ?? [])
    .filter((s) => s?.tittel)
    .map((s) => ({ ...s, tema: (TEMAER as readonly string[]).includes(s.tema ?? "") ? s.tema : ANDRE }))
    .map((s, i) => ({ s, i }))
    .sort((a, b) => temaNr(a.s) - temaNr(b.s) || merkeNr(a.s) - merkeNr(b.s) || a.i - b.i)
    .map(({ s }) => s);
}
