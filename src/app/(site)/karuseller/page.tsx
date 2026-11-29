import type { Metadata, ResolvingMetadata } from "next";
import { sideMetaMedArvetBilde } from "@/lib/seo";
import { notFound } from "next/navigation";
import Klosser from "@/components/klosser/Klosser";
import { hentAlleKaruseller } from "@/lib/karuseller";
import { hentAlleSkraablikk } from "@/lib/skraablikk";
import { DEMO } from "@/lib/utkast";

// Alle karusellene og skråblikkene, med kildene bak hvert tall.

export function generateMetadata(_: unknown, forelder: ResolvingMetadata): Promise<Metadata> {
  return sideMetaMedArvetBilde(
    {
      tittel: "Karuseller",
      beskrivelse: "Alle karusellene fra Instagram og TikTok, med kildene bak hvert tall.",
      sti: "/karuseller",
    },
    forelder,
  );
}

export default function Karuseller() {
  // Etter lansering: ingen tom side når alt fortsatt er utkast.
  const publisert = hentAlleKaruseller().some((k) => !k.utkast) || hentAlleSkraablikk().some((s) => !s.utkast);
  if (!DEMO && !publisert) notFound();
  return (
    <>
      <div className="px-6 pt-12 md:pt-16">
        <div className="mx-auto max-w-[1100px]">
          <h1 className="font-display text-[42px] leading-[1.02] sm:text-[56px]">Karuseller</h1>
          <p className="mt-4 max-w-[560px] text-[18px] leading-[1.55] text-text-secondary">
            Karusellene fra Instagram og TikTok, slide for slide, med kildene bak hvert tall.
          </p>
        </div>
      </div>
      <Klosser seksjoner={[{ type: "karuseller", antall: 100, visKnapp: false }]} />
    </>
  );
}
