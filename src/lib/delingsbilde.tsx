import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";

// Delingsbildene (1200 × 630) som vises når noen deler en lenke på Facebook,
// Messenger, Slack, LinkedIn osv. Lages automatisk fra tittelen på siden,
// så de oppdateres når teksten endres i Pages CMS.

export const delingsStorrelse = { width: 1200, height: 630 };
export const delingsType = "image/png";

const BLEKK = "#000000";
const AKSENT = "#ff65c5";

async function skrifter() {
  const mappe = path.join(process.cwd(), "src/assets/fonts");
  const [interSvart, inter, interHalvfet] = await Promise.all([
    readFile(path.join(mappe, "inter-latin-900-normal.woff")),
    readFile(path.join(mappe, "inter-latin-400-normal.woff")),
    readFile(path.join(mappe, "inter-latin-600-normal.woff")),
  ]);
  return [
    { name: "Inter", data: interSvart, weight: 900 as const, style: "normal" as const },
    { name: "Inter", data: inter, weight: 400 as const, style: "normal" as const },
    { name: "Inter", data: interHalvfet, weight: 600 as const, style: "normal" as const },
  ];
}

/** Leser et bilde fra public/ (f.eks. første slide i en karusell) og gjør det om til PNG. */
async function lesBilde(offentligSti?: string): Promise<string | null> {
  if (!offentligSti || !offentligSti.startsWith("/")) return null;
  try {
    const fil = path.join(process.cwd(), "public", offentligSti);
    // Lastes først her: sharp og bildene pakkes bare med i delingsbildene som trenger dem (se next.config.ts).
    const { default: sharp } = await import("sharp");
    const png = await sharp(fil).resize({ height: 630 }).png().toBuffer();
    return `data:image/png;base64,${png.toString("base64")}`;
  } catch {
    return null;
  }
}

/** Profilbildet fra Instagram (bokryggene), brukt som lite merke ved domenenavnet. */
async function lesMerke(): Promise<string | null> {
  try {
    const png = await readFile(path.join(process.cwd(), "src/app/icon.png"));
    return `data:image/png;base64,${png.toString("base64")}`;
  } catch {
    return null;
  }
}

function kort(tekst: string, maks: number) {
  const t = tekst.trim();
  return t.length > maks ? `${t.slice(0, maks - 1).trimEnd()}…` : t;
}

export async function lagDelingsbilde({
  overlinje,
  tittel,
  undertekst,
  bilde,
  punkter,
}: {
  overlinje?: string;
  tittel: string;
  undertekst?: string;
  /** Sti i public/, f.eks. /bilder/karuseller/x/01.webp. Vises til høyre. */
  bilde?: string;
  /** Sakene på en oversiktsside (f.eks. påstandene på /myter). Da tegnes bildet som siden selv: tittel til venstre, sakene til høyre. */
  punkter?: string[];
}) {
  if (punkter && punkter.length > 1) return lagOversiktsbilde({ tittel, undertekst, punkter });
  const [slide, merke] = await Promise.all([lesBilde(bilde), lesMerke()]);
  const tittelKort = kort(tittel || "valg og politikk", 90);
  const tittelStr = tittelKort.length > 55 ? 54 : tittelKort.length > 30 ? 64 : 76;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: BLEKK }}>
        <div style={{ width: 12, height: "100%", background: AKSENT }} />
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "64px 64px 52px 60px",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column" }}>
            {overlinje && (
              <div style={{ display: "flex", alignItems: "center", marginBottom: 28 }}>
                <div style={{ width: 6, height: 24, background: AKSENT, borderRadius: 3, marginRight: 14 }} />
                <div
                  style={{
                    fontFamily: "Inter",
                    fontWeight: 600,
                    fontSize: 22,
                                        color: "rgba(255,255,255,0.6)",
                    textTransform: "",
                  }}
                >
                  {overlinje}
                </div>
              </div>
            )}
            <div style={{ fontFamily: "Inter", fontWeight: 900, fontSize: tittelStr, lineHeight: 1.05, letterSpacing: -1.5, color: "#fff" }}>
              {tittelKort}
            </div>
            {undertekst && (
              <div
                style={{
                  marginTop: 24,
                  fontFamily: "Inter",
                  fontSize: 26,
                  lineHeight: 1.45,
                  color: "rgba(255,255,255,0.7)",
                }}
              >
                {kort(undertekst, 140)}
              </div>
            )}
          </div>
          <div style={{ display: "flex", alignItems: "center" }}>
            {merke && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={merke} alt="" width={44} height={44} style={{ borderRadius: 8, marginRight: 16 }} />
            )}
            <div style={{ fontFamily: "Inter", fontWeight: 600, fontSize: 24, color: "#fff" }}>valgogpolitikk.no</div>
          </div>
        </div>
        {slide && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={slide} alt="" height={630} style={{ height: 630 }} />
        )}
      </div>
    ),
    { ...delingsStorrelse, fonts: await skrifter() },
  );
}

/**
 * Delingsbildet for en oversiktsside. Det ligner siden slik den ser ut på PC:
 * hvit bakgrunn, tittelen og ingressen til venstre, og de første sakene til høyre med svart strek mellom.
 */
async function lagOversiktsbilde({ tittel, undertekst, punkter }: { tittel: string; undertekst?: string; punkter: string[] }) {
  const merke = await lesMerke();
  const tittelKort = kort(tittel || "valg og politikk", 60);
  const vis = punkter.slice(0, 5).map((p) => kort(p, 76));
  // Fire eller fem saker får plass med litt mindre skrift. Med to eller tre er det rom for større.
  const str = vis.length > 3 ? 27 : 31;
  const luft = vis.length > 3 ? 17 : 22;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#fff" }}>
        <div style={{ width: 12, height: "100%", background: AKSENT }} />
        <div style={{ flex: 1, display: "flex", padding: "56px 60px 48px 56px" }}>
          <div style={{ width: 430, display: "flex", flexDirection: "column", justifyContent: "space-between", marginRight: 56 }}>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <div style={{ fontFamily: "Inter", fontWeight: 900, fontSize: 62, lineHeight: 1.03, letterSpacing: -1.5, color: BLEKK }}>
                {tittelKort}
              </div>
              {undertekst && (
                <div style={{ marginTop: 22, fontFamily: "Inter", fontSize: 24, lineHeight: 1.45, color: "#444" }}>
                  {kort(undertekst, 90)}
                </div>
              )}
            </div>
            <div style={{ display: "flex", alignItems: "center" }}>
              {merke && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={merke} alt="" width={44} height={44} style={{ borderRadius: 8, marginRight: 16 }} />
              )}
              <div style={{ fontFamily: "Inter", fontWeight: 600, fontSize: 24, color: BLEKK }}>valgogpolitikk.no</div>
            </div>
          </div>
          <div style={{ flex: 1, alignSelf: "flex-start", display: "flex", flexDirection: "column", borderBottom: `2px solid ${BLEKK}` }}>
            {vis.map((p, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  borderTop: `2px solid ${BLEKK}`,
                  padding: `${luft}px 0`,
                  fontFamily: "Inter",
                  fontWeight: 900,
                  fontSize: str,
                  lineHeight: 1.22,
                  letterSpacing: -0.5,
                  color: BLEKK,
                }}
              >
                {p}
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
    { ...delingsStorrelse, fonts: await skrifter() },
  );
}

const ROSA = "#ff65c5";
const SHARP_FOKUS: Record<string, string> = { venstre: "left", hoyre: "right", topp: "top", bunn: "bottom" };

/**
 * Delingsbildet for en nyhetsside (oversikt der sakene har bilder). Det ligner toppsaken på siden:
 * påstanden stort på rosa til venstre, og bildet til høyre.
 */
export async function lagNyhetsbilde({ sidetittel, tittel, bilde, fokus }: { sidetittel: string; tittel: string; bilde: string; fokus?: string }) {
  const BREDDE = 750;
  let foto: string | null = null;
  try {
    const { default: sharp } = await import("sharp");
    const png = await sharp(path.join(process.cwd(), "public", bilde))
      .resize({ width: BREDDE, height: 630, fit: "cover", position: SHARP_FOKUS[fokus ?? ""] ?? "centre" })
      .png()
      .toBuffer();
    foto = `data:image/png;base64,${png.toString("base64")}`;
  } catch {
    foto = null;
  }
  const merke = await lesMerke();
  const tekst = kort(tittel, 110);
  const str = tekst.length > 80 ? 38 : tekst.length > 58 ? 44 : 50;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: ROSA }}>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "48px 32px 44px 48px" }}>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontFamily: "Inter", fontWeight: 600, fontSize: 24, color: BLEKK, marginBottom: 22 }}>{kort(sidetittel, 40)}</div>
            <div style={{ fontFamily: "Inter", fontWeight: 900, fontSize: str, lineHeight: 1.08, letterSpacing: -1.2, color: BLEKK }}>{tekst}</div>
          </div>
          <div style={{ display: "flex", alignItems: "center" }}>
            {merke && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={merke} alt="" width={44} height={44} style={{ borderRadius: 8, marginRight: 16, border: `2px solid ${BLEKK}` }} />
            )}
            <div style={{ fontFamily: "Inter", fontWeight: 600, fontSize: 24, color: BLEKK }}>valgogpolitikk.no</div>
          </div>
        </div>
        {foto && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={foto} alt="" width={BREDDE} height={630} style={{ width: BREDDE, height: 630, borderLeft: `3px solid ${BLEKK}` }} />
        )}
      </div>
    ),
    { ...delingsStorrelse, fonts: await skrifter() },
  );
}
