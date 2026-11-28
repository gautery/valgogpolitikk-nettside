import fs from "fs";
import path from "path";
import matter from "gray-matter";
import type { MdgSak } from "@/components/partibudsjett/mdg-felles";

// «Hva la MDG på bordet?»: MDGs alternative budsjett mot budsjettavtalen de fire andre
// partiene inngikk. All tekst ligger i content/budsjettavtalen-mdg.yml og redigeres i
// Pages CMS (se .pages.yml). Kildene til hver sak står i docs/kildetabell-mdg.md.

export const MDG_LENKE = "/statsbudsjett/partiene/avtalen/mdg";

export type MdgInnhold = {
  topp: { tittel: string; ingress: string };
  saker: { overskrift: string; liste: MdgSak[] };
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
export function mdgSaker(d: MdgInnhold): MdgSak[] {
  return (d.saker?.liste ?? []).filter((s) => s?.tittel);
}
