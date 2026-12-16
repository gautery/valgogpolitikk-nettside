import type { Metadata } from "next";
import { Innholdsside, innholdsAdresser, innholdsMeta } from "@/components/Innholdsside";

// valgogpolitikk.no/<adresse>: én side fra innholdet, f.eks. /om, /frp (oversikten i content/sider/frp/index.md)
// eller en karusell. Sider i en gruppe (/frp/bompenger) vises av [sak]/page.tsx. Visningen ligger i
// src/components/Innholdsside.tsx. Bare adresser som finnes i filene blir sider; alt annet gir 404.
export const dynamicParams = false;
export const revalidate = 3600;

export function generateStaticParams() {
  return innholdsAdresser()
    .filter((s) => !s.includes("/"))
    .map((side) => ({ side }));
}

export async function generateMetadata({ params }: { params: Promise<{ side: string }> }): Promise<Metadata> {
  const { side } = await params;
  return innholdsMeta(decodeURIComponent(side));
}

export default async function Side({ params }: { params: Promise<{ side: string }> }) {
  const { side } = await params;
  return <Innholdsside side={decodeURIComponent(side)} />;
}
