import type { NextConfig } from "next";

// Adresser som er flyttet: gammel → ny. Desember 2026 ble sidene lagt i mapper, og adressen ble gruppe/sak
// (f.eks. /frp-bompenger → /frp/bompenger). De gamle adressene sendes videre for alltid (308), så lenker som er
// delt på Facebook, Instagram og i nyhetsbrev fortsatt virker, og søkemotorene flytter treffene til ny adresse.
// Flyttes en side igjen, legg den gamle adressen til her.
const FLYTTET: [string, string][] = [
  ["/frp-bompenger", "/frp/bompenger"],
  ["/frp-byrakrati", "/frp/byrakrati"],
  ["/frp-datasentre", "/frp/datasentre"],
  ["/frp-distriktene", "/frp/distriktene"],
  ["/frp-drivstoffavgifter", "/frp/drivstoffavgifter"],
  ["/frp-eiendomsskatt", "/frp/eiendomsskatt"],
  ["/frp-fagforeningsfradraget", "/frp/fagforeningsfradraget"],
  ["/frp-fordelingsprofil", "/frp/fordelingsprofil"],
  ["/frp-jernbanereformen", "/frp/jernbanereformen"],
  ["/frp-pensjon", "/frp/pensjon"],
  ["/frp-stromkabler", "/frp/stromkabler"],
  ["/frp-altea", "/listhaug/altea"],
  ["/frp-first-house", "/listhaug/first-house"],
  ["/frp-solberg-om-listhaug", "/listhaug/solberg-om-listhaug"],
  ["/700-000-utenfor-arbeidslivet", "/myter/700-000-utenfor-arbeidslivet"],
  ["/betaler-de-rike-mer-skatt-i-norge-enn-i-sverige-og-usa", "/myter/rike-betaler-mer-skatt-i-norge"],
  ["/er-finlands-statsbudsjett-halvparten-av-norges", "/myter/finland-statsbudsjett"],
  ["/eser-staten-ut", "/myter/eser-staten-ut"],
  ["/flyttet-milliardaerene-til-sveits-pa-grunn-av-formuesskatten", "/myter/milliardaerer-til-sveits"],
  ["/hva-mener-hoyres-og-frps-velgere-om-skatt-pa-de-rike", "/myter/hoyre-og-frp-velgere"],
  ["/progressiv-skatt-norge", "/myter/progressiv-skatt"],
  ["/trickle-down-gir-skattekutt-for-de-rike-vekst", "/myter/trickle-down"],
  ["/grunnkurs-i-ulikhet", "/grunnkurs"],
  ["/inntektsfordelingen-i-norge", "/grunnkurs/inntektsfordelingen"],
  ["/har-inntektsulikheten-okt", "/grunnkurs/har-inntektsulikheten-okt"],
  ["/formuesfordelingen-i-norge", "/grunnkurs/formuesfordelingen"],
  ["/har-formuesulikheten-okt", "/grunnkurs/har-formuesulikheten-okt"],
  ["/hvor-mye-skatt-vil-nordmenn-at-de-rike-skal-betale", "/grunnkurs/hva-mener-nordmenn"],
  ["/skatt-etter-inntekt-i-norge", "/grunnkurs/skatt-etter-inntekt"],
  ["/skatt-pa-de-rike-i-andre-land", "/grunnkurs/skatt-i-andre-land"],
  ["/hva-koster-lav-skatt-pa-de-rikeste", "/grunnkurs/hva-koster-lav-skatt"],
  ["/grunnkurset-fullfort", "/grunnkurs/fullfort"],
  ["/holdingselskap-og-utsatt-skatt", "/grunnkurs/holdingselskap-og-utsatt-skatt"],
  ["/privat-forbruk-i-selskaper", "/grunnkurs/privat-forbruk-i-selskaper"],
  ["/hva-er-fritaksmetoden", "/skattereform/fritaksmetoden"],
  ["/hva-er-verdsettelsesrabatt", "/skattereform/verdsettelsesrabatt"],
  ["/hva-foreslar-regjeringen-i-skattereformen", "/skattereform/regjeringens-forslag"],
  ["/hva-mener-partiene-om-skattereformen", "/skattereform/hva-mener-partiene"],
  ["/hva-var-skattekommisjonen", "/skattereform/skattekommisjonen"],
  ["/hvem-tjener-pa-lavere-formuesskatt", "/skattereform/hvem-tjener-pa-lavere-formuesskatt"],
  ["/skattehull-skattekommisjonen-ikke-tetter", "/skattereform/skattehull"],
  ["/skattekommisjonens-forslag", "/skattereform/skattekommisjonens-forslag"],
  ["/kommentar-budsjettavtalen", "/kommentar/budsjettavtalen"],
  ["/kommentar-frp", "/kommentar/frp-skuffer-sine-egne"],
  ["/kommentar-mdg", "/kommentar/mdg"],
  ["/kommentar-mdg-enighet", "/kommentar/mdg-enighet"],
];

const nextConfig: NextConfig = {
  // Hold funksjonene små. Uten dette pakker Next bildebehandlingen (sharp, ca. 35 MB) og hele public/bilder
  // og public/data/statsbudsjett inn i HVER funksjon, og hver utrulling tar da over 1 GB av «Functions Storage»
  // hos Vercel. Bare delingsbildene for sider med adresse fra innholdet ([side], [sak], [slug]) leser bilder når de
  // lages, så bare de får sharp og bildene med. /statsbudsjett og /trappa bygges ferdig ved utrulling og leser
  // ikke datafilene sine etterpå. Får de «revalidate», må public/data/statsbudsjett tas ut av lista under.
  outputFileTracingExcludes: {
    "/*": ["./node_modules/@img/**/*", "./node_modules/sharp/**/*", "./public/bilder/**/*", "./public/data/statsbudsjett/**/*"],
  },
  outputFileTracingIncludes: {
    // sharp lastes først når bildet leses, så Next sporer ikke avhengighetene selv: detect-libc og semver må stå her.
    "/**/\\[*\\]/opengraph-image*": [
      "./node_modules/sharp/**/*",
      "./node_modules/@img/**/*",
      "./node_modules/detect-libc/**/*",
      "./node_modules/semver/**/*",
      "./public/bilder/**/*",
    ],
  },
  // Demoadressen (…vercel.app) skal aldri havne i søkemotorene, heller ikke etter lansering.
  // Bare valgogpolitikk.no skal kunne søkes opp.
  // Korte adresser som er lette å si og skrive: valgogpolitikk.no/budsjett og /kurs.
  // Midlertidig videresending (307), så de kan pekes et annet sted senere, f.eks. til neste års budsjett.
  // Navnene står også i OPPTATT i src/components/Innholdsside.tsx, så ingen innholdsside kan få samme adresse.
  async redirects() {
    return [
      { source: "/budsjett", destination: "/statsbudsjett/partiene/avtalen", permanent: false },
      { source: "/kurs", destination: "/grunnkurs", permanent: false },
      // Lenker til bioen på Instagram, TikTok og Facebook. Sender til forsiden med merking, så påmeldinger
      // til nyhetsbrevet fra disse besøkene vises med riktig kilde i Beehiiv.
      { source: "/ig", destination: "/?utm_source=instagram&utm_medium=bio", permanent: false },
      { source: "/tt", destination: "/?utm_source=tiktok&utm_medium=bio", permanent: false },
      { source: "/fb", destination: "/?utm_source=facebook&utm_medium=lenke", permanent: false },
      ...FLYTTET.map(([source, destination]) => ({ source, destination, permanent: true })),
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: ".*\\.vercel\\.app" }],
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
};

export default nextConfig;
