import { langDato } from "@/lib/seo";

// «Sist oppdatert 29. november 2026» under ingressen. Datoen settes for hånd i Pages CMS (feltet «Sist oppdatert»)
// og er den samme som søkemotorene får. Uten dato vises ingenting.

export default function SistOppdatert({ dato, klasse }: { dato?: string; klasse?: string }) {
  if (!dato) return null;
  return (
    <p className={klasse}>
      Sist oppdatert <time dateTime={dato}>{langDato(dato)}</time>
    </p>
  );
}
