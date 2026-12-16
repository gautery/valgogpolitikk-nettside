import type { Metadata } from "next";
import { Innholdsside, innholdsAdresser, innholdsMeta } from "@/components/Innholdsside";

// valgogpolitikk.no/<gruppe>/<sak>: en side i en mappe i content/sider, f.eks. /frp/bompenger
// (content/sider/frp/bompenger.md). Visningen ligger i src/components/Innholdsside.tsx.
export const dynamicParams = false;
export const revalidate = 3600;

export function generateStaticParams() {
  return innholdsAdresser()
    .map((s) => s.split("/"))
    .filter((d) => d.length === 2)
    .map(([side, sak]) => ({ side, sak }));
}

export async function generateMetadata({ params }: { params: Promise<{ side: string; sak: string }> }): Promise<Metadata> {
  const { side, sak } = await params;
  return innholdsMeta(`${decodeURIComponent(side)}/${decodeURIComponent(sak)}`);
}

export default async function Side({ params }: { params: Promise<{ side: string; sak: string }> }) {
  const { side, sak } = await params;
  return <Innholdsside side={`${decodeURIComponent(side)}/${decodeURIComponent(sak)}`} />;
}
