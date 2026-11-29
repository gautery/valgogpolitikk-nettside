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
