// Felles for MDG-siden: typene og merkene i tavla. MDG er ikke part i budsjettavtalen, så
// merkene sier ikke hva partiet «fikk», men om forslaget ligger i avtalen de andre inngikk.

// «nytt tiltak» = kom inn i forhandlingene 7. desember og sto ikke i MDGs alternative budsjett.
export type MdgMerke = "ligger i avtalen" | "delvis" | "liten grad" | "nytt tiltak" | "ikke i avtalen" | "motsatt vei";
export type MdgSak = { tittel: string; tema?: string; mdg: string; avtalen: string; merke: MdgMerke };

// Temaene sakene grupperes i, i denne rekkefølgen. Navnene må være de samme som i feltet «tema»
// i content/budsjettavtalen-mdg.yml og i .pages.yml. En sak uten kjent tema havner under ANDRE.
// NYTT er det som kom inn i avtalen da MDG ble med 7. desember 2026. Det står først og har egen farge.
export const NYTT = "Nytt 7. desember";
export const TEMAER = [NYTT, "Klima og energi", "Skatter og avgifter", "Natur og hav", "Samferdsel", "Velferd", "Internasjonalt"] as const;
export const ANDRE = "Andre saker";

export const MERKER: Record<MdgMerke, { tekst: string; klasse: string }> = {
  "ligger i avtalen": { tekst: "Ligger i avtalen", klasse: "border-black bg-black text-white" },
  delvis: { tekst: "Ligger delvis i avtalen", klasse: "border-black bg-white text-black" },
  "liten grad": { tekst: "Ligger i liten grad i avtalen", klasse: "border-black border-dashed bg-white text-black" },
  "nytt tiltak": { tekst: "Nytt tiltak i avtalen", klasse: "border-mdg bg-mdg text-white" },
  "ikke i avtalen": { tekst: "Ligger ikke i avtalen", klasse: "border-border bg-surface text-text-muted" },
  "motsatt vei": { tekst: "Avtalen går motsatt vei", klasse: "border-black bg-[#ffd1ee] text-black" },
};
export const REKKEFOLGE: MdgMerke[] = ["ligger i avtalen", "delvis", "liten grad", "nytt tiltak", "ikke i avtalen", "motsatt vei"];
export const merke = (m?: string) => MERKER[m as MdgMerke] ?? MERKER["ikke i avtalen"];

// Fylt sirkel = ligger i avtalen, halv = delvis, kvart = liten grad, tom = ikke, kryss = avtalen går motsatt vei.
// Grønn rute med pluss = nytt tiltak.
export function Merke({ m }: { m?: string }) {
  if (m === "nytt tiltak") {
    return (
      <svg aria-hidden="true" viewBox="0 0 18 18" className="h-[18px] w-[18px]">
        <rect x="2" y="2" width="14" height="14" rx="2" fill="#347103" stroke="#347103" strokeWidth="1.5" />
        <path d="M9 5.5v7M5.5 9h7" stroke="#fff" strokeWidth="1.75" strokeLinecap="round" />
      </svg>
    );
  }
  if (m === "motsatt vei") {
    return (
      <svg aria-hidden="true" viewBox="0 0 18 18" className="h-[18px] w-[18px]">
        <rect x="2" y="2" width="14" height="14" rx="2" fill="#ffd1ee" stroke="#000" strokeWidth="1.5" />
        <path d="M6 6l6 6M12 6l-6 6" stroke="#000" strokeWidth="1.75" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg aria-hidden="true" viewBox="0 0 18 18" className="h-[18px] w-[18px]">
      {m === "delvis" && <path d="M9 2a7 7 0 0 0 0 14z" fill="#000" />}
      {m === "liten grad" && <path d="M9 9V2a7 7 0 0 0-7 7z" fill="#000" />}
      <circle
        cx="9"
        cy="9"
        r="7"
        fill={m === "ligger i avtalen" ? "#000" : "none"}
        stroke={m === "ligger i avtalen" || m === "delvis" || m === "liten grad" ? "#000" : "#5f5f5f"}
        strokeWidth="1.5"
      />
    </svg>
  );
}
