"use client";

import { useSyncExternalStore } from "react";

// Bryter for å holde egne besøk utenfor besøksstatistikken.
// Umami teller ikke besøk fra en nettleser der «umami.disabled» er satt i localStorage
// (https://docs.umami.is/docs/exclude-my-own-visits). Valget lagres bare i nettleseren.

const NOKKEL = "umami.disabled";
const ENDRET = "statistikkvalg-endret";

type Tilstand = "laster" | "telles" | "telles-ikke" | "utilgjengelig";

function les(): Tilstand {
  try {
    return window.localStorage.getItem(NOKKEL) ? "telles-ikke" : "telles";
  } catch {
    return "utilgjengelig";
  }
}

function abonner(varsle: () => void) {
  // «storage» sier fra når valget endres i en annen fane, «ENDRET» når det endres her.
  window.addEventListener("storage", varsle);
  window.addEventListener(ENDRET, varsle);
  return () => {
    window.removeEventListener("storage", varsle);
    window.removeEventListener(ENDRET, varsle);
  };
}

const STATUS: Record<Tilstand, string> = {
  laster: "Sjekker valget i denne nettleseren …",
  telles: "Besøk fra denne nettleseren telles.",
  "telles-ikke": "Besøk fra denne nettleseren telles ikke.",
  utilgjengelig: "Denne nettleseren lar ikke siden lagre valget. Prøv i et vanlig vindu, ikke et privat.",
};

export default function Statistikkvalg() {
  const tilstand = useSyncExternalStore<Tilstand>(abonner, les, () => "laster");

  function bytt() {
    try {
      if (tilstand === "telles-ikke") window.localStorage.removeItem(NOKKEL);
      else window.localStorage.setItem(NOKKEL, "1");
    } catch {
      // Nettleseren nekter lagring. Tilstanden under viser det.
    }
    window.dispatchEvent(new Event(ENDRET));
  }

  const kanVelge = tilstand === "telles" || tilstand === "telles-ikke";

  return (
    <div className="max-w-[680px] rounded-md border border-border bg-surface p-6">
      <p role="status" className="text-[18px] font-semibold leading-snug text-text-primary">
        {STATUS[tilstand]}
      </p>
      {kanVelge && (
        <button
          type="button"
          onClick={bytt}
          className="mt-5 inline-block rounded-[6px] bg-black px-6 py-3.5 text-[16px] font-semibold text-white hover:bg-text-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
        >
          {tilstand === "telles" ? "Ikke tell besøkene mine" : "Tell besøkene mine igjen"}
        </button>
      )}
    </div>
  );
}
