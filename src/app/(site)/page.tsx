import type { Metadata } from "next";
import Klosser from "@/components/klosser/Klosser";
import StrukturerteData from "@/components/StrukturerteData";
import { nettstedData } from "@/lib/seo";
import { erEkstern, lesForside, lesInnstillinger } from "@/lib/sider";

// Forsiden er satt sammen av byggeklosser i content/forside.md (redigeres i Pages CMS).
export const revalidate = 3600;

// Tittel, beskrivelse og delingskort for forsiden står i src/app/layout.tsx. Her legges bare forsidens
// egen adresse til. Den kan ikke stå i layout.tsx, for da ville alle sider arvet forsidens adresse.
export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  const { meny, bunntekst } = lesInnstillinger();
  // Kontoene i sosiale medier er de eksterne lenkene i menyen (Instagram og TikTok).
  const kontoer = meny.filter((l) => erEkstern(l.lenke)).map((l) => l.lenke!);
  return (
    <>
      <StrukturerteData data={nettstedData(bunntekst.beskrivelse, kontoer)} />
      <Klosser seksjoner={lesForside().seksjoner} />
    </>
  );
}
