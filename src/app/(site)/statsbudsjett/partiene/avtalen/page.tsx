import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import NewsletterForm from "@/components/NewsletterForm";
import StrukturerteData from "@/components/StrukturerteData";
import { DEMO, UTKAST } from "@/lib/utkast";
import Del from "@/components/Del";
import SistOppdatert from "@/components/SistOppdatert";
import { artikkelData, datoFelt, NETTSTED, sideMeta } from "@/lib/seo";
import { tilknyttetSide, utenMerke } from "@/lib/sider";
import { AAR, TYPETILFELLE_AAR } from "@/lib/partibudsjett";
import { avsnitt, sorterteAvtaleSaker, lesBudsjettavtalen } from "@/lib/budsjettavtalen";
import Avtale from "@/components/partibudsjett/Avtale";
import { MDG_LENKE } from "@/lib/mdg-bordet";
import { Tilbake, Utkastlinje } from "@/components/partibudsjett/Felles";

// Budsjettavtalen mot partienes egne alternative budsjetter. All tekst ligger i
// content/budsjettavtalen.yml og redigeres i Pages CMS (se .pages.yml).

const META = {
  tittel: "Budsjettavtalen for 2027: hvem fikk viljen sin?",
  beskrivelse:
    "Budsjettavtalen mellom Ap, Sp, SV, Rødt og MDG sammenlignet sak for sak med det Sp, SV, Rødt og MDG foreslo i sine egne alternative statsbudsjetter.",
  sti: "/statsbudsjett/partiene/avtalen",
  // «Sist oppdatert» settes i Pages CMS: Budsjettavtalen → Toppen av siden.
  oppdatert: datoFelt(lesBudsjettavtalen().topp.oppdatert),
};

export const metadata: Metadata = sideMeta({ ...META, skjult: UTKAST.budsjettavtalen, artikkel: true });

export default function AvtaleSide() {
  const d = lesBudsjettavtalen();
  const saker = sorterteAvtaleSaker(d);
  // Kommentaren vises ikke etter lansering så lenge siden den ligger på er utkast.
  const kommentar = tilknyttetSide(d.topp.kommentarLenke);
  const visKommentar = kommentar && (DEMO || !kommentar.utkast);
  // Etter lansering lenker siden ikke til budsjettsider som fortsatt er utkast (oversikten og MDG-siden).
  const visAndreBudsjettsider = DEMO || !UTKAST.partibudsjett;
  const visMdg = DEMO || !UTKAST.mdg;

  return (
    <>
      {UTKAST.budsjettavtalen ? <Utkastlinje provedata={false} aar={TYPETILFELLE_AAR} /> : <StrukturerteData data={artikkelData(META)} />}

      <div className="bg-rosa px-6 py-12 md:py-16">
        <div
          className={`mx-auto grid max-w-[1100px] grid-cols-1 gap-9 ${
            d.topp.bilde ? "md:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] md:items-center md:gap-14" : ""
          }`}
        >
          <div>
            {visAndreBudsjettsider && <Tilbake aar={AAR} lenke="Partienes alternative budsjetter" />}
            <h1 className="max-w-[760px] font-display text-[38px] leading-[1.03] text-black sm:text-[56px]">{d.topp.tittel}</h1>
            <div className="mt-6 max-w-[620px] space-y-4 text-[18px] leading-[1.55] text-black">
              {avsnitt(d.topp.ingress).map((a) => (
                <p key={a}>{a}</p>
              ))}
            </div>
            <SistOppdatert dato={META.oppdatert} klasse="mt-6 text-[15px] text-black" />
            {!UTKAST.budsjettavtalen && <Del tittel={META.tittel} lenke={`${NETTSTED}${META.sti}`} sted="topp" klasse="mt-6" />}
            {visKommentar && (
              <p className="mt-7 max-w-[620px] border-t border-black pt-4 text-[17px] leading-snug text-black">
                <span className="mr-2 rounded bg-black px-1.5 py-0.5 text-[12.5px] font-semibold text-white">Kommentar</span>
                <Link
                  href={d.topp.kommentarLenke!.trim()}
                  className="font-extrabold underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
                  data-umami-event="avtalen-kommentar"
                >
                  {utenMerke(kommentar.tittel, "Kommentar")}
                </Link>
              </p>
            )}
            {visMdg && d.topp.mdgLenketekst?.trim() && (
              <p className={`max-w-[620px] text-[17px] leading-snug text-black ${visKommentar ? "mt-3" : "mt-7 border-t border-black pt-4"}`}>
                <span className="mr-2 rounded bg-black px-1.5 py-0.5 text-[12.5px] font-semibold text-white">MDG</span>
                <Link
                  href={MDG_LENKE}
                  className="font-extrabold underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
                  data-umami-event="avtalen-mdg"
                >
                  {d.topp.mdgLenketekst.trim()}
                </Link>
              </p>
            )}
          </div>
          {d.topp.bilde && (
            <figure>
              <Image
                src={d.topp.bilde}
                alt={d.topp.bildetekst ?? ""}
                width={1200}
                height={800}
                priority
                sizes="(min-width: 768px) 480px, 100vw"
                className="aspect-[3/2] w-full rounded-[10px] object-cover"
              />
              {d.topp.fotokreditt && <figcaption className="mt-2 text-[13px] text-black/80">{d.topp.fotokreditt}</figcaption>}
            </figure>
          )}
        </div>
      </div>

      <section className="border-b border-black bg-white px-6 py-12">
        <div className="mx-auto max-w-[1100px]">
          <h2 className="font-display text-[28px] leading-[1.1] text-black sm:text-[34px]">{d.saker.overskrift}</h2>
          <div className="mt-6">
            <Avtale saker={saker} nyttTekst={d.saker.nyttTekst} />
          </div>
        </div>
      </section>

      <section className="border-b border-black bg-white px-6 py-12">
        <div className="mx-auto max-w-[1100px]">
          <div className="max-w-[720px]">
            <h2 className="font-display text-[28px] leading-[1.1] text-black sm:text-[34px]">{d.viktigste.overskrift}</h2>
            <ul className="mt-5 space-y-3.5 text-[16px] leading-[1.55] text-text-secondary">
              {(d.viktigste.punkter ?? []).map((p) => (
                <li key={p.tittel}>
                  <strong className="font-semibold text-black">{p.tittel}</strong> {p.tekst}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {d.oppdatering && (
        <section className="border-b border-black bg-white px-6 py-10">
          <div className="mx-auto grid max-w-[1100px] grid-cols-1 gap-5 md:grid-cols-2 md:gap-8">
            <NewsletterForm tittel={d.oppdatering.tittel} tekst={d.oppdatering.tekst} />
            {d.oppdatering.epost && (
              <div className="flex flex-col justify-between rounded-[10px] border border-black p-5">
                <div>
                  <div className="mb-1 text-[17px] font-extrabold text-black">{d.oppdatering.feilTittel}</div>
                  {d.oppdatering.feilTekst && (
                    <p className="mb-4 text-[14px] leading-relaxed text-text-secondary">{d.oppdatering.feilTekst}</p>
                  )}
                </div>
                <a
                  href={`mailto:${d.oppdatering.epost}?subject=${encodeURIComponent("Feil i gjennomgangen av budsjettavtalen")}`}
                  className="inline-block self-start rounded-md bg-black px-4 py-2.5 text-[14px] font-semibold text-white hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
                  data-umami-event="avtalen-meld-feil"
                >
                  {d.oppdatering.feilKnapp || "Send meg en e-post"}
                </a>
              </div>
            )}
          </div>
        </section>
      )}

      {(d.ogsaa?.punkter ?? []).length > 0 && (
        <section className="border-b border-black bg-white px-6 py-12">
          <div className="mx-auto max-w-[1100px]">
            <div className="max-w-[720px]">
              <h2 className="font-display text-[28px] leading-[1.1] text-black sm:text-[34px]">{d.ogsaa!.overskrift}</h2>
              {d.ogsaa!.ingress && <p className="mt-3 text-[15px] leading-[1.55] text-text-secondary">{d.ogsaa!.ingress}</p>}
              <ul className="mt-5 space-y-3.5 text-[16px] leading-[1.55] text-text-secondary">
                {d.ogsaa!.punkter!.map((p) => (
                  <li key={p.tittel}>
                    <strong className="font-semibold text-black">{p.tittel}</strong> {p.tekst}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      <section className="bg-surface px-6 py-12">
        <div className="mx-auto max-w-[1100px]">
          <div className="max-w-[720px] space-y-4 text-[15.5px] leading-[1.6] text-text-secondary">
            <h2 className="font-display text-[26px] text-black">{d.metode.overskrift}</h2>
            {avsnitt(d.metode.tekst).map((a) => (
              <p key={a}>{a}</p>
            ))}
            <h3 className="pt-2 font-display text-[19px] text-black">Kilder</h3>
            <ul className="space-y-1 text-[14.5px]">
              {(d.kilder ?? []).map((k) => {
                const tekst = typeof k === "string" ? k : k.tekst;
                const lenke = typeof k === "string" ? undefined : k.lenke?.trim();
                if (!tekst) return null;
                return (
                  <li key={tekst}>
                    {lenke ? (
                      <a
                        href={lenke}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline underline-offset-4 hover:text-black"
                      >
                        {tekst}
                      </a>
                    ) : (
                      tekst
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
