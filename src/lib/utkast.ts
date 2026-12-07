// Sider som er bygd i kode (ikke i Pages CMS) og fortsatt er utkast.
// Så lenge en side står som «true» her, er den skjult for søkemotorer og
// står ikke i nettstedskartet. Sett til «false» når Gaute har godkjent siden.

export const UTKAST = {
  trappa: true,
  statsbudsjett: true,
  // Parti for parti, lønnsmottaker og budsjettomaten.
  partibudsjett: true,
  // /statsbudsjett/partiene/avtalen/mdg («Hva fikk MDG gjennomslag for?»). Publisert 4. desember 2026.
  mdg: false,
  // /statsbudsjett/partiene/avtalen («Budsjettavtalen: hvem fikk viljen sin?»).
  budsjettavtalen: false,
  // /kilder (kildeovervåkningen), kildebåndet på forsiden og «Siste nytt fra kildene».
  // Skjult 29. november 2026: Gaute vil lage noe bedre før det publiseres.
  // Når den settes til false: legg «Kilder» tilbake i meny og bunntekst i content/innstillinger.yml.
  kilder: true,
} as const;

// Lansert 29. november 2026. Med DEMO = false vises utkast ikke i lister, menyer eller på forsiden.
// De kan fortsatt åpnes med direkte adresse, merket «Utkast» og skjult for søkemotorer.
// Sett til true bare for å se alle utkast samlet lokalt. Skal ALDRI sendes til master som true.
export const DEMO = false;

export const SKJULT_FOR_SOK = { index: false, follow: false } as const;
