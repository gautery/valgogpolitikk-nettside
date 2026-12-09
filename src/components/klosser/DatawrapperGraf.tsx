"use client";

import { useEffect, useRef, useState } from "react";

// Viser en graf fra Datawrapper. Gaute limer inn lenken til grafen i Pages CMS.
// Vi henter alltid siste publiserte versjon, så grafen oppdateres på nettsiden
// når den endres og publiseres på nytt i Datawrapper.

export default function DatawrapperGraf({
  id,
  tittel,
  startHoyde,
  onHoyde,
}: {
  id: string;
  tittel: string;
  /** Høyden rammen starter med. Brukes når to grafer bytter plass, så siden ikke hopper. */
  startHoyde?: number;
  /** Får beskjed når Datawrapper melder høyden på grafen. */
  onHoyde?: (hoyde: number) => void;
}) {
  const ramme = useRef<HTMLIFrameElement>(null);
  const [hoyde, setHoyde] = useState(startHoyde ?? 400);

  // Datawrapper sender høyden på grafen, slik at rammen passer på mobil og PC.
  useEffect(() => {
    function mottak(e: MessageEvent) {
      if (e.source !== ramme.current?.contentWindow) return;
      const h = e.data?.["datawrapper-height"]?.[id];
      if (typeof h === "number" && h > 0) {
        setHoyde(h);
        onHoyde?.(h);
      }
    }
    window.addEventListener("message", mottak);
    return () => window.removeEventListener("message", mottak);
  }, [id, onHoyde]);

  return (
    <iframe
      ref={ramme}
      title={tittel}
      aria-label={tittel}
      src={`https://datawrapper.dwcdn.net/${id}/`}
      scrolling="no"
      loading="lazy"
      className="block w-full min-w-full border-0"
      style={{ height: hoyde }}
    />
  );
}
