import { delingsStorrelse, delingsType } from "@/lib/delingsbilde";
import { innholdsbilde } from "@/lib/innholdsbilde";

export const alt = "valg og politikk";
export const size = delingsStorrelse;
export const contentType = delingsType;

export default async function Bilde({ params }: { params: Promise<{ side: string; sak: string }> }) {
  const { side, sak } = await params;
  return innholdsbilde(`${decodeURIComponent(side)}/${decodeURIComponent(sak)}`);
}
