import { delingsStorrelse, delingsType } from "@/lib/delingsbilde";
import AvtaleBilde, { alt as avtaleAlt } from "../opengraph-image";

// MDG-siden bruker samme delingsbilde som siden om budsjettavtalen. Fila må finnes her: når en side setter
// sitt eget delingskort (tittel og beskrivelse), arver den ikke lenger bildet fra mappa over.
export const alt = avtaleAlt;
export const size = delingsStorrelse;
export const contentType = delingsType;

export default function Bilde() {
  return AvtaleBilde();
}
