import { delingsStorrelse, delingsType } from "@/lib/delingsbilde";
import { innholdsbilde } from "@/lib/innholdsbilde";

export const alt = "valg og politikk";
export const size = delingsStorrelse;
export const contentType = delingsType;

export default async function Bilde({ params }: { params: Promise<{ side: string }> }) {
  const { side } = await params;
  return innholdsbilde(decodeURIComponent(side));
}
