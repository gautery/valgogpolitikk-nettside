"use client";

import { useId, useState, useSyncExternalStore } from "react";

// «Del»-knappen. Leseren kan skrive en kommentar som blir med i meldingen, og så velge:
// delingsmenyen på telefonen (der den finnes), kopiere lenka, eller sende på e-post.
// Kommentaren sendes aldri til valgogpolitikk.no. Den finnes bare i nettleseren til den som deler.
//
// apen = feltet står åpent med en gang (brukes nederst i artikler). Ellers åpnes det med knappen.
// sted = hvor knappen står («topp» eller «bunn»), til besøksstatistikken.

const FOKUS = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black";
const KNAPP = `inline-flex min-h-[44px] items-center gap-2 rounded-[6px] border border-black px-4 text-[15px] font-semibold ${FOKUS}`;
const LYS = `${KNAPP} bg-white text-black hover:bg-black hover:text-white`;
const MORK = `${KNAPP} bg-black text-white hover:bg-text-secondary`;

const ingen = () => () => {};

function Ikon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10 13V3M6 6.5 10 3l4 3.5M4 11v5h12v-5" />
    </svg>
  );
}

export default function Del({ tittel, lenke, apen = false, sted, klasse }: { tittel: string; lenke: string; apen?: boolean; sted: "topp" | "bunn"; klasse?: string }) {
  const id = useId();
  const [vis, setVis] = useState(apen);
  const [kommentar, setKommentar] = useState("");
  const [melding, setMelding] = useState("");
  // Delingsmenyen finnes på telefoner og i noen nettlesere på PC. På serveren og før siden er lastet: nei.
  const kanDele = useSyncExternalStore(
    ingen,
    () => typeof navigator.share === "function",
    () => false,
  );

  const tekst = kommentar.trim();
  const medLenke = tekst ? `${tekst}\n${lenke}` : lenke;
  const epost = `mailto:?subject=${encodeURIComponent(tittel)}&body=${encodeURIComponent(medLenke)}`;

  async function kopier() {
    try {
      await navigator.clipboard.writeText(medLenke);
      setMelding(tekst ? "Kommentaren og lenka er kopiert. Lim inn der du vil dele." : "Lenka er kopiert. Lim inn der du vil dele.");
    } catch {
      setMelding(`Fikk ikke kopiert. Lenka er ${lenke}`);
    }
  }

  async function delVidere() {
    try {
      await navigator.share(tekst ? { title: tittel, text: tekst, url: lenke } : { title: tittel, url: lenke });
    } catch (feil) {
      // Leseren lukket menyen: ikke en feil. Alt annet: kopier i stedet.
      if ((feil as Error)?.name !== "AbortError") await kopier();
    }
  }

  return (
    <div className={klasse}>
      {!apen && (
        <button
          type="button"
          aria-expanded={vis}
          aria-controls={id}
          onClick={() => setVis((v) => !v)}
          className={LYS}
          data-umami-event="del-apnet"
          data-umami-event-sted={sted}
        >
          <Ikon />
          Del
        </button>
      )}
      {vis && (
        <div id={id} className={apen ? "max-w-[460px]" : "mt-3 max-w-[460px] rounded-[8px] border border-black bg-white p-4"}>
          <label htmlFor={`${id}-kommentar`} className="block text-[15px] font-semibold text-black">
            Legg til en kommentar (valgfritt)
          </label>
          <textarea
            id={`${id}-kommentar`}
            rows={3}
            maxLength={500}
            value={kommentar}
            onChange={(e) => {
              setKommentar(e.target.value);
              setMelding("");
            }}
            className={`mt-2 block w-full rounded-[6px] border border-black bg-white px-3 py-2 text-[16px] leading-snug text-black ${FOKUS}`}
          />
          <div className="mt-3 flex flex-wrap gap-2">
            {kanDele && (
              <button type="button" onClick={delVidere} className={MORK} data-umami-event="del-videre" data-umami-event-sted={sted}>
                Del videre
              </button>
            )}
            <button type="button" onClick={kopier} className={kanDele ? LYS : MORK} data-umami-event="del-kopiert" data-umami-event-sted={sted}>
              {tekst ? "Kopier kommentar og lenke" : "Kopier lenke"}
            </button>
            <a href={epost} className={LYS} data-umami-event="del-epost" data-umami-event-sted={sted}>
              Send på e-post
            </a>
          </div>
          <p role="status" className="mt-3 text-[14px] font-semibold text-black empty:hidden">
            {melding}
          </p>
          <p className="mt-3 text-[13px] leading-snug text-text-secondary">
            Kommentaren blir bare med i meldingen du sender. Den lagres ikke hos valg og politikk.
          </p>
        </div>
      )}
    </div>
  );
}
