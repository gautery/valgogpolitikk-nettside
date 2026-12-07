import type { Metadata } from "next";
import { artikkelData, sideMeta } from "@/lib/seo";
import StrukturerteData from "@/components/StrukturerteData";
import Link from "next/link";
import NewsletterForm from "@/components/NewsletterForm";
import { DEMO, UTKAST } from "@/lib/utkast";
import { tilknyttetSide, utenMerke } from "@/lib/sider";
import { TYPETILFELLE_AAR } from "@/lib/partibudsjett";
import { AVTALE_LENKE, avsnitt, lesBudsjettavtalen } from "@/lib/budsjettavtalen";
import { lesMdgBordet, mdgSaker } from "@/lib/mdg-bordet";
import MdgBordet from "@/components/partibudsjett/MdgBordet";
import { Utkastlinje } from "@/components/partibudsjett/Felles";

// MDGs alternative budsjett mot budsjettavtalen mellom Ap, Sp, SV og Rødt. All tekst ligger i
// content/budsjettavtalen-mdg.yml og redigeres i Pages CMS (se .pages.yml). Påmeldingen til
// nyhetsbrevet og «meld fra om feil» hentes fra hovedsiden om avtalen.

const META = {
  tittel: "Hva fikk MDG gjennomslag for? Budsjettavtalen for 2027",
  beskrivelse:
    "MDG sa først nei til budsjettavtalen mellom Ap, Sp, SV og Rødt, og ble med 7. desember 2026. Her er det MDG foreslo, sak for sak, mot det som står i avtalen.",
  sti: "/statsbudsjett/partiene/avtalen/mdg",
};

export const metadata: Metadata = sideMeta({ ...META, skjult: UTKAST.mdg, artikkel: true });

// Lenka i den grønne toppen: hvit, og hvit ramme ved tastaturfokus.
const LENKE = "underline decoration-white/60 underline-offset-[4px] hover:decoration-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

export default function MdgSide() {
  const d = lesMdgBordet();
  const saker = mdgSaker(d);
  const avtalen = lesBudsjettavtalen();
  const opp = avtalen.oppdatering;
  // Kommentaren vises så lenge denne siden selv er utkast. Etter lansering vises den bare hvis kommentaren er publisert.
  const kommentar = tilknyttetSide(d.topp.kommentarLenke);
  const visKommentar = kommentar && (DEMO || UTKAST.mdg || !kommentar.utkast);

  return (
    <>
      {UTKAST.mdg ? <Utkastlinje provedata={false} aar={TYPETILFELLE_AAR} /> : <StrukturerteData data={artikkelData(META)} />}

      {/* Toppen er i MDGs grønne i stedet for rosa, for å vise at siden handler om MDG. Gaute valgte det 30. november 2026. */}
      <div className="bg-mdg px-6 py-12 md:py-16">
        <div className="mx-auto max-w-[1100px]">
          <p className="mb-5 text-[15px] font-semibold text-white">
            <Link href={AVTALE_LENKE} className={LENKE}>
              {avtalen.topp.tittel}
            </Link>
          </p>
          {d.topp.overlinje?.trim() && (
            <p className="mb-3 text-[15px] font-semibold text-white">{d.topp.overlinje.trim()}</p>
          )}
          <h1 className="max-w-[760px] font-display text-[38px] leading-[1.03] text-white sm:text-[56px]">{d.topp.tittel}</h1>
          <div className="mt-6 max-w-[620px] space-y-4 text-[18px] leading-[1.55] text-white">
            {avsnitt(d.topp.ingress).map((a) => (
              <p key={a}>{a}</p>
            ))}
          </div>
          {visKommentar && (
            <p className="mt-7 max-w-[620px] border-t border-white pt-4 text-[17px] leading-snug text-white">
              <span className="mr-2 rounded bg-white px-1.5 py-0.5 text-[12.5px] font-semibold text-black">Kommentar</span>
              <Link href={d.topp.kommentarLenke!.trim()} className={`font-extrabold ${LENKE}`} data-umami-event="mdg-kommentar">
                {utenMerke(kommentar.tittel, "Kommentar")}
              </Link>
            </p>
          )}
        </div>
      </div>

      <section className="border-b border-black bg-white px-6 py-12">
        <div className="mx-auto max-w-[1100px]">
          <h2 className="font-display text-[28px] leading-[1.1] text-black sm:text-[34px]">{d.saker.overskrift}</h2>
          <div className="mt-6">
            <MdgBordet saker={saker} nyttTekst={d.saker.nyttTekst} />
          </div>
        </div>
      </section>

      {(d.viktigste?.punkter ?? []).length > 0 && (
        <section className="border-b border-black bg-white px-6 py-12">
          <div className="mx-auto max-w-[1100px]">
            <div className="max-w-[720px]">
              <h2 className="font-display text-[28px] leading-[1.1] text-black sm:text-[34px]">{d.viktigste!.overskrift}</h2>
              <ul className="mt-5 space-y-3.5 text-[16px] leading-[1.55] text-text-secondary">
                {d.viktigste!.punkter!.map((p) => (
                  <li key={p.tittel}>
                    <strong className="font-semibold text-black">{p.tittel}</strong> {p.tekst}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      {opp && (
        <section className="border-b border-black bg-white px-6 py-10">
          <div className="mx-auto grid max-w-[1100px] grid-cols-1 gap-5 md:grid-cols-2 md:gap-8">
            <NewsletterForm tittel={opp.tittel} tekst={opp.tekst} />
            {opp.epost && (
              <div className="flex flex-col justify-between rounded-[10px] border border-black p-5">
                <div>
                  <div className="mb-1 text-[17px] font-extrabold text-black">{opp.feilTittel}</div>
                  {opp.feilTekst && <p className="mb-4 text-[14px] leading-relaxed text-text-secondary">{opp.feilTekst}</p>}
                </div>
                <a
                  href={`mailto:${opp.epost}?subject=${encodeURIComponent("Feil i gjennomgangen av MDG og budsjettavtalen")}`}
                  className="inline-block self-start rounded-md bg-black px-4 py-2.5 text-[14px] font-semibold text-white hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
                  data-umami-event="mdg-meld-feil"
                >
                  {opp.feilKnapp || "Send meg en e-post"}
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
                const lenke = k?.lenke?.trim();
                if (!k?.tekst) return null;
                return (
                  <li key={k.tekst}>
                    {lenke ? (
                      <a href={lenke} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-black">
                        {k.tekst}
                      </a>
                    ) : (
                      k.tekst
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
