"use client";

import { useEffect } from "react";
import { NOKKEL, type Besokskilde as Kilde } from "@/lib/besokskilde";

// Husker hvor leseren kom fra, første gang en side lastes i et besøk (lagres i fanen, sessionStorage,
// ikke som informasjonskapsel). Påmeldingsskjemaet sender dette med til Beehiiv.
export default function Besokskilde() {
  useEffect(() => {
    try {
      if (sessionStorage.getItem(NOKKEL)) return;
      const url = new URL(window.location.href);
      const p = url.searchParams;
      const kilde: Kilde = { landingsside: url.pathname };
      for (const navn of ["utm_source", "utm_medium", "utm_campaign"] as const) {
        const verdi = p.get(navn);
        if (verdi) kilde[navn] = verdi.slice(0, 100);
      }
      if (document.referrer) {
        const fra = new URL(document.referrer);
        if (fra.hostname !== url.hostname) kilde.henvisning = (fra.origin + fra.pathname).slice(0, 300);
      }
      sessionStorage.setItem(NOKKEL, JSON.stringify(kilde));
    } catch {
      // Uten sessionStorage (f.eks. svært strenge personverninnstillinger) blir påmeldingen bare merket med siden.
    }
  }, []);
  return null;
}
