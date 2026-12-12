import Link from "next/link";
import type { Sakrekke } from "@/lib/sider";

/**
 * Lenkene nederst på en side som står i en saksliste: neste sak i stor skrift, og forrige sak som en liten lenke under.
 * Merkene («Neste myte», «Forrige sak») skrives på sakslista i Pages CMS. Tittel og tekst er de samme som står i lista.
 */
export default function NesteSak({ rekke }: { rekke: Sakrekke }) {
  const { neste, forrige } = rekke;
  return (
    <section className="bg-background px-6 pb-4 pt-12 md:pt-14">
      <div className="mx-auto max-w-[1100px]">
        <nav aria-label="Flere saker" className="max-w-[720px] border-t border-black pt-6">
          {neste && (
            <>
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
            </>
          )}
          {forrige && (
            <p className={`text-[15px] leading-[1.6] text-text-secondary ${neste ? "mt-8" : ""}`}>
              <span aria-hidden="true">← </span>
              <span className="font-semibold text-black">{forrige.merke}: </span>
              <Link
                href={forrige.lenke}
                className="font-medium text-black underline decoration-border underline-offset-4 hover:decoration-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
              >
                {forrige.tittel}
              </Link>
            </p>
          )}
        </nav>
      </div>
    </section>
  );
}
