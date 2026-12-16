import type { Metadata } from "next";
import Statistikkvalg from "@/components/Statistikkvalg";

// Intern side for den som jobber med nettsiden: slår av telling av egne besøk i Umami,
// for nettleseren siden åpnes i. Skjult for søkemotorer og står ikke i nettstedskartet.

export const metadata: Metadata = {
  title: "Egne besøk i statistikken — valg og politikk",
  robots: { index: false, follow: false },
};

export default function IkkeTellMeg() {
  return (
    <div className="px-6 py-12 md:py-16">
      <div className="mx-auto max-w-[1100px]">
        <h1 className="mb-4 max-w-[680px] font-display text-3xl leading-tight text-text-primary sm:text-4xl">
          Egne besøk i statistikken
        </h1>
        <p className="mb-8 max-w-[680px] text-[17px] leading-relaxed text-text-secondary">
          Her velger du om besøk fra denne nettleseren skal telles i besøksstatistikken til valgogpolitikk.no. Siden
          er laget for den som jobber med nettsiden.
        </p>
        <Statistikkvalg />
        <h2 className="mb-3 mt-10 max-w-[680px] font-display text-xl text-text-primary">Dette bør du vite</h2>
        <ul className="max-w-[680px] list-disc space-y-2 pl-5 text-[16px] leading-relaxed text-text-secondary">
          <li>Valget gjelder bare denne nettleseren på denne enheten. Gjør det samme på mobilen og i andre nettlesere du bruker.</li>
          <li>Lenker du åpner inne i Instagram eller Facebook, vises i appens egen nettleser. Den må stilles inn for seg.</li>
          <li>Private vinduer husker ikke valget.</li>
          <li>Sletter du nettleserdata, må du velge på nytt.</li>
        </ul>
      </div>
    </div>
  );
}
