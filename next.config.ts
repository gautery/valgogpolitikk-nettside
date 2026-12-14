import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Hold funksjonene små. Uten dette pakker Next bildebehandlingen (sharp, ca. 35 MB) og hele public/bilder
  // og public/data/statsbudsjett inn i HVER funksjon, og hver utrulling tar da over 1 GB av «Functions Storage»
  // hos Vercel. Bare delingsbildene for sider med adresse fra innholdet ([side], [slug]) leser bilder når de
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
  // Navnene står også i OPPTATT i src/app/(site)/[side]/page.tsx, så ingen innholdsside kan få samme adresse.
  async redirects() {
    return [
      { source: "/budsjett", destination: "/statsbudsjett/partiene/avtalen", permanent: false },
      { source: "/kurs", destination: "/grunnkurs-i-ulikhet", permanent: false },
      // Lenker til bioen på Instagram, TikTok og Facebook. Sender til forsiden med merking, så påmeldinger
      // til nyhetsbrevet fra disse besøkene vises med riktig kilde i Beehiiv.
      { source: "/ig", destination: "/?utm_source=instagram&utm_medium=bio", permanent: false },
      { source: "/tt", destination: "/?utm_source=tiktok&utm_medium=bio", permanent: false },
      { source: "/fb", destination: "/?utm_source=facebook&utm_medium=lenke", permanent: false },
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
