// Felles for budsjettavtalen: typene, hvem som vant en sak, og merkene i tavla.
// Brukes av siden (Avtale.tsx) og av hovedsaken på forsiden (Klosser.tsx).

export type Utfall = "fikk det" | "fikk noe" | "fikk lite" | "fikk ikke" | "ville ikke prioritere" | "nytt tiltak";
/** mer: avtalen gir minst 10 prosent mer enn partiet krevde til samme formål (bare sammen med «fikk det»). */
export type Krav = { parti: string; krav: string; utfall: Utfall; mer?: boolean };
export type AvtaleSak = {
  tittel: string;
  /** Valgfri forklaring uten fagord. Vises øverst i kortet, rett under linja om hvem som fikk hva. */
  forklaring?: string;
  /** Bolken saken står i (se TEMAER i mdg-felles.tsx). Tom eller ukjent = «Andre saker». */
  tema?: string;
  avtalen: string;
  regjeringen: string;
  krav: Krav[];
};

export const REKKEFOLGE = ["Sp", "SV", "Rødt", "MDG"];
export const KOLONNER = "grid grid-cols-[minmax(0,1fr)_repeat(4,34px)] items-center";
const liste = (a: string[]) => a.join(", ").replace(/, ([^,]*)$/, " og $1");

// Hvem vant saken: Ap når avtalen lar regjeringens forslag stå, ellers partiene som fikk noe.
export function vinner(s: AvtaleSak): { ap: boolean; tekst: string } {
  const med = (u: Utfall) =>
    s.krav.filter((k) => k.utfall === u).map((k) => k.parti).sort((a, b) => REKKEFOLGE.indexOf(a) - REKKEFOLGE.indexOf(b));
  const fullt = med("fikk det");
  const noe = med("fikk noe");
  const lite = med("fikk lite");
  if (fullt.length + noe.length + lite.length === 0) {
    if (s.krav.some((k) => k.utfall === "nytt tiltak")) return { ap: false, tekst: "Nytt tiltak etter at MDG ble med" };
    return { ap: true, tekst: "Ap fikk viljen sin" };
  }
  const deler = [];
  if (fullt.length) deler.push(`${liste(fullt)} fikk fullt gjennomslag`);
  if (noe.length) deler.push(`${liste(noe)} fikk noe gjennomslag`);
  if (lite.length) deler.push(`${liste(lite)} fikk lite gjennomslag`);
  const ikkePrioritere = med("ville ikke prioritere");
  if (ikkePrioritere.length) deler.push(`${liste(ikkePrioritere)} ville ikke prioritere dette`);
  return { ap: false, tekst: deler.join(". ") };
}

// Merket i tavla: fylt sirkel = fikk det, halv = fikk noe, kvart = fikk lite, tom = fikk ikke,
// firkant med kryss = avtalen bruker penger på noe partiet ville kutte i eller bruke på noe annet, strek = ingen krav med. Grensene står i docs/kildetabell-budsjettavtalen.md.
export function Merke({ u, mer }: { u?: Utfall; mer?: boolean }) {
  if (!u) return <span aria-hidden="true" className="block h-px w-2.5 bg-text-muted" />;
  if (u === "nytt tiltak") {
    return (
      <svg aria-hidden="true" viewBox="0 0 18 18" className="h-[18px] w-[18px]">
        <rect x="2" y="2" width="14" height="14" rx="2" fill="#347103" stroke="#347103" strokeWidth="1.5" />
        <path d="M9 5.5v7M5.5 9h7" stroke="#fff" strokeWidth="1.75" strokeLinecap="round" />
      </svg>
    );
  }
  if (u === "ville ikke prioritere") {
    return (
      <svg aria-hidden="true" viewBox="0 0 18 18" className="h-[18px] w-[18px]">
        <rect x="2" y="2" width="14" height="14" rx="2" fill="#fff" stroke="#000" strokeWidth="1.5" />
        <path d="M6 6l6 6M12 6l-6 6" stroke="#000" strokeWidth="1.75" strokeLinecap="round" />
      </svg>
    );
  }
  if (u === "fikk det" && mer) {
    return (
      <svg aria-hidden="true" viewBox="0 0 18 18" className="h-[18px] w-[18px]">
        <circle cx="9" cy="9" r="8" fill="none" stroke="#000" strokeWidth="1.2" />
        <circle cx="9" cy="9" r="5.2" fill="#000" />
      </svg>
    );
  }
  return (
    <svg aria-hidden="true" viewBox="0 0 18 18" className="h-[18px] w-[18px]">
      {u === "fikk noe" && <path d="M9 2a7 7 0 0 0 0 14z" fill="#000" />}
      {u === "fikk lite" && <path d="M9 9V2a7 7 0 0 0-7 7z" fill="#000" />}
      <circle
        cx="9"
        cy="9"
        r="7"
        fill={u === "fikk det" ? "#000" : "none"}
        stroke={u === "fikk ikke" ? "#5f5f5f" : "#000"}
        strokeWidth="1.5"
      />
    </svg>
  );
}

// Innholdet i én rad: saken og ett merke per parti. Raden selv (knapp eller vanlig linje) lager den som bruker den.
export function RadInnhold({ s }: { s: AvtaleSak }) {
  const utfall = (parti: string) => s.krav.find((k) => k.parti === parti)?.utfall;
  const mer = (parti: string) => !!s.krav.find((k) => k.parti === parti)?.mer;
  return (
    <>
      <span className="pr-3 text-[15px] font-semibold leading-snug text-black">
        {s.tittel}
        <span className="sr-only">. {vinner(s).tekst}.</span>
      </span>
      {REKKEFOLGE.map((p) => (
        <span key={p} className="flex justify-center">
          <Merke u={utfall(p)} mer={mer(p)} />
          <span className="sr-only">
            {p}: {utfall(p) ?? "ingen krav med"}
            {mer(p) ? ", og mer enn kravet" : ""}.
          </span>
        </span>
      ))}
    </>
  );
}

export function Tegnforklaring({ className = "" }: { className?: string }) {
  return (
    <ul className={`flex flex-wrap gap-x-5 gap-y-2 text-[13.5px] ${className}`}>
      <li className="flex items-center gap-1.5">
        <Merke u="fikk det" /> Fikk det
      </li>
      <li className="flex items-center gap-1.5">
        <Merke u="fikk det" mer /> Fikk mer enn de ba om
      </li>
      <li className="flex items-center gap-1.5">
        <Merke u="fikk noe" /> Fikk noe
      </li>
      <li className="flex items-center gap-1.5">
        <Merke u="fikk lite" /> Fikk lite
      </li>
      <li className="flex items-center gap-1.5">
        <Merke u="fikk ikke" /> Fikk ikke
      </li>
      <li className="flex items-center gap-1.5">
        <Merke u="ville ikke prioritere" /> Ville ikke prioritere
      </li>
      <li className="flex items-center gap-1.5">
        <Merke u="nytt tiltak" /> Nytt tiltak etter 7. desember
      </li>
      <li className="flex items-center gap-1.5">
        <span aria-hidden="true" className="h-[14px] w-[22px] bg-[#ffd1ee] outline outline-1 outline-border-light" /> Ap fikk viljen sin
      </li>
    </ul>
  );
}
