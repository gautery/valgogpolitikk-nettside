import Link from "next/link";
import type { NesteSak as NesteSakType } from "@/lib/sider";

/**
 * Lenke til neste sak i lista på oversiktssiden, f.eks. «Neste myte» nederst på en myteside.
 * Merket («Neste myte») skrives på sakslista i Pages CMS. Tittel og tekst er de samme som står i lista.
 */
export default function NesteSak({ neste }: { neste: NesteSakType }) {
  return (
    <section className="bg-background px-6 pb-4 pt-12 md:pt-14">
      <div className="mx-auto max-w-[1100px]">
        <div className="max-w-[720px] border-t border-black pt-6">
          <h2 className="mb-3 text-[15px] font-semibold text-black">{neste.merke}</h2>
          <p>
            <Link
              href={neste.lenke}
              className="font-display text-[26px] leading-[1.15] text-black underline decoration-2 underline-offset-4 hover:text-accent-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black sm:text-[32px]"
            >
              {neste.tittel}
            </Link>
          </p>
          {neste.tekst && <p className="mt-3 max-w-[640px] text-[16px] leading-[1.7] text-text-secondary">{neste.tekst}</p>}
        </div>
      </div>
    </section>
  );
}
