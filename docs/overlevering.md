# Overlevering: valgogpolitikk.no

Skrevet 22. november 2026 for å starte en ny samtale. Lim inn denne fila, eller be Claude lese
`docs/overlevering.md` i repoet gautery/valgogpolitikk-nettside. Grunnkurset har et eget tillegg:
`docs/overlevering-grunnkurs.md`. Les begge. Siste gjennomgang står nederst i denne fila.

Alt som er merket **Uavklart** er ikke bestemt. Ikke bygg videre på det uten å spørre Gaute først.

## Start her (oppdatert 27. november 2026, kveld)

Notatene er skrevet lagvis gjennom flere dager. Der to avsnitt sier forskjellige ting, gjelder det nyeste.
Denne delen er fasiten for hvor vi står.

**På demoen nå** (`master`, valgogpolitikk-nettside.vercel.app), alt merket som utkast:

- Grunnkurs i ulikhet, åtte leksjoner. Gaute skrev om leksjon 3–8 i Pages CMS 27. november.
- Quiz før feiringen, seks påstander som alle er feil (`/grunnkurset-fullfort`).
- Lønnsmottaker-sida, budsjettomaten og «Hvem fikk viljen sin?» med tall for 2027.
- Parti for parti-sidene, fortsatt med prøvedata for 2026.

Ingen greiner har arbeid som ikke ligger i `master`.

**Slik svarer du Gaute**

- Han skriver fra mobilen. Svar kort, på norsk, med svaret først og punktlister.
- Han vil ha forslag, ikke endringer, i tekst han har skrevet selv. Åpenbare feil kan rettes, og meldes.
- Han ber ofte om at tall graves fram. Vær nøyaktig, les kilden selv og si fra når et tall er ditt eget
  regnestykke.

**Slik jobber vi i repoet**

- Hent `master` først, hver gang. Gaute lagrer ofte fra Pages CMS mens vi jobber.
- Avtalte endringer legges rett på `master`. Sikkerhetsfilteret i arbeidsmiljøet kan likevel nekte et push
  som ikke er uttrykkelig bestilt. Legg det da på en grein og be Gaute si «legg det på demoen».
- Vent rundt 90 sekunder etter push, og kontroller siden på demoen før du sier at den ligger ute.
- `npx next build` feiler av og til første gang på Google Fonts. Kjør én gang til.
- Test med Playwright og Chrome som finnes i arbeidsmiljøet (`/usr/bin/google-chrome`, `--no-sandbox`).
  Mot demoen må nettleseren bruke proxyen i `HTTPS_PROXY`. Lokalt: `--no-proxy-server`.
- Skript og nedlastede filer i arbeidsmiljøet forsvinner med samtalen. Det som skal brukes igjen, ligger i
  `scripts/` i repoet. Kildene må lastes ned på nytt, se lenkene i grunnkurs-notatet.
- Commit-meldinger avsluttes med linjene som samtalen selv oppgir (Co-Authored-By og Claude-Session).

**Venter på svar fra Gaute**

- Grunnkurset: se «Åpne punkter» øverst i `docs/overlevering-grunnkurs.md`.
- Budsjettsidene: sjekke tallet 7,4 mrd. i oljepenger mot Aps uttalelse, se over dommene på «Hvem fikk
  viljen sin?», og si om avtalen skal inn som egen rad på lønnsmottaker-sida og i budsjettomaten.
- Innst. 2 S (2026–2027) fra finanskomiteen ventes 30. november. Da kan parti for parti-sidene få tall for
  2027, og anslagene på lønnsmottaker-sida kan byttes ut med satsene i innstillingen.

---

## Om Gaute og arbeidsreglene

Gaute driver @valgogpolitikk (Instagram, TikTok, nyhetsbrev på Beehiiv). Han skriver norsk, og svar skal være på norsk.
Han er ikke programmerer, men kan statistikk.

Faste regler:

- **Ikke gjeninnfør tekst eller innhold som er fjernet, og ikke legg til nytt innhold uten å spørre først.**
  Utkast skal merkes som utkast og godkjennes av Gaute.
- **Bruk alltid skillene carousel-design og frontend-design** i produksjon.
- **Hent inspirasjonskilder faktisk**, ikke gjett hva de inneholder.
- **Hemmeligheter** (f.eks. Beehiiv-nøkkelen) legges rett inn i Vercel, aldri i chatten.
- **Lansering:** valgogpolitikk.no viser «kommer snart» til Gaute sier fra. Ved lansering slettes `src/proxy.ts`.
- **90-tallskarusellen:** Gautes egne formuleringer skal stå ordrett.
- **Blokkerte nettsteder:** Hvis et nettsted blokkerer nedlasting (f.eks. regjeringen.no), ikke gå rundt det.
  Be Gaute laste ned og legge ved fila.
- **Navngitte personer** (f.eks. de rikeste på Kapital-lista) skal være et bevisst valg fra Gaute.

## Teknisk oppsett

- **Nettsiden:** repo gautery/valgogpolitikk-nettside, Next.js 16, Vercel, gren `master`.
  Push til `master` gir ny forhåndsvisning på Vercel. Les `node_modules/next/dist/docs/` før kodeendringer
  (se AGENTS.md).
  **Avtalt 27. november 2026:** Gaute vil at endringer vi er blitt enige om, legges på demoen (`master`)
  uten at han må be om det hver gang. Gjelder det han har bestemt eller sagt ja til. Forslag han ikke
  har svart på, og nytt innhold han ikke har bedt om, ligger på en grein til han har sett det.
- **Kildeovervåking:** repo gautery/kildeoverv-kning (gren `main`). Henter saker fra kildene i `kilder.yaml`
  og deler dem i tre spor: rapporter, tall og løpende nytt. Civita og Rødt er slått av.
- **Pages CMS** (app.pagescms.org) brukes til redigering. Oppsettet ligger i `.pages.yml`.
- **SSB-data:** statistikkbankens API (data.ssb.no) virker fra arbeidsmiljøet. regjeringen.no gjør det ikke.
- **Tall fra figurer:** Når en rapport bare har tall i figurer, leses de ut av vektorgrafikken i PDF-en
  (PyMuPDF: punktkoordinater mot aksemerkene). Avlesningen kontrolleres alltid mot et kjent tall.

## Sider og status

Alle sidene under er **utkast**, merket som det på siden og skjult for søkemotorer. Ingen er godkjent av Gaute.

### /trappa: «Trappa til toppen» (laget 22. november)

- **Kalkulator:** du skriver inn inntekten din og ser hvor mange som tjener mindre (SSB 2024, 25 år og eldre).
- **Inntektstrappa i riktig målestokk:** snittinntekt med og uten overskuddet i selskapene.
- **Jo rikere, jo mindre i skattemeldingen:** skattbar andel og skattesats helt opp til de rundt 20 øverste.
- **Formue:** tall fra Kapital 400 og en formuestrappa i riktig målestokk (2 millioner kroner per piksel)
  med teller mens man scroller.
- **Forklaringer:** «Hvorfor to tall?» og «Slik er tallene regnet».

Filer:

- Tall: `scripts/trappa.py` lager `public/data/trappa/trappa.json`.
- Tekst: `content/trappa.yml`, som redigeres i Pages CMS under «Trappa til toppen».
  `{ord}` i teksten byttes ut med tall.
- Kode: `src/components/trappa/` (Trappa.tsx og Formuevegg.tsx), `src/lib/trappa*.ts`
  og `src/app/(site)/trappa/page.tsx`.

Kilder og hovedtall:

- **SSB tabell 06655 og 07006 (2024):** grenser for bruttoinntekt. Median 576 000, topp 10 % 1,38 mill.,
  topp 1 % 2,64 mill., topp 0,1 % 8,4 mill. og topp 0,01 % rundt 28 mill. Det siste er et anslag.
- **Vestad (2024), SSB Rapporter 2024/32, figur C.1 og C.2 (år 2022):** andel av all inntekt og snittinntekt.
  - Topp 10 %: 27,5 % → 37,1 % med overskuddet i selskapene.
  - Topp 1 %: 7,8 % → 18,2 %.
  - Topp 0,1 %: 2,6 % → 11,1 %, og snittinntekt 16 → 74 mill.
  - Avlesningen er kontrollert mot Nasjonalbudsjettet 2027, figur 6.18 (stemmer på desimalen).
- **Ring, Seim og Zucman (2026), NBER WP 35534** (ikke fagfellevurdert ennå):
  - Figur 9d: andelene i toppgruppene. De summerer seg til topp 1 % hvert år, som er kontrollen.
  - Figur 5: skattesats og skattbar andel per gruppe.
  - Figur 2: andel av inntekten som blir liggende i selskapene.
  - Figur A12: topp 100-familiene i Kapital 400.
  - Figur A17: skattbar formue er rundt 30 % av Kapitals anslag.
- **Topp 0,01 %:** snittinntekt rundt 340 mill. (snitt 2018–2020). Regnet ut som andelen hos Ring, Seim og Zucman
  × nasjonalinntekten for Fastlands-Norge (SSB) ÷ antall voksne over 20 år.
- **SSB tabell 10318 (2024):** husholdningenes formue. Median 2,0 mill., topp 1 % i snitt 85 mill.,
  topp 0,1 % i snitt 402 mill.
- **Kapital 400 (2026), gjengitt av NTB:** til sammen 2 699 mrd., 518 milliardærer, nr. 1–3: 325, 210 og 84,3 mrd.
  Nær 60 % av verdiene styres helt eller delvis fra utlandet.

Svakheter som står på siden:

- Forskjellige år og inntektsbegreper i de ulike kildene.
- SSB måler husholdninger, mens Kapital måler personer og familier, også de som har flyttet ut.
- Grensa for topp 0,01 % er et anslag.

### Andre sider

- **/statsbudsjett:** hva pengene går til og hvor de kommer fra. Bygger på Gul bok 2027 og vedtatte budsjetter fra DFØ
  (`scripts/statsbudsjett.py`).
- **/skraablikk/rare-ting-90-tallet:** Skråblikk-karusell med forklaringer som rulles ut.
  Forklaringen om KrF mangler et sitat fra Gautes dokumenter.
- **/stromleverandorer:** karusellside. Mangler Instagram-lenke, og påstandene i slide 11 mangler kilder.
- **/tema/skatt:** temaside.
- **/kilder:** kildeoversikten med faner for rapporter, tall og løpende nytt.

## Venter på Gaute

- Godkjenne eller rette utkastene over. Det gjelder særlig tekstene på /trappa.
- Bestemme om de tre rikeste skal stå med navn i formuestrappa (Fredriksen, Hagen, Røkke).
- Logge inn i Pages CMS og gi GitHub-appen tilgang til bare de to repoene.
- Legge Beehiiv-nøklene inn i Vercel og slå på totrinnsinnlogging (Vercel, Gigahost, GitHub).
- Legge inn Instagram-lenker til karusellene og sjekke bilderettigheter for fotoene i slidene.
- Før lansering: bytte ut eksempelinnleggene, fjerne TestBanner og slette `src/proxy.ts`.

## Uavklart

- **Innledning til /trappa:** Gaute har en idé til vinkling: «Hvor rike er "de rike"?».
  - Problemet: hvem er de rike, egentlig? Naboen som er elektriker, legen, eller noen få tusen helt på toppen?
  - Kjernen: de to problemene i debatten er at de rike betaler for lite skatt, og at de kan påvirke demokratiet
    uforholdsmessig mye.
  - Claude foreslo en tekst og en oppbygging. Den er **ikke lagt inn**. Gaute vil kanskje skrive den selv.
- **«Skole i ulikhet»:** en serie leksjoner med kilder, der /trappa kan bli én leksjon.
  Neste leksjon blir kanskje «hvor lite de betaler i skatt». Claude foreslo åtte leksjoner, men oppsettet blir
  trolig annerledes:
  1. Hvem er de rike?
  2. Hvor mye skatt betaler de?
  3. Hvordan slipper de unna?
  4. Hvor kommer pengene fra?
  5. Flytter de ut?
  6. Verdiskaping eller markedsmakt?
  7. Makt og innflytelse
  8. Hva kan gjøres?
- **Kort med et konkret eksempel** (Gustav Magnar Witzøe og Kvarv-regnskapet): satt på vent av Gaute.
- **Forbedringer av statsbudsjettsiden, del 1:**
  - per 100-lapp, per innbygger og prisjustering
  - snarveier og søk, og en merknad om kommunene
  - flagg for omorganiseringer, avrunding og gruppering av små ruter
  - Gaute har ikke svart på om dette skal gjøres.
- **Partienes alternative budsjetter:** når Innst. 2 S (2026–2027) kommer.
- **Trafikk før lansering:** OG-bilder, sitemap og Search Console (Gaute må logge inn selv),
  og lenker fra karusellene til kildesidene.
- **Senere ideer:**
  - spørsmålssider (myter)
  - nyhetsbrevet «Uka i kildene»
  - oversikt over hele offentlig sektor
  - sider før kommunevalget 2027
  - flere tekster fra /trappa i Pages CMS: etikettene på søylene, tekstene nedover formuestrappa
    og resultatteksten i kalkulatoren

## Gjennomgang 27. november

Claude gikk gjennom hele demoen på mobil (360, 375 og 390 piksler) og utkastet på grenen `offentlig-sektor-side`.

Rettet (ligger i `master`):

- Lange ord i hovedoverskrifter deles med bindestrek (`h1` i `globals.css`). Før stakk overskriftene i leksjon 2,
  leksjon 4, holdingselskap-leksjonen og /stromleverandorer ut av skjermen på smale telefoner.
- Den skjulte tabellen på /trappa gjorde siden 492 piksler bred. Den ligger nå i en `sr-only`-boks.
- /kontrollsenter er slettet. Siden var en rest fra den første prototypen, og passordet sto i koden.
- Skrivefeil: «ulihet» på forsiden, «bedre mer nøyaktige» og «de beste dataen» i leksjon 2.

Ikke rettet: På 320 piksler (de aller smaleste telefonene) er forsiden, /statsbudsjett, /trappa, /karuseller
og to leksjoner fortsatt noen piksler for brede.

Vurderinger Gaute må ta (ikke bygg på dem uten svar):

1. Lansere en liten versjon før skattelistene 2. desember, eller vente til alt er klart?
2. Leksjon 2: avklart. Ingressen sier nå «som på 1880-tallet». Graftittelen i Datawrapper (`krafw`) sier
   fortsatt «for hundre år siden» og må rettes i Gautes Chrome.
3. Leksjon 1: ingressen sier «rundt 1/5», overskriften lenger ned «nesten en fjerdedel» (23 prosent).
4. /tema/skatt bruker offisielle tall (21,7 prosent av formuen, 9–17 prosent skatt for de 0,1 prosent rikeste).
   Grunnkurset sier 37 prosent og 32 prosent.
5. Leksjon 8: 108 milliarder i teksten, 127 milliarder i karusellen.
6. Leksjon 6: SSB-tallene 8 og 11,5 prosent (Aaberge mfl. 2021) er tatt ut fordi de ikke er sjekket.
7. Fjerne eksempelinnleggene og «Analyser» fra meny og forside til det finnes ekte tekster?
8. Meny: Grunnkurs, Trappa og Statsbudsjett inn, Instagram og TikTok ned i bunnteksten.
   Bunnteksten: «OECD, SSB, Eurostat» ut.
9. Forsiden: inntektsfeltet fra Trappa øverst, og kort for Trappa, Grunnkurs og Statsbudsjett rett under.
10. Nyhetsbrev-påmelding på forsiden, i bunnteksten og etter leksjoner og karusellsider.
11. Deleknapp på resultatet i Trappa-kalkulatoren.
12. Karusellsidene: store slides som på Skråblikk, og skjule «Argument, ingen nye tall».
13. /kilder: vise bare utvalgte saker, og fjerne duplikater og utenlandske artikler utenfor tema.
14. De tre rikeste med navn i formuestrappa.
15. /offentlig-sektor: flytte til nytt design før eller etter lansering?

Bare Gaute kan gjøre:

- Skrive Om-teksten og leksjonen om privat forbruk i selskaper (begge har stikkord nå).
- Lese og slette «Til deg, Gaute»-notatene i leksjon 6 og 8.
- Åpne Chrome på PC-en, så Claude kan rette graftittelen til leksjon 2 i Datawrapper.
- Fylle inn eller godkjenne de seks «Legg inn …»-merknadene på /skatt-pa-de-rikeste.
- Legge inn Instagram-lenker på de tre karusellsidene.
- Sjekke bilderettigheter for fotoene i slidene.
- E-post er avklart: nettstedet bruker valgogpolitikk@proton.me inntil videre (Gaute, 27. november).
- Bytte passord andre steder hvis passordet fra /kontrollsenter er brukt der.
- Beehiiv-nøklene i Vercel og totrinnsinnlogging, hvis det ikke er gjort.
- Godkjenne utkastene og si «lanser».

## Forsiden: Grunnkurset løftet fram (27. november, kveld)

Gaute ba om at forsiden kobles til Grunnkurset og det andre som er ferdig. Ligger på demoen.

- **Ny kloss «Fremhevet»** (`fremhevet` i `Klosser.tsx`, `klosser.ts` og `.pages.yml`): svart felt med overskrift,
  tekst, rosa knapp og nummerert liste. En linje uten lenke blir mellomtittel. Forsiden bruker den til Grunnkurset,
  rett under toppfeltet. Tekstene er Gautes egne, hentet fra oversiktssiden. Redigeres i Pages CMS under Forsiden.
- Peker klossen på en side som er utkast, vises merket «Utkast» på demoen, og feltet skjules etter lansering.
- «Utforsk» gjentar ikke sider som er løftet fram. «Grunnkurs» står først i menyen.
- Be Gaute laste Pages CMS på nytt før han redigerer forsiden.

**Ryddet 27. november, etter at Gaute sa ja** (ligger på demoen):

- TestBanner er slettet. «Siste analyser» er tatt ut av forsiden og «Analyser» ut av menyen.
  Eksempelinnleggene ligger fortsatt på /analyser og /innlegg/…, men er skjult for søkemotorer.
- Bunnteksten: «OECD, SSB, Eurostat» er byttet ut med lenker til Grunnkurs, Karuseller, Kilder og Om
  (`content/innstillinger.yml`, redigeres i Pages CMS under Innstillinger). Teksten er gjort større.
- Sidetittel, beskrivelse og delingsbilde bruker Gautes egen tekst fra toppfeltet (`src/app/layout.tsx`,
  `src/app/opengraph-image.tsx`).
- `src/app/sitemap.ts` lister bare sider som ikke er utkast, så sider kommer med av seg selv når
  «Utkast» fjernes. `src/app/robots.ts` peker på nettstedskartet.
- `next.config.ts` setter `X-Robots-Tag: noindex` på alle vercel.app-adresser, også etter lansering.
- Lange ord i karuselltitlene deles, så forsiden og /karuseller holder 320 piksler.

**Ny forside (natt til 28. november), godkjent av Gaute:** utkastet er nå forsiden (`content/forside.md`).
Siden `/forside-utkast` og filen bak er slettet.

- **Hovedsaken øverst er en karusell, ikke en leksjon.** Gaute vil ikke at en leksjon fra Grunnkurset
  selges inn som første sak. Kurset har sitt eget felt under.
- **Kloss «Hovedsak»** (`hovedsak`): feltet `karusell` tar filnavnet til en karusell eller et skråblikk
  (nå `skatt-pa-de-rikeste`). Tittel, ingress og de fire første slidene hentes derfra, og slidene kan sveipes.
  Uten karusell kan klossen vise ett funn med søyler (`tall`). Er karusellen utkast, skjules hele hovedsaken
  etter lansering.
- **Karusellkortene** har samme oppsett overalt: bilde, merkelapp («Karusell» svart, «Skråblikk» rosa),
  tittel, ingress og dato med antall slides. På mobil ligger bildet til venstre. Hovedsaken gjentas ikke i lista.
- **Karuseller har fått feltet `dato`.** De to karusellene mangler dato. Gaute må fylle inn selv, Claude vet
  ikke når de ble publisert.
- **«Fremhevet»** (Grunnkurs-feltet): `merknad` («Omtrent 25 minutter til sammen», Claudes anslag) og `seAlle`,
  som gjør at mobil viser første gruppe og en lenke til resten.
- «Utforsk» er ute av forsiden. Nyhetsbrev ligger mellom karusellene og kildene.
- Forbildene Gaute sa ja til: toppen fra VG (én stor sak), kortene fra NRK (likt oppsett, merkelapper),
  detaljene fra NYT (sammendragslinje, dato, kilde).

**Toppsak 28. november: budsjettavtalen.** Gaute ba om at «Hvem fikk viljen sin?» blir hovedsak på forsiden.

- `hovedsak` i `content/forside.md` har nå `tavle: budsjettavtalen` i stedet for `karusell`. Da vises de seks
  første radene av tavla, med tittel, første avsnitt av ingressen og knappen «Se alle 18 sakene» hentet fra
  `content/budsjettavtalen.yml`. Skattekarusellen ligger igjen i lista under.
- **Kommentar fra Gaute (28. november):** teksten er hans egen og ligger på `/kommentar-budsjettavtalen`
  (`content/sider/kommentar-budsjettavtalen.md`, utkast). Claude rettet bare fire skrivefeil («et et», «kasnkje»,
  «Sv-velgere», «entuastisk»). «[bilde på tvetydighet]» står i klammer fordi Gaute leter etter et bilde, og
  han er ikke fornøyd med overskriften. Forslag fra Claude er gitt i samtalen, ikke lagt inn.
  Tall å avklare: teksten sier «over 2300 milliarder», mens statsbudsjettsiden har 2 287 mrd. for 2027.
- **Huskeliste for kommentaren (Gaute ba 28. november om at dette sjekkes når han spør senere).** Les
  `content/sider/kommentar-budsjettavtalen.md` og si hva som er endret og hva som står igjen.
  Status 28. november kl. 11.30, etter at Gaute skrev om teksten i Pages CMS:
  - Gjort av Gaute: ny overskrift («Er dette svaret på et rekordstort FrP?»), «Rorschach-test» i første setning,
    «nesten 2300 milliarder», og avsnittet «På kort sikt derimot …» er skrevet om.
  - Tall lagt inn av Claude på Gautes bestilling, fra forliksdokumentet (Forlik 2027, lenket fra
    arbeiderpartiet.no/aktuelt/enighet-om-budsjett): sykehus 1 000 mill., kommuner 1 700 + fylker 300,
    toppet bemanning i barnehagene 500, tannhelse 1 925, månedskort 1 310, barnehagepris 242 + SFO 328.
    «Under 4 milliarder» er summen av tannhelse, månedskort, barnehagepris og SFO (3,8 mrd.).
  - **Rettet to ganger, les dette:** «litt over 10 milliarder» ble «drøye 13 milliarder» 28.11 kl. 11.21. Tallet
    13 350 mill. er forlikets samlede størrelse, men Claude forklarte det feil. Riktig oppbygging:
    10 849,5 mill. i utgifter i 2027-budsjettet + 2 500 mill. i nysalderingen av 2026-budsjettet (Enova 1 850,
    skogvern 300, bistand 250, landbruk 100). Avgiftskuttene (diesel 1 850, fiskeflåten 950, personfradrag 841)
    ligger utenfor begge tallene og er dekket krone for krone av skatte- og avgiftsøkninger (3 705 mill., mest
    trygdeavgift 2 470). «En del av dette var avgiftskutt» var derfor feil og ble 28.11 ettermiddag endret til
    «I tillegg kom avgiftskutt». Gaute er fortalt det. Setningen «En del av de drøye 13 milliardene er også
    penger som fagforeninger …» stemmer (sykehus, kommuner og barnehagebemanning ligger i de 10,8).
  - **Avgjort av Gaute 28.11 kl. 12.08:** Vi bruker 10,8 milliarder. Kommentaren sier «10,8 milliarder» begge steder.
    Sida om avtalen sier «10,8 mrd. kroner (13,4 mrd. med engangspengene for 2026)», valgt av Gaute kl. 13.10 fordi
    andre medier bruker 13,4. Ikke bytt tilbake til 13 i kommentaren.
  - Står igjen: «Mimir» uten etternavn. Overskriften spør om FrP, men teksten nevner ikke FrP.
    «Vi jobber i snitt fortsatt like mye som på 70-tallet» stemmer ikke per sysselsatt (SSB: ned 23 prosent
    1970–2006). Sitatet fra Klassekampens leder er ikke kontrollert. Setningen «Det har en god grunn til å si …»
    henger ikke sammen. Datoen i toppfeltet er 29. november.
- **Kommentaroppsett (28. november):** `src/components/KommentarSide.tsx`. Sider med adresse som begynner på
  `kommentar-`, eller med `mal: kommentar` (feltet «Sidemal» i Pages CMS), vises med merkelapp og dato over
  tittelen, linja «Dette er en kommentar. Den gir uttrykk for skribentens egne meninger.», brødtekst i lesebredde
  med større første avsnitt, og nyhetsbrev-klossen fra forsiden til slutt. Sitat i teksten (`>`) blir uthevet
  sitat. Har en tekstkloss knapp til siden om budsjettavtalen, vises de fem første radene av tavla som
  «Bakgrunn» ved siden av teksten (under på mobil), i stedet for knappen. Oppsettet brukes bare når siden er
  ett toppfelt fulgt av tekstklosser uten graf. Ellers vises siden som vanlig. Innholdsfilen er ikke endret.
  `TavleSmakebit.tsx` er felles for forsiden og kommentaren.
- **Lenker:** linja «Kommentar» under hovedsaken (`tilknyttetLenke` på `hovedsak`) og under ingressen på siden om
  avtalen (`topp.kommentarLenke` i `content/budsjettavtalen.yml`). Tittelen hentes fra toppfeltet på
  kommentarsiden (`tilknyttetSide()` i `src/lib/sider.ts`), så den endres bare ett sted. Kommentaren har en
  knapp tilbake til avtalen. Linjene skjules etter lansering så lenge kommentarsiden er utkast.
- Tavla og innlesingen er skilt ut i `src/components/partibudsjett/avtale-felles.tsx` og
  `src/lib/budsjettavtalen.ts`, så forsiden og siden bruker samme kode.
- Hovedsaken skjules etter lansering så lenge `UTKAST.partibudsjett` er `true`.

**Dette gjenstår før forsiden ser ferdig ut:**

1. Gaute må si hvilke sider som er godkjent. Etter lansering skjules alt som er utkast, og da står forsiden igjen
   med toppfelt, «Nytt fra kildene» og «Samarbeid og tips». Nettstedskartet har nå bare forsiden og /kilder.
2. «Til deg, Gaute»-notatet i leksjon 6 må slettes før kurset kan miste utkast-merket.
3. Påmelding til nyhetsbrev på forsiden (klossen `nyhetsbrev` finnes). Krever Beehiiv-nøklene i Vercel.
4. E-post er avklart: «Send en melding» peker på valgogpolitikk@proton.me. Gaute bruker den inntil videre.
   Adressen byttes i Pages CMS: Forsiden → Samarbeid og tips, og på Om-siden.

## Partienes alternative budsjetter (utkast, 27. november)

Gaute vil ha en side der man ser hva hvert parti ville endret i statsbudsjettet, med tre innganger fra samme
tabell: en introliste over områdene partiene er mest uenige om, en side per område med alle partiene på én linje,
og en side per parti med de største plussene og kuttene. Alt kan trykkes på, fra parti til område og tilbake.

- **Adresse:** `/statsbudsjett/partiene`, `/statsbudsjett/partiene/<parti>` og `/statsbudsjett/partiene/omrade/<område>`.
  Utkast, skjult for søkemotorer med bryteren `partibudsjett` i `src/lib/utkast.ts`.
- **Tall:** `scripts/partibudsjett.py` leser tabellen «Oversikt over partienes forslag til rammevedtak»
  (kap. 3.2) i finansinnstillingen og skriver `public/data/partibudsjett/<år>.json`. Skriptet stopper hvis
  summene ikke stemmer med kilden. Stortinget.no kan lastes ned fra arbeidsmiljøet.
- **Prøvedata:** Siden viser nå budsjettet for 2026, fra Innst. 2 S (2025–2026). Når Innst. 2 S (2026–2027)
  kommer: kjør skriptet med årets PDF og sidetall, sett `AAR = 2027` og `PROVEDATA = false` i
  `src/lib/partibudsjett.ts`.
- **Kode:** `src/lib/partibudsjett*.ts`, `src/components/partibudsjett/` og `src/app/(site)/statsbudsjett/partiene/`.
- **Fortegn:** For skatt og utbytte er fortegnet snudd, så høyre side alltid betyr «mer» (høyere skatter, mer utbytte).

Uavklart:

- Første versjon er på de 22 rammeområdene. Enkeltsaker per budsjettpost kan fylles på fra fagkomiteenes
  innstillinger.
- Noen tall trenger forklaring før publisering: «Tilfeldige utgifter og inntekter» er en reserve, og flere partier
  har store kutt der. På forsvar står FrP, Høyre og Venstre med 2–3 milliarder mindre enn regjeringen i 2026-tallene.
  Det kan være en teknisk flytting og må sjekkes mot innstillingen før noen leser det som et kutt.
- Arbeiderpartiet og Senterpartiet har ingen egen kolonne i 2026-tabellen.
- Tekstene på sidene er Claudes utkast.

## Typetilfeller: skatt med hvert partis opplegg (prøve, 27. november)

Gaute vil vise hvem som tjener og taper på partienes skatteopplegg. Bare SV og Rødt hadde full fordelingstabell
i 2026-budsjettene, og FrP en delvis. Derfor regner vi selv, på konkrete typetilfeller i stedet for gjennomsnitt.

- **Kode og regler:** `scripts/typetilfeller/`. `regler2026.json` har regjeringens forslag og hvert partis endringer,
  med kilde og sidetall. `regn.py` regner tre typetilfeller. `kontroll.py` sammenligner med partienes egne tabeller.
- **Kontroll:** Fra 400 000 kroner og opp treffer vi FrPs tabell innenfor avrundingen. Fire av Venstres fem
  eksempler på formuesskatt treffes på krona. Under 400 000 er partienes gjennomsnitt lavere enn en ren lønnsmottaker,
  fordi gruppene også har pensjonister og andre som betaler lite skatt fra før.
- **Mangler:** Rødts satser. De står ikke i finansinnstillingen, og roedt.no slipper ikke arbeidsmiljøet inn.
  Gaute må legge ved Rødts alternative budsjett.
- **Forutsetninger som må godkjennes:** FrPs formuesskatt er lest som én sats på 0,8 prosent. Sps sammenslåtte trinn
  er lest som 17,7 prosent fra 960 000. Venstres eksempler bruker bunnfradrag 2,25 mill., som ikke står i tiltakslista.
  Lønnsmottakeren er ikke fagorganisert (FrP og Høyre kutter fagforeningsfradraget).
- **Utkastside:** `/statsbudsjett/partiene/lonnsmottaker` viser lønnsmottakeren (600 000 kr) med brytere for
  «Er fagorganisert» og «Kjører bensinbil». Tallene lages av `scripts/typetilfeller/bygg.py`, som leser
  `regler2026.json` og `avgifter2026.json` og skriver `public/data/typetilfeller/2026.json`.
- **Med:** skatt på lønn, matmoms, bensin (veibruksavgift og CO2-avgift) og fagforeningsfradrag. Forbruket er
  SSBs snitt for aleneboende (tabell 14152, 2022-kroner), og bilen går 12 000 km på 840 liter.
- **Sikre tall:** skatten, matmomsen for FrP, Sp og Venstre, FrPs bensinpris (partiets eget tall) og fagforeningsfradraget.
- **Anslag som må erstattes med partienes satser før publisering:** bensin for SV, Sp, Venstre og MDG (regnet fra
  partienes eksempler og proveny), og MDGs matmoms (SSBs varegrupper passer ikke helt).
- **Ikke med:** strøm, flyreiser (MDGs flyseteavgift og klimabelønningen den betaler for), utbytteskatt og ordninger
  for unge og barnefamilier. Gaute har foreslått flere brytere. Flyreiser er den som skiller mest, men krever satser.
- **Velferdsgoder (lagt til 27. november):** barnehage, SFO i 4. klasse, barnetrygd, foreldrefradrag og tannlege, fra
  `velferd2026.json`. Valg på sida: alder (21–28, 29–30, 31 eller eldre), barn i barnehage (0–2) og ett barn i
  4. klasse på SFO. Tallene på sida er nå gevinst: pluss betyr bedre råd enn med regjeringens forslag.
- **Forutsetninger Gaute ba om at skal stå tydelig, og som står på sida:** makspris 1 200 kr i 11 måneder, 30 prosent
  søskenmoderasjon for barn nummer to, SFO-halvdagsplass i 4. klasse til 20 600 kr (SVs tall), barnetrygd 1 968 kr
  i måneden, tannlege 1 500 kr i året til full pris, og en husholdning med to voksne som tjener over 800 000 kr.
- **Må avklares:** Skatt, mat og bil gjelder én voksen, mens barnehage, SFO og barnetrygd gjelder hele husholdningen.
  En egen familie med to inntekter ville vært ryddigere. Venstres barnetrygd er ikke tallfestet. MDGs barnetrygd er
  partiets eget tall for inntekter på 600 000–700 000 kr. Høyres barnetrygd er anslått fra provenyet.
- Siden sier tydelig hva som ikke er med, og at det meste partiene bruker penger på ikke kan regnes per husholdning.
- Lagt på demoen 27. november etter at Gaute ba om det: `/statsbudsjett/partiene/lonnsmottaker`.
- Pensjonisten og eieren er regnet (`regn.py`), men har ingen side ennå. Tallene gjelder budsjettene for 2026.

### Dette mangler på lønnsmottaker-sida (vurdert 27. november)

Forslag fra Claude. Gaute har ikke tatt stilling til dem.

1. **Årets tall.** Sida bruker budsjettene for 2026. Stortingets liste over alternative budsjetter for 2027
   (oppdatert 26. november 2026) lenker til SV, Sp, Rødt, MDG, Høyre, KrF og Venstre. FrP sto ikke der ennå.
   Finansinnstillingen for 2027 fant vi ikke på Stortingets sider 27. november. Reglene må leses inn på nytt
   (`regler2027.json`, `avgifter2027.json`, `velferd2027.json`), og `AAR` og `PROVEDATA` endres.
2. **Rødt.** roedt.no slipper ikke arbeidsmiljøet inn. Gaute må legge ved Rødts dokument.
3. **Anslagene.** Bensin for SV, Sp, Venstre og MDG, MDGs matmoms og Høyres barnetrygd er anslag. Partienes
   forslag til avgiftsvedtak i Innst. 3 S har satsene og bør brukes i stedet.
4. **Flere inntekter.** Sida viser bare 600 000 kroner. Regnemotoren tar alle lønninger, så et valg mellom
   for eksempel 400 000, 600 000, 900 000 og 1,5 mill. viser fordelingen, som er hovedpoenget.
5. **Eieren og pensjonisten.** De er regnet, men har ingen side. Eieren med 100 mill. i aksjer gir de største utslagene.
6. **Hva det koster.** Sida viser bare gevinsten i lommeboka. Hver partirad bør lenke til partiets største kutt
   og vise oljepengebruken, ellers ser det dyreste opplegget alltid best ut.
7. **Det som ble vedtatt.** Budsjettforliket mangler som egen linje.
8. **En ryddig familie.** Skatt, mat og bil gjelder én voksen, barnegodene hele husholdningen.
9. **Ikke med:** strøm (makspris hos FrP og KrF, elavgift hos Venstre), flyreiser, Venstres barnetrygd,
   Sps barnetrygd for tredje barn, KrFs lettelser for unge.
10. **Kontroll utenfra.** Sende hvert parti tallene sine før publisering og be om rettelser.
11. **Deling.** Ingen delingsknapp, ikke eget delingsbilde, og sida ligger ikke i menyen.
12. **Tekstene** er Claudes utkast og må godkjennes av Gaute.

### Lønnsmottaker-sida bruker budsjettene for 2027 (27. november)

Gaute ba om årets tall og la ved Rødts dokument. Grenen `skatten-din-utkast` har 2027-versjonen. Demoen viser
fortsatt 2026-versjonen til Gaute sier «legg det på demoen».

- **Filer:** `scripts/typetilfeller/regler2027.json`, `avgifter2027.json` og `velferd2027.json`, med kilde og sidetall
  for hvert parti. `python3 bygg.py` lager `public/data/typetilfeller/2027.json` (`python3 bygg.py 2026` lager fjorårets).
  `kontroll2027.py` sammenligner med partienes egne tall. Sida leser året fra `TYPETILFELLE_AAR` i
  `src/lib/partibudsjett.ts`. «Parti for parti»-sidene bruker fortsatt 2026 (`AAR`), fordi finansinnstillingen
  for 2027 ikke var ute.
- **Dokumentene:** SV, Sp, MDG, Høyre, KrF og Venstre er lastet ned fra lenkene på Stortingets side. Rødt er lagt ved
  av Gaute. **FrP mangler:** frp.no stenger arbeidsmiljøet ute, så FrPs tall er fra NTBs omtale (Dagsavisen
  25. november). Gaute må legge ved FrPs dokument. Da må også fagforeningsfradrag, foreldrefradrag, trygdeavgift og
  barnetrygd sjekkes.
- **Grunnlaget (regjeringens forslag for 2027):** personfradrag 120 180, trygdeavgift 7,4 prosent, minstefradrag
  maks 99 550, trinnskatt fra 235 150 / 331 050 / 754 050 / 1 019 300 / 1 525 900, fagforeningsfradrag 8 950,
  makspris barnehage 1 200, barnetrygd 2 012 i måneden, veibruksavgift bensin 3,37 og CO2-avgift 4,40 kr per liter.
  Satsene er lest fra Smarte Penger og Regnskap Norge, ikke fra proposisjonen selv.
- **Kontroll:** MDGs tabell over inntektsskatt treffes på krona for alle 18 inntektsnivåer. Rødts eksempel for
  600 000 kroner sier 5 800, vi får 5 660 med satsene i Rødts tabell 1. KrFs egne tall for foreldrefradraget
  (16 500 og 36 300 kroner) treffes.
- **Tolkninger Gaute bør se på:**
  1. Høyre og KrF går imot «regjeringens generelle lettelse» uten å oppgi satser. Lest som trygdeavgift 7,6 prosent
     og lønnsjustert personfradrag (119 100), som trekker fra om lag 1 440 kroner.
  2. Sp kutter trygdeavgiften «mindre» uten å oppgi sats. Anslått til 7,45 prosent ut fra provenyet. Sps «økt skatt
     på høye inntekter» er antatt å ligge over 600 000 kroner.
  3. SVs tabell og eksempler er snitt og inkluderer formuesskatt. Vi bruker satsene: 5 000 kroner.
  4. MDGs klimabelønning er lagt inn med sone 3 av 6 (2 506 kr per voksen, 2 255 per barn).
  5. Bensin: FrP og Rødt er partienes egne tall. SV, Sp, MDG, KrF og Venstre er anslag. Midlertidige kutt (Sp til
     1. juli, KrF til 1. april) er regnet for den tida de varer.
  6. KrFs sukker- og brusavgift er anslått til 650 kroner per person ut fra provenyet.
- **Ikke med, men skiller i år:** Norgespris (regjeringen 45 øre, Høyre, Sp og KrF 41, Rødt og FrP 40, MDG
  strømbonus), MDGs avgifter på klær og plast, månedskort, skolemat.
- **Finansinnstillingen:** trengs ikke for å vise sida, men partienes forslag til skatte- og avgiftsvedtak der har
  de nøyaktige satsene. Den vil avgjøre punkt 1, 2 og 5 over, og er eneste kilde til «parti for parti»-sidene.
- **Rettet samtidig:** valggruppene på sida hadde id med mellomrom, så skjermlesere fikk ikke navnet på gruppa.

### Budsjettomaten (prøve, 27. november)

Gaute syntes oversiktssida («parti for parti») ikke fungerte så godt som håpet, og landet på en budsjettomat:
ett spørsmål per avveining, kort forklaring etter hvert svar med vekt på partiene som skiller seg ut, løpende
saldo, og partikort til slutt. Han liker også avstandskartet mellom budsjettene, som egen grafikk.

- **Lagt på demoen 27. november** etter at Gaute ba om det, sammen med 2027-versjonen av lønnsmottaker-sida.
  Grenen heter `budsjettomat-utkast` (bygger på `skatten-din-utkast`).
- **Side:** `/statsbudsjett/partiene/budsjettomat`. Komponent: `src/components/partibudsjett/Budsjettomat.tsx`.
- **Saklista:** `scripts/budsjettomat/saker2027.json`. Seksten spørsmål har status «ferdig»: tannlege, moms på mat,
  barnehagepris, bistand, formuesskatt, skatt på lønn, utbytteskatt, oppdrett, bensin og diesel, strøm, barnetrygd,
  minsteytelser, kommunene, ansatte i barnehagene, skolemat og kvoteflyktninger. Ti har status «delvis», med
  grunnen i feltet `kjent`: de fleste fordi bare ett eller to partier foreslår noe, eller fordi beløpene ikke er lest.
  Oljepengebruk skiller ikke: alle partiene gjør opp med om lag samme oljepengebruk som regjeringen.
  `python3 bygg.py` lager `public/data/budsjettomat/2027.json` av de ferdige.
- **Slik plasseres partiene:** `verdi` fra −1 til 1, der 0 er regjeringens forslag. Likhet er
  1 − |ditt svar − partiets verdi| / 2, i snitt over spørsmål der partiets forslag er kjent.
- **Svakheter:** FrP er fra NTB og mangler på 10 av 16 spørsmål. Gaute la ved en fil som skulle være FrPs, men den
  var Rødts dokument en gang til. Plasseringene bygger på søk i dokumentene, ikke full gjennomlesing, og
  Sps 3 mrd. til kommunene mangler sidetall. «Ingen endring funnet» betyr at søk i
  dokumentet ikke ga treff, ikke at alt er lest. Bistandskuttet til 0,7 prosent (15 mrd. kroner) er vårt anslag.
  Betalingsvalget til slutt teller ikke med i sammenligningen ennå. Alle tekster er Claudes utkast.
- **Neste:** FrPs dokument, kontroll av hver plassering mot dokumentene, eventuelt en kjerne på ti spørsmål, og la
  betalingsvalget telle.

### FrPs dokument er lest inn (27. november)

Gaute la ved FrPs alternative statsbudsjett for 2027. NTB-tallene er byttet ut med tall fra dokumentet, både på
lønnsmottaker-sida og i budsjettomaten.

- **Bekreftet:** personfradrag 130 000, trinn 1 fjernes, trinn 2 ned 0,5 prosentenheter, ingen endring i
  trygdeavgiften (s. 10 og 62). Matmoms halveres fra 1. april (11,9 mrd.). Bensin 6,76 kr billigere per liter (s. 9).
- **Nytt:** FrP fjerner fagforeningsfradraget (s. 62) og rabatten hos tannlegen for 21–28-åringer (s. 69), kutter
  bistanden med om lag 15,6 mrd. (s. 50), senker grunnrenteskatten på havbruk til 15 prosent, øker minstepensjonen
  med 8 000 kroner fra 1. mai (s. 12) og styrker kommunesektoren med 6 mrd. (s. 45–46).
- **Ikke funnet:** barnetrygd, foreldrefradrag, barnehagepris, skolemat, utbytteskatt (står som «som regjeringen»)
  og kvoteflyktninger (står som ukjent, innvandringskapitlet er ikke lest).
- **Lagt på demoen samme dag**, sammen med tre endringer Gaute ba om i budsjettomaten: flere svaralternativer
  (åtte nye, alle knyttet til et partis forslag), regjeringens forslag merket med rosa prikk, og en fast knapperad
  nederst så «Neste spørsmål» alltid er ett trykk unna. Prislappene har pluss for «koster» og minus for «sparer/gir».
  Gaute foreslo grønt for mer forbruk og rødt for mindre. Claude valgte tegn i stedet, fordi grønt og rødt leses som
  bra og dårlig, og fordi fargene er vanskelige for fargeblinde. Gaute har ikke tatt stilling til det ennå.
- **Hvem står bak valgene (på demoen):** etter at man har svart, står partinavnene som merkelapper på hvert svarvalg,
  og knapperaden nederst sier «Samme valg som …». Partier som ligger mellom to valg, står i en egen linje. Partier
  som bare delvis passer med valget, har stjerne og én linje med forbeholdet (feltet `forbehold` i saklista, elleve
  i alt). Forklaringslista er foldet sammen bak «Les hva partiene foreslår». Gaute godkjente løsningen.

### «Hvem fikk viljen sin?» (utkast, 27. november)

Gaute la ved budsjettavtalen mellom Ap, Sp, SV og Rødt (forliksdokument 25. november og avtale med verbalforslag)
og ba om en sammenligning med partienes alternative budsjetter, del for del, med oppsummering øverst.

- **Grenen `budsjettavtale-utkast`** (bygger på `budsjettomat-utkast`). Ikke på demoen. Gaute må si fra først.
- **Side:** `/statsbudsjett/partiene/avtalen`. All tekst ligger i `content/budsjettavtalen.yml` og redigeres i
  Pages CMS under «Budsjettavtalen» (se neste punkt).
- **Innhold:** 18 saker. For hver: hva avtalen sier, hva regjeringen foreslo, og hva Sp, SV og Rødt ba om, med
  merkene «Fikk det», «Fikk noe» og «Fikk ikke». Hver sak har også regjeringens utfall (`regjeringen_utfall`):
  «fikk viljen sin» (8 saker), «ga litt» (8) og «ga etter» (2: tannlege og månedskort).
- **Gaute ba om (27. november):** stillingstabellen er fjernet, fordi tallene er for ulike til å telles sammen.
  Mer vekt på hva regjeringen fikk gjennomslag for: de vinner når andre ville ha endring og det ikke ble noe.
  Standardvisningen er ett tema om gangen med «Forrige» og «Neste» (`src/components/partibudsjett/Avtale.tsx`).
  «Alle temaer» hopper til et tema, og «Vis som sammenhengende tekst» viser alt under hverandre.
- **Funn:** en lønn på 600 000 kroner får 385 kroner høyere skatt med avtalen enn med regjeringens forslag
  (trygdeavgift 7,5 i stedet for 7,4 prosent, personfradrag +975 kroner). Norgespris er ikke nevnt. Formuesskatt,
  utbytteskatt, matmoms, barnetrygd, minsteytelser, bistand og skolemat er ikke med.
- **Må sjekkes av Gaute:** merkene er Claudes vurdering. Oppsummeringen øverst er Claudes utkast. Forliksdokumentet
  oppgir at oljepengebruken øker med 7,4 mrd. kroner, mens Ap skal ha omtalt nivået som uendret. Sp har bare fire
  saker med, fordi Sps budsjett er lest dårligst. Avtalens verbalforslag er ikke gjennomgått.
- **Ny topp og tavle (28. november, Gaute sa ja):** toppen er rosa, og linja over tittelen sier «Partienes
  alternative budsjetter» (ikke «for 2026»). Rett under står **tavla** (`Tavle` i `Avtale.tsx`): alle sakene som
  rader, med ett merke per parti (fylt = fikk det, halv = fikk noe, tom = fikk ikke, strek = ingen krav med).
  Rader der Ap fikk viljen sin er rosa. Et trykk åpner kortet. På PC står tavla til venstre og kortet til høyre.
  Tavla erstatter «Alle temaer»-knappen. «Det viktigste» ligger nå under kortene.
- **Bilde øverst:** `topp.bilde`, `bildetekst` og `fotokreditt` i `content/budsjettavtalen.yml` (valgfritt, i
  Pages CMS). Gaute har ikke foto. Stortingets egne bilder kan brukes redaksjonelt mot kreditering, se
  stortinget.no «Vilkår for bruk av Stortingets fotografier». Claude legger ikke inn bilder av politikere selv.
- Siden har eget delingsbilde (`opengraph-image.tsx`).
- **Kandidat til toppsak på forsiden**, men ferskvare: avtalen manglet flertall 27. november fordi MDG sto
  utenfor. Dommene må ses over av Gaute først. Aps egen omtale sier oljepengebruken er 2,7 prosent, som i
  regjeringens forslag, mens forliksdokumentet sier 7,4 mrd. mer. Posten er med i avtalen, men ikke på siden.
- **Ikke gjort:** egen rad for avtalen på lønnsmottaker-sida og merkelapp i budsjettomaten.
- **Hvem vant, i klartekst:** oversikten og kortene sier nå «Ap fikk viljen sin» eller hvilke partier som fikk noe
  eller fullt gjennomslag («SV og Rødt fikk noe gjennomslag»). Teksten lages av `vinner()` i `Avtale.tsx` ut fra
  merkene på partienes krav. Gaute ba om det 27. november.
- **Inn i Pages CMS (27. november):** Gaute ba om å kunne redigere teksten selv. Ingress, «Det viktigste», sakene,
  «Slik har vi gjort det» og kildene ligger i `content/budsjettavtalen.yml`, med skjema i `.pages.yml` etter Trappa.
  Tallene i teksten (385 kroner, 10,8 mrd.) er nå vanlig tekst og regnes ikke ut. Utfallet på et krav er
  «fikk det», «fikk noe» eller «fikk ikke». Feltet `regjeringen_utfall` er fjernet: «Ap fikk viljen sin» vises når
  ingen partier fikk noe i saken. `.pages.yml` ble lest med en YAML-leser etter endringen, og alle ni
  innholdstypene lastet. Be Gaute laste Pages CMS på nytt før han redigerer.


### Kontroll mot kildene 28. november 2026

Hele `content/budsjettavtalen.yml` er kontrollert mot de to dokumentene på
arbeiderpartiet.no/aktuelt/enighet-om-budsjett: «Forlik 2027» (tabellen) og «Avtale og verbaler» (70 punkter,
om lag 48 verbalforslag og 22 merknader).

- **Stemte:** alle beløpene i de 18 sakene (tannhelse 1 925, månedskort 1 310, barnehagepris 242, bemanning 500,
  SFO 328,3, kommuner 1 700 + fylker 300, sykehus 1 000, Husbanken +5 mrd., diesel 1 850, engangsstønad 106,
  blå resept 233), skattesatsene og 7,4 mrd. i oljepenger (10 849,5 − 3 438,7).
- **Rettet:** Bistand sa «ingen økning», men forliket gir 250 mill. i nysalderingen. SV og Rødt er satt til
  «fikk noe» der (vurdering, Gaute må si om han er enig). Ingressen og «Det viktigste» forklarer nå 10,8 + 2,5 mrd.,
  at skatt og avgift går i null, og inndekningen.
- **Uavklart i kildene:** utleieboliger står med 200 mill. i tabellen (kap. 581 post 76) og 100 mill. i avtaleteksten
  (punkt 30). Sida oppgir begge. Sjekk mot Innst. 2 S når den kommer.
- **Lagt til i kortene:** 499 kroner og våren 2027 (månedskort), mål om hele befolkningen i 2033 og gratis
  tannregulering fra 2028 (tannlege), 1 100 boliger og forbud mot korttidsutleie (bolig), frosne egenandeler
  190 mill., sykehusmilliarden delvis midlertidig støtte.
- **Ny del `ogsaa` («Dette står også i avtalen»):** klima og natur, fiskeflåten, jernbane, Posten, toll på klær,
  landbruket og utredninger. Disse er ikke sammenlignet med partienes budsjetter og har ingen merker.
- **Ikke kontrollert på nytt:** det hvert parti krevde (kolonnene «krav»). De er lest fra partienes alternative
  budsjetter i en tidligere chat. Sp har fortsatt få saker; diesel, fiskeflåten, Posten og landbruk kan være
  Sp-krav, men det er ikke sjekket.
- Dokumentet «Avtale og verbaler» skriver selv «24. november 2027» om datoen for forliket (trykkfeil i kilden).
### Hovedsaken på forsida redigeres i Forsiden (28. november 2026)

Gaute fant ikke hvor teksten i toppsaken kunne endres, fordi feltene sto tomme og teksten ble hentet fra
sida om avtalen. Tittel og tekst er derfor skrevet inn i `content/forside.md` (hovedsak-klossen). De følger
ikke lenger sida om avtalen automatisk: endres ingressen der, må forsida endres for seg. Knappen står tom og
teller sakene selv. Adressen i Pages CMS er `/gautery/valgogpolitikk-nettside/master/file/forside`
(ikke `/content/forside`). Claude så selv på Pages CMS i Chrome på Gautes PC for å finne dette ut. Ikke gjett
på hvordan Pages CMS ser ut, åpne det.

### Kildebåndet kan redigeres i Pages CMS (28. november 2026)

Klossen `kildeband` har fått feltene overskrift, faneUtvalgt, faneLopende, oppdatert og lenketekst. Tomme felt
gir standardteksten. Sakene i båndet kommer fra kildeovervåkingen (hentes hver time), ikke fra Pages CMS.
Gaute vil kunne redigere all tekst på nettsida i Pages CMS. Fast tekst som fortsatt ligger i koden: knapper og
merkelapper i `src/components/` (f.eks. «Se alle karuseller», «Utkast», tegnforklaringen i tavla,
«Dette er en kommentar …», påmeldingsskjemaet, Forrige/Neste). Flytt dem til Pages CMS side for side når han ber om det.

### Tavla utvidet til 27 saker (28. november 2026, ettermiddag)

Gaute spurte hvorfor Posten og andre punkter sto under «Dette står også i avtalen» og ikke i tavla. Grunnen var
at kravene deres ikke var sjekket mot partienes budsjetter. Nå er de sjekket, og ni saker er lagt til i tavla:
Posten og lørdagsavisen, Jernbane, Hurtigbåt, Engangsstønad ved fødsel, Sykepenger for uføre i jobb,
Egenandeler på helse, Folkehøgskole, Toll på klær, Skogvern og natur.

- **Kilder for kravene:** Rødts alternative budsjett (PDF lastet opp av Gaute, lest i sin helhet med søk),
  SVs alternative budsjett (sv.no, lest via WebFetch i to deler), Sp bare fra partiets nyhetssak om budsjettet
  (PDF-en har for lang adresse til å hentes). Sp-kravene om lørdagsavis, hurtigbåt og folkehøgskole bygger derfor
  på nyhetssaken. Be Gaute laste opp Sps PDF for å fylle ut Sp-kolonnen (fiskeflåten, landbruk, diesel).
- **Sykepenger for uføre i jobb:** Gaute vil ha den som sak der Ap fikk viljen sin. SV (19 mill.) og Rødt
  (38 mill.) ville stanse kuttet. Forliket har bare 4 mill. til VTA-ansatte, et unntak regjeringen selv varslet
  rundt 6. november. Derfor «fikk ikke» på begge. Tallet 34 mill. og beskrivelsen av kuttet (16 dager,
  foreldrepenger, pleiepenger) er Gautes egne, fra ingressen han skrev 13.42. Rødt hadde også egen post for VTA (5 mill.).
- **Rettet:** Rødts minstesatskrav er 4,4 mrd. (ikke 3,9). Engangsstønaden «øker» ikke, regjeringens kutt er fjernet.
  Kuttet for unge på AAP (SV 680 mill., Rødt 487 mill.) er lagt inn i kravene under minstepensjon. Hva kuttet består
  i, er ikke sjekket.
- Gaute har selv skrevet ny ingress og ny metodetekst på sida om avtalen (13.42 og 13.45). Ikke overskriv dem.
  Skrivefeilen «billiege» ble rettet til «billigere».
- Fila skrives nå ut med PyYAML etter endringer (annen stil enn Pages CMS, men samme innhold).

### Sp-kolonnen fylt ut, 31 saker, kilder som lenker (28. november 2026, kl. 14.20)

Gaute lastet opp Sps alternative budsjett (PDF). Sp-kravene er nå lest fra tabellene der:
- Fikk det: fiskeflåten (Sp 595 mill., avtalen 950), Posten (325 mot 275), folkehøgskole (98,1), toll på klær (675),
  sykepenger for VTA-ansatte (3,8 + 0,2, linjene i forliket er Sps egne, ordrett).
- Fikk noe: Husbanken (10 mrd. mot 5), Ofotbanen (52 mill., men ikke Hamar stasjon), hurtigbåt (250 mot 125),
  investeringer i landbruket (200 mot 100).
- Fikk ikke, fordi Sp ville motsatt vei: månedskort (Sp kutter 200 mill. i tilskuddet), skogvern (kutt 232 mill.),
  Enova (kutt 3 mrd. i Klima- og energifondet).
- Sykepengesaken er delt i to rader: «for uføre i jobb» (SV og Rødt fikk ikke, Ap fikk viljen sin, slik Gaute ba om)
  og «for ansatte i VTA» (Sp og Rødt fikk det). Rødt hadde to egne linjer, derfor to rader.
- `kilder` i `content/budsjettavtalen.yml` er nå en liste med `tekst` og `lenke` (ren tekst virker fortsatt).
  Lenkene går til Aps side, de to PDF-ene og de tre partienes budsjetter. Partienes budsjetter ligger ikke samlet på
  stortinget.no. Finansinnstillingen (Innst. 2 S (2026–2027)) inneholder alle partienes forslag når den kommer,
  i fjor 30. november. Legg den til som kilde da.

### Skatt på lønn vurdert på nytt (28. november 2026, kl. 14.45)

Gaute mente innretningen ble endret mer enn raden viste. Etter Sps, SVs og Rødts skattetabeller:
- Avtalen flytter skattelette fra flat trygdeavgift til personfradrag og toppskatt. Det er Sps modell i liten skala:
  Sp ville ha mindre kutt i trygdeavgiften (1 232,5 mill., avtalen 2 470), personfradrag +4 900 (avtalen +975) og
  4 652 mill. mer i skatt på høye inntekter (avtalen 300 mill. på trinn 4 og 5).
- Rødt ville ha personfradrag +3 000 og mer progressiv trinnskatt (8,6 mrd.). SV ville fjerne trinn 1, flytte trinn 2
  og øke trinn 4 til 18,2 % fra 800 000 og trinn 5 til 19 %. Ingen av dem rørte trygdeavgiften.
- Alle tre står nå med «fikk noe». SV er den svakeste: bare 0,1 prosentenhet på trinn 4 og 5 går deres vei.
  Nettoen er 1 929 mill. mer i skatt på lønn enn regjeringen foreslo (2 470 + 300 − 841), omtrent det dieselkuttet koster.
  Gaute kan snu SV tilbake til «fikk ikke» om han vil.

Rekkefølgen i tavla (28.11 kl. 14.50, etter ønske fra Gaute): Skatt på lønn er flyttet ned og står sammen med de
andre skatte- og avgiftssakene etter Bolig. Tavla begynner nå med Strøm, Tannlege, Månedskort, Barnehagepris,
Ansatte i barnehagene og SFO. Det er også de seks radene forsida viser.

### Kvalitetssjekk mot originaldokumentene (28. november 2026, kl. 15.10)

Alle fem kildene ligger nå som tekst i økta (hentet med curl og pdftotext, ikke via WebFetch): forlikstabellen,
avtaleteksten, SVs, Sps og Rødts alternative budsjetter. Hvert beløp i «avtalen»-feltene er kontrollert mot
forlikstabellen linje for linje, og kravene mot partienes tabeller.
- **Rettet:** Hurtigbåt gjelder andre halvår 2027 (Sp fikk det, 250 mill. i året mot 125 for et halvt år).
  Tannhelserabatten gjelder fra 1. juli, og folketrygden sparer 265 mill. i refusjoner. Sps kommunekrav er
  om lag 4 mrd. (ikke 3). Regjeringens linje på månedskort var at rabatten fra 2026 løper ut.
- **Lagt til:** Våpengebyr (Sp og SV fikk det, 165,7 mill.), Rettshjelp og rettferdsvederlag (40 + 20 mill.),
  Sp på sykehus (2,1 mrd., fikk noe) og barnehagebemanning (ville flytte 400 mill. til frie midler, fikk ikke).
  Tavla har 33 saker.
- **«Dette står også i avtalen»:** kutt som betaler for avtalen, marin verneplan og stans i oljeleting ved
  iskantsonen og Bjørnøya (punkt 36), CO2-avgift på sokkelen, avgifter på kjøretøy, nasjonalt reisekort,
  utredninger, samarbeidet videre.
- «Blandede og biogene utslipp» (Enova, 1,1 mrd.) er forklart som utslipp fra industri og avfallsforbrenning,
  blant annet karbonfangst. Kilde for tolkningen: tillegg til Enovas styringsavtale 26.10.2026 (regjeringen.no).
- **Ikke kontrollert mot primærkilde:** regjeringens egne forslag (kolonnen «regjeringen»), utover det som står i
  avtaleteksten og partienes omtale. Tallet 34 mill. og beskrivelsen av sykepengekuttet er Gautes.
- **Kommentaren** sier fortsatt «Dette inkluderer blant annet avgiftskutt på diesel» om de 10,8 milliardene.
  Det er feil (dieselkuttet ligger utenfor). Gaute er minnet på det to ganger.

SFO og barnehage (28.11 kl. 15.20): Rødts krav på 1 317 mill. var to poster: 800 mill. til bemanning i barnehager og
517 mill. til 700 årsverk i SFO. De er nå delt på hver sin rad. Rødt står med «fikk ikke» på SFO (avtalen har ingen
penger til SFO-bemanning, og Rødt krevde ikke gratis SFO). SV hadde også 500 mill. til SFO-bemanning, lagt inn i SVs krav.

### Kildetabell og full gjennomgang av tavla (28. november 2026, kl. 16.00)

Gaute spurte om tavla er til å stole på etter flere enkle feil. Svaret var: «Avtalen»-kolonnen ja, «krav»-kolonnen
nei, fordi de første 18 sakene ble skrevet fra sammendrag (WebFetch) i en tidligere chat. Derfor er alt gått gjennom
på nytt mot ordrett tekst.

- **`docs/kildetabell-budsjettavtalen.md`** viser kildelinja (kap/post, ordrett tekst, beløp) for hver celle.
  Den lages av `python3 scripts/kildetabell/lag.py <mappe med tekstfiler>` fra `content/budsjettavtalen.yml` og
  `scripts/kildetabell/kilder.py`. Skriptet feiler hvis en celle på sida mangler kildelinje, hvis en kildelinje
  mangler celle, eller hvis et sitat i «…» ikke finnes ordrett i dokumentet. Siste kjøring: 195 av 195 sitater funnet.
- **Tekstfilene** lages slik: last ned de fem PDF-ene (lenkene står i kildetabellen; `curl` virker mot cloudinary og
  sv.no), kjør `pdftotext -layout` på forlik og avtale (`forlik.txt`, `avtale.txt`) og `pdftotext -raw` på partiene
  (`sp_r.txt`, `sv_r.txt`, `rodt_r.txt`). Sps og Rødts PDF-er ble lastet opp av Gaute. Tekstfilene ligger ikke i
  prosjektet.
- **ENDRER DU EN CELLE I TAVLA, ENDRE KILDELINJA I `kilder.py` OG KJØR SKRIPTET.** Ikke bruk WebFetch-sammendrag som
  kilde for tall.
- **Regel for utfall:** fikk det = minst om lag fire femdeler av beløpet til samme formål. Fikk noe = samme vei,
  mindre. Fikk ikke = ingenting eller motsatt vei.
- **Feil funnet i gjennomgangen:** Rødts minstesatser er 3,9 mrd. (Claude hadde feilaktig «rettet» til 4,4, som
  inkluderer unge på AAP). Sp krevde høyere engangsstønad (127 mill.) og sto uten krav. Rødt ville kutte
  CO2-kompensasjonen til torsketrålere og sto uten krav på fiskeflåten. Sp ville kutte 4,1 mrd. i Enova, ikke 3.
  Rødts Enova-krav er en omfordeling (netto 0), ikke 1,6 mrd. mer. SV krevde 4,5 mrd. til kommuner og fylker.
  Rødt fikk hele sykehuslinja si (1 000) og nesten hele skogvernkravet, og står nå med «fikk det» der.
- **Seks saker lagt til** fordi tavla var bygd fra avtalen og utover og manglet store krav som ikke ga noe:
  Studiestøtte, Bostøtte, Erstatning til oljepionerene og Kielland-ofrene, Leksehjelp (alle «Ap fikk viljen sin»),
  pluss Bredbånd og nærbutikker og Politi. Tavla har 39 saker.
- **Fortsatt ikke kontrollert:** kolonnen «Regjeringen foreslo» mot Prop. 1 S / Prop. 1 LS. Finansinnstillingen
  (Innst. 2 S) er ventet 30. november og bør brukes til en siste kontroll. Gaute er tilbudt en uavhengig kontrollør.

### Regjeringskolonnen kontrollert (28. november 2026, kl. 16.45)

«Regjeringen foreslo» i alle 39 sakene er skrevet om etter hva som lar seg dokumentere. Teksten og grunnlaget står i
`REG` nederst i `scripts/kildetabell/kilder.py`, og skriptet feiler hvis sida og `REG` ikke er like.
- 10 saker bygger på regjeringen.no (Norgespris 45 øre, makspris 1 200, kommunene 3,2 mrd., sykehus 3,1 mrd.,
  personfradrag 120 180, kapitalbeskatning uendret, CO2-avgift 1 900 kr, bistand 57,6 mrd., VTA-unntaket,
  kvoten på 100 i 2026). 12 bygger på avtaleteksten eller partienes budsjetter. 14 følger av forlikstabellen
  («… var ikke med»). 3 er ikke kontrollert (moms på mat, minstesatser, Gautes beskrivelse av sykepengekuttet).
- **regjeringen.no kan ikke lastes ned herfra** (curl gir 403, WebFetch gir client_error). Sitatene er utdrag fra
  nettsøk. De er ikke kontrollert ordrett mot hele dokumentet. Gaute kan åpne sidene i nettleseren, eller Claude kan
  bruke Chrome på PC-en hans.
- Rettet: kommunene og sykehusene sto med «Ingen ekstra penger», men regjeringen foreslo 3,2 og 3,1 mrd. i vekst.
  Bistand sto med 0,93 prosent, som ikke lot seg bekrefte, og er byttet til 57,6 mrd. kroner.

### Gul bok 2027 og Blå bok 2026 brukt på regjeringskolonnen (28. november 2026, kl. 17.15)

Gaute lastet opp `2027_gulbok_datagrunnlag_1.xlsx` (regjeringens forslag per kapittel og post) og `blaabok_2026.pdf`
(saldert budsjett 2026, beriktiget, fra Stortinget). 16 av 39 saker har nå «Regjeringen foreslo» bygd på tallene:
Merkur 98,6 → 62,9, rettshjelptiltak 96,0 → 64,5, rettferdsvederlag 38,3 → 19,9, engangsstønad 730 → 612,
fornying av jernbanen 7 853,6 → 7 249,3, posttjenester 2 012,0 → 1 520,7 (−491,3, lik Rødts krav), skogvern
380,2 → 253,1, Enova 6 604,8 → 3 001,9, våpengebyr 136,7 → 211,6, toppet bemanning 800 → 800, månedskort 620 → 620.
- **Våpengebyr rettet:** avtalen kutter 165,7 av 211,6, altså til 45,9, som er under 2026-nivået. Det sto feilaktig at
  gebyrene «øker mindre».
- Sps Enova-krav fjerner hele overføringen (3 001,9 + 1 100), ikke bare «kutt».
- Datafilene ligger som `gulbok2027.json` og `blaabok2026.json` i tekstmappa når skriptet kjøres. Skriptet kontrollerer
  tallparene. Blå bok leses fra PDF med et lite skript, så poster med uvanlig oppsett kan mangle.
- Saldert budsjett 2026 inneholder ikke endringene fra revidert budsjett 2026.

### Nyhetsbrev og «meld fra om feil» på sida om avtalen (28. november 2026, kl. 17.40)

Under «Det viktigste» står nå to bokser: påmelding til nyhetsbrevet (rosa) og «Finner du feil i gjennomgangen?»
med knapp som åpner e-post til valgogpolitikk@proton.me. Tekstene ligger i `oppdatering` i
`content/budsjettavtalen.yml` og kan redigeres i Pages CMS. `NewsletterForm` tar nå `tittel` og `tekst`.
Påmeldingen virker først når `BEEHIIV_API_KEY` og `BEEHIIV_PUBLICATION_ID` ligger i Vercel (Settings →
Environment Variables) og sida er rullet ut på nytt. Gaute må legge inn nøklene selv. Claude skal ikke håndtere dem.

Kortet følger tavla på PC (28.11 kl. 17.55): i `Avtale.tsx` står forklaringskortet nå fast (`lg:sticky lg:top-24`)
ved siden av tavla, og siden ruller ikke når man trykker på en rad på brede skjermer. På mobil er alt som før:
kortet ligger under tavla, og siden ruller dit.

### Uavhengig kontroll gjennomført (28. november 2026, kl. 18.30)

En kontrollør uten tilgang til notatene gikk gjennom alle 39 sakene (88 krav-celler og 29 tomme) mot dokumentene.
Første forsøk ble stoppet da Gaute avbrøt en melding. Andre forsøk fullførte. Funnene er etterprøvd og rettet:
- **Faktafeil:** Rødts frikortkrav er 1,5 mrd., ikke 1,9 (1 857 er en samlesum som teller 233 to ganger).
  Enova går fra 7,9 til 4,1 mrd. når begge postene tas med. Sps kommunekrav er 4,8 mrd. brutto. Rødts kommunekrav
  er 6,1 mrd. med fylkesveimilliarden, og Rødt krevde også ressurskrevende tjenester (153). Sps drivstoffkrav
  manglet 2,6 mrd. i midlertidig CO2-kutt. SV krevde også Hamar stasjon. «Ingen av delene sto i regjeringens
  forslag» om månedskort var feil (620 mill. lå der).
- **Skjulte krav lagt inn:** Sp om oljepionerene og Kielland (uten beløp), Sp om bistand (netto kutt), SV om politi
  (flytte 235 mill. ut av grunnfinansieringen).
- **Utfall endret etter regelen:** Sp hurtigbåt fikk noe (125 av 250), Sp toll fikk noe (småpakketoll kom ikke),
  Sp Enova fikk ikke, Sp engangsstønad fikk det (106 av 127).
- **Ny sak:** Elavgift for datasentre (alle tre krevde den, avtalen har bare en utredning). Tavla har 40 saker.
- **Ikke fulgt opp:** Rødt på sykehus står med «fikk det» (79 prosent, Gaute har godtatt). SV på skatt på lønn står
  med «fikk noe» til Gaute bestemmer. Store krav uten sak (Nye Veier, eksportavgift på strøm, sokkelskatt,
  dokumentavgift, finansskatt m.fl.) er ikke lagt inn. Gaute må velge om noen skal med.
- Kontrolløren fant ingen feil i regnestykkene og ingen feil i 17 av sakene.
- LÆRDOM: en melding fra Gaute mens Claude jobber, stopper bakgrunnsagenter. Si aldri «kjører fortsatt» uten å vite det.

### Egen MDG-side: «Hva la MDG på bordet?» (28. november 2026, kl. 21)

Gaute ba om en egen MDG-versjon, siden MDG forhandlet med, men ikke støtter avtalen.
- **Side:** `/statsbudsjett/partiene/avtalen/mdg`. Tekst i `content/budsjettavtalen-mdg.yml`, i Pages CMS under
  «Budsjettavtalen – MDG». 40 saker med feltene `tittel`, `mdg` (MDG ville), `avtalen` og `merke`.
- **Merkene** er ikke «fikk det / fikk noe / fikk ikke», fordi MDG ikke er part i avtalen:
  «ligger i avtalen», «delvis», «ikke i avtalen» og «motsatt vei». Regelen står i metodeteksten på sida.
- **Kode:** `SakBlar.tsx` er den felles rammen (tavle, kort, forrige/neste, fast kort på PC). Både `Avtale.tsx`
  og `MdgBordet.tsx` bruker den. Endringer i oppførselen gjøres ett sted.
- **Lenke fra avtalesida:** feltet «Lenke til MDG-siden» under «Budsjettavtalen → Toppen av siden». Tomt felt
  fjerner lenka. Nyhetsbrev og «meld fra om feil» på MDG-sida hentes fra hovedsida.
- **Kontroll:** `python3 scripts/kildetabell/lag_mdg.py /tmp/sjekk/tekst` lager `docs/kildetabell-mdg.md` og
  feiler hvis et sitat ikke finnes ordrett, hvis et ord som skal mangle finnes, eller hvis en småpost har ulikt
  beløp. Trenger `mdg_r.txt` (pdftotext -raw av
  `/mnt/user-data/uploads/221bc479-MDGsalternativestatsbudsjett2027.pdf`). Siste kjøring: 184 av 184 sitater.
- **Ikke gjort:** uavhengig kontroll av MDG-sida. Lenke til MDGs budsjett mangler under Kilder (Gaute må gi den).
  Ingressen, «Det viktigste» og «MDGs spor i avtalen» er Claudes utkast, ikke Gautes tekst.
- **Når MDG og regjeringen blir enige:** legg det nye inn i `avtalen`-feltet på hver sak og sett merkene på nytt.
  Vurder da å bytte til vanlige merker og legge MDG inn som fjerde kolonne på hovedsida.
- Funn underveis: «Anmodningsvedtak nr. 48 ikke utkvitteres» (avtalens punkt 5) betyr at vedtaket fra 2025 om at
  utslippene ikke skal øke når veibruksavgiften endres, fortsatt står. Avtalen øker også CO2-avgiften på sokkelen
  (200 mill.) og avgifter på fossile vare- og lastebiler. Dette står ikke i tavla på hovedsida.

### Ny kategori: «fikk lite» og «ligger i liten grad i avtalen» (29. november 2026)

Gaute ville ha en egen kategori for dem som bare fikk en liten del («fikk smuler», men mindre ladet).
- **Regel:** om lag fire femdeler eller mer = fikk det. Over en femdel = fikk noe. En femdel eller mindre = fikk lite.
  Ingenting, bare en utredning eller motsatt vei = fikk ikke. Samme grenser på MDG-sida (ligger i avtalen / delvis /
  liten grad / ikke).
- **Andelen står i kildetabellene.** `ANDEL` i `kilder.py` og `kilder_mdg.py` har (fått, krevd, regnestykke) per celle.
  Skriptene regner ut prosenten og FEILER hvis utfallet på sida ikke følger regelen. `(None, None, tekst)` betyr at
  kravet ikke kan måles i penger, og at utfallet er satt på skjønn. Endrer du et utfall, må andelen også stemme.
- **Hovedsida, endret:** Sp jernbane (17 %), SV og Rødt bistand (6 %), Rødt Kielland/oljepionerene (2 av 2 792 mill.,
  var «fikk ikke») og SV skatt på lønn (skjønn, var det åpne spørsmålet til Gaute). Nå 22 / 32 / 5 / 35.
- **Like over grensa, står som «fikk noe»:** SV SFO (21 %), Sp bensin og diesel (23 %), Rødt egenandeler (24 % når
  frysen av egenandeler regnes med, 13 % uten), Sp politi og Rødt Enova (25 %).
- **MDG-sida:** to saker er delt i to, så regelen ikke slår rart ut (Toll på klær / Avgift på plast og tekstiler,
  Studiestøtte / Folkehøgskole). 42 saker: 3 / 9 / 11 / 17 / 2.
- **Ikke gjort:** metodeteksten på hovedsida er Gautes og er ikke endret. Han har fått et forslag til setning.
  Rader der partiene bare fikk lite, er ikke rosa («Ap fikk viljen sin»). Gaute er spurt om de bør være det.

### Grensene endret til 5, 25 og 75 prosent (29. november 2026, kl. 11.30)

Gaute bestemte nye grenser, og de erstatter grensene i avsnittet over:
- **75 prosent eller mer = fikk det. Over 25 = fikk noe. Over 5, til og med 25 = fikk lite. 5 eller mindre = fikk ikke.**
  Samme grenser på MDG-sida. Skriptene håndhever dem.
- **Hovedsida nå:** 22 fikk det, 27 fikk noe, 9 fikk lite, 36 fikk ikke. Nye «fikk lite»: SV SFO, Sp bensin og diesel,
  Rødt egenandeler, Sp politi, Rødt Enova. Rødt på oljepionerene/Kielland er tilbake på «fikk ikke» (0,1 prosent).
- **Bensin og diesel skal være ÉN sak.** Gaute sa nei til å dele den i veibruksavgift og CO2-avgift, selv om Sp da
  blir «fikk lite» (23 prosent av 8,2 mrd.).
- **MDG-sida nå:** 3 / 9 / 8 / 20 / 2. Skatt på oljenæringen, bistand og Kielland er «ikke i avtalen».
- Fortsatt åpent: metodeteksten på hovedsida (Gautes) forklarer ikke merkene, og om rader der ingen fikk mer enn
  «lite» skal være rosa.

### Eget merke for «ville motsatt vei» på hovedsida (29. november 2026, kl. 11.45)

Gaute ville skille mellom «fikk ikke» og tilfeller der avtalen gjør det motsatte av det partiet foreslo.
- Nytt utfall `motsatt vei` (firkant med kryss, som på MDG-sida). Linja på kortet sier «Sp ville motsatt vei».
- Ni celler: Sp på månedskort, ansatte i barnehagene, bistand, skogvern og Enova. SV på bensin og diesel,
  CO2-avgift for fiskeflåten og politi. Rødt på CO2-avgift for fiskeflåten.
- Hovedsida nå: 22 fikk det, 27 fikk noe, 9 fikk lite, 27 fikk ikke, 9 ville motsatt vei.
- En rad er fortsatt rosa bare når ingen fikk noe. «Motsatt vei» teller som ikke å ha fått.

### Metodeteksten forklarer merkene, og plan for første publisering (29. november 2026, kl. 11.50)

- Gaute ba om at forklaringen av merkene legges inn i metodeteksten på hovedsida (hans tekst). Ett avsnitt lagt til.
- **Første publisering skal bare ha:** budsjettavtalen (Sp, SV, Rødt), kommentaren, Grunnkurs i ulikhet og første
  del av Om-sida, med en linje om at det kommer mer. MDG-sida er ikke med.
- **Slik virker lansering i koden:** `DEMO = false` i `src/lib/utkast.ts` og sletting av `src/proxy.ts`. Sider som er
  utkast, forsvinner da fra forside, menyer og nettstedskart, men adressen virker fortsatt (med «Utkast»-linje og
  noindex). Avtalesida styres i dag av `UTKAST.partibudsjett`, som også gjelder MDG-sida, parti for parti,
  lønnsmottaker og budsjettomat. Den trenger et eget flagg, og MDG-lenka må skjules etter lansering.
- **Står igjen før lansering:** «Til deg, Gaute»-notatet i `skatt-etter-inntekt-i-norge.md` (linje 97), setningen om
  diesel i kommentaren, Om-sida (tomme overskrifter og Claudes skrivehjelp-punkter må bort), «Karuseller» i menyen
  (ingen karuseller er godkjent), eksempelinnleggene under /analyser, og Beehiiv-nøklene i Vercel.

### Kurset ryddet for første publisering (29. november 2026, kl. 12.10)

Gaute ba om dette:
- **Kildelistene i leksjonene har bare kildene.** Kommentarene er slettet (hvilken figur tallet er lest av, at tall er
  avrundet, at serier ikke kan sammenlignes, at partitallene er egen beregning). Gaute sa uttrykkelig nei til en egen
  «Om tallene»-linje «enn så lenge». IKKE legg kommentarene inn igjen uten at han ber om det. De ligger i git-historikken
  (commiten før denne) hvis han vil ha dem tilbake.
- **Påbyggingen er tatt ut av kurset:** avsnittet og de to lenkene på kurssida, knappen «Start påbyggingen» på feiringen
  og setningen i leksjon 8. De to påbyggingsleksjonene (`holdingselskap-og-utsatt-skatt`, `privat-forbruk-i-selskaper`)
  ligger igjen som utkast uten lenker. `privat-forbruk-i-selskaper` har plassholdere i stedet for kilder.
- **Feiringen:** teksten over påmeldingen til nyhetsbrevet er nå et felt i Pages CMS (Feiring → «Tekst over
  påmeldingen til nyhetsbrevet»). Gautes tekst: «Valg og politikk jobber med påbyggingskurs om hvordan de rike unngår
  skatt. Meld deg opp for å få beskjed når det kommer.» (kommaet hans er gjort om til punktum).
- «Til deg, Gaute»-notatet i leksjon 6 slettet Gaute selv.

### Klart til lansering (29. november 2026, kl. 12.30)

Gaute vil publisere et lite utvalg først: budsjettavtalen (Sp, SV, Rødt), kommentaren, Grunnkurs i ulikhet (kurssida,
åtte leksjoner og fullført-sida) og Om-sida. Karusellene, MDG-sida, Trappa, statsbudsjettet og påbyggingen skal IKKE ut.

**Gjort (ligger på demoen, endrer ingenting der):**
- `UTKAST.budsjettavtalen` er et eget flagg. Avtalesida, hovedsaken på forsiden og tavla i kommentaren følger det.
  Etter lansering skjules lenkene til oversikten og MDG-sida så lenge `UTKAST.partibudsjett` er `true`.
- `/analyser`, `/innlegg/…` og `/klosser` gir 404 etter lansering. `/karuseller` og `/skraablikk` gir 404 til noe er
  publisert der. «Karuseller» er ute av menyen og bunnteksten (`content/innstillinger.yml`).
- Lenka «Se også karusellen» er fjernet fra leksjon 6 og 7.
- Prøvelansert lokalt: fra forsiden nås nøyaktig 15 sider, ingen av dem viser «Utkast», og nettstedskartet har de samme.

**Selve lanseringen (gjøres først når Gaute sier «publiser»):**
1. `src/lib/utkast.ts`: `DEMO = false` og `budsjettavtalen: false`.
2. `utkast: false` i `content/sider/` for: kommentar-budsjettavtalen, om, grunnkurs-i-ulikhet, grunnkurset-fullfort,
   inntektsfordelingen-i-norge, har-inntektsulikheten-okt, formuesfordelingen-i-norge, har-formuesulikheten-okt,
   hvor-mye-skatt-vil-nordmenn-at-de-rike-skal-betale, skatt-etter-inntekt-i-norge, skatt-pa-de-rike-i-andre-land,
   hva-koster-lav-skatt-pa-de-rikeste. IKKE holdingselskap-og-utsatt-skatt og privat-forbruk-i-selskaper.
3. Slett `src/proxy.ts` (og gjerne `src/app/kommer-snart/`). Da viser valgogpolitikk.no nettsida.
4. Kontroller valgogpolitikk.no på mobil og PC, og nettstedskartet.

**Merk:** sider som er utkast, kan fortsatt åpnes med direkte adresse etter lansering (med «Utkast»-linje og noindex).
Demoadressen viser det samme som valgogpolitikk.no etter lansering, så utkast må da åpnes med direkte adresse.

### «Functions Storage» hos Vercel nesten full (29. november 2026, kl. 13)

Gaute så at «Functions Storage» (10 GB på Hobby-planen, gjelder hele kontoen) var nesten full.
- **Årsak:** ikke gamle sider, men størrelsen på funksjonene ganger antall utrullinger. Next pakket sharp (ca. 35 MB),
  hele `public/bilder` og `public/data/statsbudsjett` inn i HVER av 37 funksjoner: ca. 1,5 GB per utrulling målt
  lokalt. Vi har rullet ut mange titalls ganger på få dager.
- **Rettet i `next.config.ts`:** `outputFileTracingExcludes` holder dette ute av alle funksjoner, og
  `outputFileTracingIncludes` gir det tilbake til delingsbildene under `[side]`/`[slug]`, som leser bilder når de lages.
  `sharp` lastes nå først inni `lesBilde()` i `src/lib/delingsbilde.tsx`. Målt lokalt: 1 555 MB → 353 MB per utrulling.
  Mål på nytt med `python3 /tmp/sjekk/maal.py` etter `npx next build` (skriptet summerer `.nft.json`-filene).
- **Pass på:** får `/statsbudsjett` eller `/trappa` `revalidate`, må `public/data/statsbudsjett` ut av exclude-lista.
  Nye sider som leser filer fra `public/` mens de kjører hos Vercel, må inn i `outputFileTracingIncludes`.
- **Arbeidsmåte framover:** samle endringer i færre dytt til `master`. Hvert dytt er en utrulling som tar lagring.
- **Gaute må selv** slette gamle utrullinger i Vercel (prosjektet → Deployments) og kan korte ned
  «Deployment Retention Policy» (Settings → Build and Deployment). Claude har ikke tilgang til Vercel.
- Gamle greiner på GitHub tar ikke «Functions Storage». De er ikke slettet.

### Røde rader i Pages CMS, og navn på radene (29. november 2026, kl. 13.15)

- Gaute fikk røde rader («Item #3», «#5», «#6», «#11», «#13») under Saker på budsjettavtalen. Det var radene med de nye
  utfallene «fikk lite» og «motsatt vei». Fanen hans var lastet før verdiene kom inn i `.pages.yml`, så Pages CMS
  godtok dem ikke. Kontrollert i Chrome hos Gaute: en nylastet fane viser «motsatt vei» i nedtrekkslista uten feil.
  LÆRDOM: når en ny verdi legges til i en nedtrekksliste, MÅ Gaute laste Pages CMS på nytt før han lagrer noe på den sida.
- Radene under Saker het «Item #1» osv. Nå viser de temaet (`summary: "{tittel}"`), og kravene viser parti og utfall.
- Delingsbildene: `sharp` lastes inni `lesBilde()`, så Next sporer ikke avhengighetene. `detect-libc` og `semver`
  står derfor uttrykkelig i `outputFileTracingIncludes`. Oppgraderes sharp, sjekk `dependencies` i pakken på nytt.
- Gaute ba om at seksjonen «Dette står også i avtalen» tas bort fra hovedsida om budsjettavtalen. `ogsaa` er fjernet fra
  `content/budsjettavtalen.yml` (innholdet ligger i git-historikken). Feltet finnes fortsatt i Pages CMS, og seksjonen
  kommer tilbake hvis han legger inn punkter der. MDG-sida har sin egen «MDGs spor i avtalen», som står.

### «Kort forklart» på sakene (29. november 2026, kl. 13.30)

- Nytt valgfritt felt `forklaring` per sak på budsjettavtalen (Pages CMS: «Kort forklart (valgfritt)»). Vises øverst i
  kortet, rett under linja om hvem som fikk hva. Bare «Skatt på lønn» har tekst nå. Grunnlaget for regnestykket står i
  `FORKLARING` i `kilder.py`, og `lag.py` gir feil hvis en sak har forklaring uten grunnlag.
- «Det viktigste» er nå i hovedsak Gautes tekst (han skrev om titlene 13.08). Punktet «Endring i skattene for
  lønnsmottakere» fikk ny tekst av Claude etter at han ba om en oppsummering uten fagord.
- Regjeringens forslag hadde også 4,9 prosent høyere personfradrag. Forklaringen sammenligner bare det avtalen endrer.

### LANSERT: valgogpolitikk.no er åpen (29. november 2026, kl. 13.40)

Gaute sa: «Vil gjerne begynne å legge ut valgogpolitikk.no, for da kan jeg se hvordan det ser ut på sida, og rette
faktiske feil.»
- `DEMO = false`, `UTKAST.budsjettavtalen = false`, `src/proxy.ts` og «Kommer snart»-sida er slettet.
- Publisert (utkast: false): kommentaren, Om, Grunnkurs i ulikhet med de åtte leksjonene og fullført-sida, og
  budsjettavtalen (Sp, SV, Rødt). `/kilder` var godkjent fra før.
- IKKE publisert, fortsatt utkast: MDG-sida, Trappa, statsbudsjettet, parti for parti, lønnsmottaker, budsjettomaten,
  karusellene, skråblikk, tema og de to påbyggingsleksjonene. De åpnes med direkte adresse, merket «Utkast».
- **Demoadressen viser nå det samme som valgogpolitikk.no.** Det finnes ikke lenger noe sted der alle utkast er lenket
  sammen. Vil Gaute se et utkast, gi ham den direkte adressen.
- **Alt som sendes til `master`, er nå OFFENTLIG med en gang.** Det gjelder også det Gaute lagrer i Pages CMS.
  Større endringer bør testes lokalt før de sendes, og utkast må stå med `utkast: true`.
- Vercel-kontoen har også prosjektet `thepeoplesbillionaire` (tre små utrullinger fra 23. mars, domenet
  thepeoplesbillionaire.com, ingen kobling til GitHub). Gaute vil slette det. Det tar nesten ingen «Functions Storage».
  Claude ser ikke noe GitHub-repo for det (har bare tilgang til valgogpolitikk-nettside og kildeoverv-kning).
- Utrullingen 76e0950 feilet hos Vercel (23 sekunder) uten at det ble fanget opp, fordi Gaute lagret rett etterpå og
  neste utrulling gikk bra. Sjekk status for akkurat den commiten som ble sendt, ikke bare siste på `master`.

### Kildene skjult, og opprydding i Vercel (29. november 2026, kl. 14.07)

- Gaute: «Kanskje vi kan ta bort kildene enn så lenge? Syns foreløpig de er forvirrende, så vil lage noe bedre før det
  publiseres.» Claude leste det som kildeovervåkningen (`/kilder`), ikke kildene i kurset eller på budsjettavtalen.
  De står urørt.
- `UTKAST.kilder = true`. Da er `/kilder` ute av nettstedskartet og skjult for søkemotorer (åpnes fortsatt med direkte
  adresse, merket «Utkast»), og klossene `kildeband` og `siste_nytt` viser ingenting. `type: kildeband` står fortsatt i
  `content/forside.md` og kommer tilbake av seg selv. «Kilder» er tatt ut av meny og bunntekst i
  `content/innstillinger.yml` og må legges tilbake for hånd når sida publiseres.
- 404-sida foreslo `/kilder` og `/skraablikk`, som begge var stengt. Den foreslår nå forsiden og Grunnkurs i ulikhet.
- **Vercel:** Gaute ba Claude sette «Deployment Retention Policy» til 1 dag for alle fire typer (prosjektet
  valgogpolitikk-nettside → Settings → Build and Deployment). Gjort i Chrome hos Gaute kl. 13.33. Vercel sletter gamle
  utrullinger selv. Det finnes ingen knapp for å slette flere utrullinger samtidig.
- **Beehiiv:** kl. 13.35 var lista over Environment Variables i Vercel TOM (både Project og Shared). Det tidligere
  notatet om at nøklene så ut til å ligge der, var feil. Gaute har fått oppskriften på nytt og legger dem inn selv.
  Skjemaet: Type «Secret», Key, Value, «+ Add new variable», Environments «Production», Save. Virker fra neste utrulling.

### Tomme linjer gir avsnitt på forsiden (29. november 2026, kl. 14.25)

- Gaute hadde lagt inn tomme linjer i teksten til hovedsaken og «Samarbeid og tips» på forsiden, men teksten kom ut som
  ett avsnitt. Klossene `hovedsak`, `fremhevet`, `nyhetsbrev` og `samarbeid` deler nå teksten i avsnitt på tomme linjer
  (`avsnitt()`). `avsnitt()` deler nå på HVERT linjeskift, ikke bare tomme linjer, fordi ett trykk på Enter i Pages CMS
  lagres som ett linjeskift. Gjelder også ingress og metode på budsjettavtalen og MDG-sida, og Trappa. Skriver Claude
  tekst for hånd i YAML med `|`, må linjene ikke brytes midt i et avsnitt.
- Hovedsakens tekst er skjult på mobil når tavla vises (`hidden md:block`). Det er ikke endret.
- «Det viktigste»-punktene og «Kort forklart» på budsjettavtalen er fortsatt ett avsnitt hver.

### «Motsatt vei» heter nå «ville ikke prioritere» (29. november 2026, kl. 15.05)

- Gaute: «Det er ikke alltid partiene ville helt motsatt vei.» Av de ni tilfellene var fem rene motsetninger, og fire var
  omprioriteringer (Sp på barnehage, bistand og Enova, SV på politi). Han valgte selv ordlyden «ville ikke prioritere».
- Utfallet heter `ville ikke prioritere` i `content/budsjettavtalen.yml`, i typen `Utfall`, i `lag.py` og i `.pages.yml`.
  Setningen i kortet: «Sp ville ikke prioritere dette.» Metodeteksten: «Krysset betyr at avtalen bruker penger på noe
  partiet ville kutte i eller bruke på noe annet.» Krysset og fargen er som før.
- MDG-sida har fortsatt merket «motsatt vei» («Avtalen går motsatt vei», to saker). Ikke endret, må vurderes for seg.
- Gaute MÅ laste Pages CMS på nytt før han lagrer budsjettavtalen, ellers blir de ni radene røde.
- Google Search Console: sida er lagt til som `https://www.valgogpolitikk.no` på gauterygh@gmail.com, eierskap bekreftet
  via domeneleverandøren (DNS), `sitemap.xml` sendt inn kl. 14.35 med 14 sider.
- Beehiiv: nøklene ligger i Vercel fra utrullingen kl. 14.20 (testet med ugyldig adresse: kom forbi nøkkelsjekken). Om
  de er riktige, er ikke testet. Gaute tester med egen e-post.

### Nyhetsbrevet virker, og tydeligere feilmelding (29. november 2026, kl. 15.18)

- Gaute meldte seg på med en ekte adresse fra mobil, og det virket. Nøklene i Vercel er altså riktige.
- Første forsøk feilet fordi han brukte en tulleadresse. Beehiiv sjekker adressen og svarer 422 med koden
  `EMAIL_INVALID`. Sida skriver da «E-postadressen ser ikke ut til å være gyldig. Sjekk at den er riktig skrevet.»
  (status 400) i stedet for «Noe gikk galt». Andre feil fra Beehiiv skrives i Vercel-loggen («Beehiiv svarte …»)
  med statuskode, og koden følger med i svaret fra `/api/newsletter` som `beehiiv`.
- Feilmeldingen under skjemaet har `role="alert"` og 13 px (var 11 px uten rolle), og kvitteringen har `role="status"`.
- Test uten å lage abonnent: `curl -X POST …/api/newsletter -d '{"email":"ugyldig@"}'` skal gi meldingen over.
- Rettelse til notatene over: nettstedskartet ble sendt til Google ca. kl. 14.32, ikke 14.35.

### Søkemotorer og delingskort (29. november 2026, kl. 16)

Gaute ba Claude sjekke nettsida mot Googles råd (SEO Starter Guide) og legge inn det som lot seg gjøre.
- **Delingskort:** alle sider har nå egen `og:title` og `og:description` (før sto «valg og politikk» på alle).
  Alt går gjennom `sideMeta()` i `src/lib/seo.ts`. NYE SIDER SKAL BRUKE `sideMeta()`, ikke skrive `title` og
  `description` for hånd. Forsiden har sitt i `src/app/layout.tsx` og `src/app/(site)/page.tsx`.
- **Canonical** på alle sider (`alternates.canonical`). Den må aldri settes i `layout.tsx`, da arver alle sider den.
- **Felle:** en side som setter eget delingskort, mister delingsbildet den arvet fra mappa over. Sider uten egen
  `opengraph-image.tsx` bruker derfor `sideMetaMedArvetBilde()`. Det virket ikke for MDG-sida, som har fått en egen
  `opengraph-image.tsx` som kaller bildet til avtalesida.
- **Strukturerte data** (`src/components/StrukturerteData.tsx`): forsiden har WebSite og Organization (kontoene hentes
  fra de eksterne lenkene i menyen). Leksjonene har brødsmulesti (Forsiden › Grunnkurs i ulikhet › leksjonen) og
  Article. Kommentaren og avtalesida har Article. Avsenderen er «valg og politikk», ikke Gautes navn: han har ikke
  bestemt om navnet skal stå på sida. Utkast får ingen strukturerte data.
- **Hvilken side hører til hvilken:** `forelderSide()` i `src/lib/sider.ts` ser på overlinja i toppfeltet. Begynner
  den med tittelen på en annen publisert side («Grunnkurs i ulikhet, leksjon 1 av 8»), er det forelderen.
- **Dato:** leses fra overlinja («Kommentar, 29. november 2026») med `norskDato()`. Bare kommentaren har dato.
  Datoen på kommentaren er merket med `<time>`.
- **Nettstedskartet:** `/grunnkurset-fullfort` er tatt ut (`UTENFOR_KARTET` i `src/app/sitemap.ts`), 13 sider igjen.
  Sida er ikke skjult for søkemotorer.
- **Kontroll:** `python3 scripts/test/seo.py <adresse>`, se toppen av fila. Demoadressen på vercel.app har hatt
  `X-Robots-Tag: noindex` hele tida (`next.config.ts`), så den havner ikke i Google.

### «Sist oppdatert» og søketitler (29. november 2026, kl. 16.40)

Gaute sa ja til forslagene 1–3 fra gjennomgangen over.
- **Søketitler** (feltet «tittel» øverst i fila, ikke overskriften på sida, som står urørt): leksjon 5 heter nå
  «Hvor mye skatt vil nordmenn at de rike skal betale?» (var 94 tegn og ble kuttet i søkeresultatet), og kommentaren
  «Budsjettavtalen 2027: Er dette svaret på et rekordstort FrP?». Delingsbildene bruker samme tittel.
- **«Sist oppdatert 29. november 2026»** står under ingressen på de åtte leksjonene og på avtalesida
  (`src/components/SistOppdatert.tsx`). Datoen er et felt i Pages CMS: «Sist oppdatert» øverst på hver side under
  Sider, og under Budsjettavtalen → Toppen av siden. Tomt felt gir ingen dato. Feltet har `default: ""` i `.pages.yml`,
  ellers fyller Pages CMS inn dagens dato på alle sider som åpnes.
- **Datoen endres for hånd.** Ingenting oppdaterer den automatisk. Endrer Claude innholdet på en side som har dato,
  skal datoen settes til dagens dato i samme commit. Gaute gjør det selv når han redigerer i Pages CMS.
- Samme dato går til søkemotorene som `dateModified` i de strukturerte dataene og som «sist endret» i
  nettstedskartet. Sider uten dato har ikke «sist endret» der: datoen kan ikke leses sikkert fra git hos Vercel, og
  Google ser bort fra datoer som ikke stemmer. `scripts/test/seo.py` feiler hvis de tre datoene er ulike.
- Teksten «Sist oppdatert» ligger i koden, ikke i Pages CMS.
- Gaute MÅ laste Pages CMS på nytt før han lagrer en side eller budsjettavtalen (nytt felt).
- **Venter på Gaute:** navn på Om-sida (hans valg, se samtalen: Google sier at navn ikke gir bedre plassering i seg
  selv). Instagram og TikTok som egne egenskaper i Search Console (han må logge inn selv).

### Kurset heter «Grunnkurs i økonomisk ulikhet» (29. november 2026, kl. 15.59)

- Gaute: «Hva med å kalle kurset "Grunnkurs i økonomisk ulikhet" istedenfor? Kan du rette på alt som må rettes på?»
- Byttet 33 steder: tittelen og toppfeltet på kurssida, overlinja på de åtte leksjonene og de to påbyggingsutkastene,
  lenka «Alle leksjonene i …» nederst i hver leksjon, fullført-sida, forsiden, bunnteksten, 404-sida og «utforsk».
  Menyen sier fortsatt bare «Grunnkurs».
- **Adressen er IKKE endret:** `/grunnkurs-i-ulikhet`. Den er sendt til Google og kan være delt. Skal den byttes, må
  den gamle videresendes.
- Overlinja på leksjonene og tittelen på kurssida må være like i starten, ellers finner ikke `forelderSide()`
  kurset (brødsmulestien). Begge er byttet, og `scripts/test/seo.py` gir FEIL: 0.
- Fant samtidig: på 320 px bredde stakk en lang DOI-lenke 16 px ut på leksjon 5 og 6 (lå ute fra før). Lenker i
  klossene har nå `break-words`.
- Merk: det jobber en annen Claude-samtale i samme repo (SEO, «Sist oppdatert»). Hent alltid `origin/master` på nytt
  rett før du sender.

### «Del»-knapp med kommentar, og korte adresser (29. november 2026, kl. 17.52)

Gaute ba om begge deler etter en samtale om spredning, «med mulighet for å skrive en liten kommentar».
- **`src/components/Del.tsx`** (klient): knappen «Del» åpner et felt «Legg til en kommentar (valgfritt)» og tre valg:
  «Del videre» (telefonens delingsmeny, `navigator.share`, vises bare der den finnes), «Kopier lenke» (heter
  «Kopier kommentar og lenke» når noe er skrevet) og «Send på e-post» (`mailto:`). Kommentaren sendes aldri til oss.
  Det står under feltet.
- **Hvor:** i toppfeltet på alle publiserte sider bygd av klosser (leksjoner, kurssida, Om), i toppen av kommentaren og
  av budsjettavtalen. I tillegg står feltet åpent nederst i leksjonene («Del denne sida») og i kommentaren («Del denne
  kommentaren»). Ikke på forsiden, fullført-sida eller utkast. Styres av `ktx.del` i `Klosser` og `del` i
  `src/app/(site)/[side]/page.tsx`.
- Det som deles, er søketittelen (`tittel` øverst i fila) og hele adressen på www.valgogpolitikk.no, også fra demoen.
- **Statistikk (Umami):** `del-apnet`, `del-videre`, `del-kopiert`, `del-epost`, med `sted` = topp eller bunn.
- **Korte adresser:** `/budsjett` → budsjettavtalen og `/kurs` → kurset. Ligger i `redirects()` i
  `next.config.ts` som midlertidig videresending (307), så de kan pekes om. Navnene står i `OPPTATT`.
- Tekstene i knappen ligger i koden, ikke i Pages CMS.
- Ikke gjort (foreslått): egen lenke og eget delingsbilde per sak på budsjettavtalen, og delbart quizresultat.

### Linja «skribentens egne meninger» er fjernet fra kommentarer (29. november 2026, kl. 19.06)

- Gaute: «det er jo bare meg». Linja «Dette er en kommentar. Den gir uttrykk for skribentens egne meninger. Om
  valgogpolitikk» under ingressen er tatt ut av `KommentarSide.tsx`. Merkelappen «Kommentar» over tittelen står.
  Gjelder alle sider med mal «kommentar». Ikke legg den inn igjen uten å spørre.

### MDG-sida har grønn topp (30. november 2026, kl. 12.14)

- Gaute ville vise med farge at sida handler om MDG. Han fikk fire forslag og valgte «hele toppen i MDG-grønn».
- Ny farge `--color-mdg: #347103` i `globals.css` (klassen `bg-mdg`). Den er lest av mdg.no, der også `#133600`
  (mørk) og `#e0ffb2` (lys) går igjen. Ingen offisiell profilhåndbok funnet.
- Teksten i toppen er hvit (kontrast 6,0). Svart på denne grønne gir 3,5 og er for svakt til vanlig tekst.
- Bare toppen er endret. Tabellen, merkene og resten av sida er som før. Sida er fortsatt utkast.
- Gaute vurderer ny tittel i stedet for «Hva la MDG på bordet?» (forslag gitt: «Hva sa MDG nei til?», «Hva gikk MDG
  fra?»). Tittelen står tre steder: `topp.tittel` i `content/budsjettavtalen-mdg.yml`, `topp.mdgLenketekst` i
  `content/budsjettavtalen.yml`, og søketittelen i `mdg/page.tsx`.

### MDG-sida heter «Hva sa MDG nei til?» (30. november 2026, kl. 12.25)

- Gaute valgte ny tittel. Byttet i `topp.tittel` (MDG-fila), `topp.mdgLenketekst` (hovedfila), søketittelen i
  `mdg/page.tsx`, kildetabellen og beskrivelsen i `.pages.yml`. Adressen er som før.
- Blir MDG og regjeringen enige, passer ikke tittelen lenger. Forslag da: «Hva fikk MDG?».

### Utkast til kommentaren «Avgiftspartiet MDG» (30. november 2026, kl. 13.26)

- Ny side `content/sider/kommentar-mdg.md`, `utkast: true`. Adresse `/kommentar-mdg`. Gautes egen tekst. Skal
  publiseres samtidig med MDG-sida, ikke før.
- Claude la inn tallene i avgiftslista (fra MDGs tabell s. 8–9), rettet fire skrivefeil han hadde godkjent, strøk
  «på ??» etter «en flyseteavgift» (budsjettet oppgir ingen sats per sete) og fylte «for eksempel ??» med elavgift
  for datasentre (MDG 1,3, Sp 1,2, SV 1,0, Rødt 0,8 mrd.). Knappen «Se MDG sak for sak» og beskrivelsen er Claudes.
- Tre påstander Claude har advart om, men IKKE endret: «samtlige av de andre partiene» (stemmer ikke for SV),
  månedskortet «som de andre partiene lett kan bli med på» (Sp ville kutte 200 mill.), og «sannsynligvis» om
  klimabelønningen (MDG sier det rett ut). «De rikeste kjører mest» mangler kilde.
- Avgiftstallene for de tre partiene (opp / ned / utbetalt / netto, mrd.): MDG 43,9 / 8,4 / 15,3 / +20,1.
  SV 10,5 / 7,2 / 0 / +3,3. Rødt 7,5 / 16,8 / 2,5 / −11,8. Partienes egne tall, oljenæringen utenfor.

### MDG-sida er sortert i temaer (3. desember 2026, kl. 18.37)

- Gaute valgte «etter tema, med overskrifter», og innenfor hvert tema etter merke.
- Nytt felt `tema` på hver sak i `content/budsjettavtalen-mdg.yml` (select i `.pages.yml`). Seks temaer, i denne
  rekkefølgen: Klima og energi (7), Skatter og avgifter (11), Natur og hav (5), Samferdsel (5), Velferd (11),
  Internasjonalt (3). Listen står i `TEMAER` i `mdg-felles.tsx` og må være lik verdiene i `.pages.yml`.
- `mdgSaker()` i `src/lib/mdg-bordet.ts` sorterer: tema, så merke (ligger i avtalen → delvis → liten grad → ikke →
  motsatt vei), så rekkefølgen i fila. Ukjent tema havner sist under «Andre saker».
- `SakBlar` har fått valgfri `gruppe`: overskrift per tema i tavla (h3), i tekstvisningen (h3 + saker som h4), og
  linja i kortet blir «Skatter og avgifter, sak 17 av 42». Hovedsida for budsjettavtalen bruker ikke `gruppe` og er
  uendret («Tema 1 av 40»).
- I Pages CMS heter feltet `tittel` nå «Tittel på saken» (het «Tema») i MDG-blokka, og lista viser «tema: tittel».
- Gaute vil beholde «motsatt vei» på MDG-sida: begge sakene (drivstoff og CO2-avgift for fiskeflåten) er reelle
  motsetninger.
- MDG-tall avklart med Gaute: avgifter opp 43,9 mrd., tilbake 23,8 mrd. (klimabelønning 15,3 + kutt 8,4), netto 20,1.
  Klimabelønningen finansieres av HELE CO2-avgiften (regjeringens forslag 21,1 mrd., kap. 5543 post 70, pluss MDGs
  økning 3,2), og MDG vil sette 40 prosent av CO2-avgiften i et omstillingsfond (verbal 7). Tallene går ikke helt
  opp (60 prosent av 24,3 = 14,6, ikke 15,3). Seks små poster (om lag 7 mrd.) er ikke på sida; Gaute mente det ikke
  var viktig.

### MDG-sida sier om pengene hentes inn eller brukes (3. desember 2026, kl. 18.45)

- Gaute: «Nå står bare summene, heller enn om de brukes eller hentes inn.» Alle beløp i parentes på MDG-sida har fått
  retning, med fem faste ord: «henter inn» (mer skatt/avgift), «mindre i inntekter» (lavere skatt/avgift), «staten
  beholder … i inntekter» (et kutt regjeringen foreslo, droppes), «koster» (mer brukt) og «sparer» (mindre brukt).
  Ordene er forklart i metodeteksten. Beløp som allerede sto som «X kroner til …», er ikke endret.
- Bruk de samme ordene i nye saker. Hovedsida for budsjettavtalen har IKKE fått dette ennå.

### MDG-sida har samme oppsett og like kort metodetekst som hovedsida (3. desember 2026, kl. 18.52)

- Gaute: «for mye tekst utenom den faktiske sammenligningen». Seksjonen «MDGs spor i avtalen» (`ogsaa`, fire punkter,
  Claudes utkast) er tatt ut av `content/budsjettavtalen-mdg.yml`, slik han selv tok ut «Dette står også i avtalen» på
  hovedsida. Teksten ligger i git-historikken (commit før denne). Feltet finnes fortsatt i Pages CMS og vises igjen
  hvis det fylles ut. Ikke legg den inn igjen uten å spørre.
- Metodeteksten er kortet fra fem til tre avsnitt og følger hovedsidas ordlyd. Forklaringen av de fem ordene
  («henter inn» osv.) er erstattet av én setning: «Alle beløp er endringer fra regjeringens forslag.»
- Rekkefølgen på begge sidene er nå: topp, sak for sak, det viktigste, nyhetsbrev og meld feil, metode og kilder.

### Rettet: «Alle beløp er endringer fra regjeringens forslag» var for bastant (3. desember 2026, kl. 23.48)

- Gaute spurte om det stemte. Sjekket: MDGs tabeller heter «Endringer» (kap./post, beløp i tusen), og forlikstabellen
  er også endringer. Men tre typer tall på MDG-sida er IKKE endringer i 2027-budsjettet: (1) penger avtalen bevilger på
  2026-budsjettet i nysalderingen (Enova 1,85 mrd., skogvern 300 mill., bistand 250 mill.), (2) satser, priser og beløp
  per person (2,50 kr per liter, 499 kr, strømbonus 7 000 kr, 15 kr per kilo), (3) Husbankens låneramme (5 mrd.).
- Setningen i metodeteksten er nå: «Beløp i millioner og milliarder er endringer fra regjeringens forslag for 2027,
  unntatt der det står at pengene er bevilget på 2026-budsjettet.»

## 4. desember 2026, ca. kl. 00.15: kontroll mot finansinnstillingen (Innst. 2 S (2026–2027))

- **Gjort:** Hele forlikstabellen (200 rader) er sammenlignet med tabellen de fire partiene har lagt inn i
  finansinnstillingen (kapittel 3, hentet fra stortinget.no). 186 rader har samme tekst og samme beløp. Resten er
  de samme pengene fordelt på flere poster (sykehusramma, konsulentkutt, UH-kutt, laboratorietakster,
  arbeidsmarkedstiltak, Nav-opprydningen) eller småjusteringer: barnehage 242,0 → 241,7, distriktsboliger
  11,0 → 11,4, personfradrag −841 → −840, Statsbygg 13,5 → 20,0, ny post Senter for samisk helseforskning 6,0.
  Ingen av disse beløpene står på sidene. Diesel står fortsatt som 1 krone per liter (−1 850 mill.).
- **Utleieboliger:** Innstillingen sier 200 mill. kroner både i tabellen og i merknaden («bevilges 200 mill. kroner
  til en ny tilskuddsordning for kommunale utleieboliger»). Avtaleteksten fra 25.11 sa 100. Begge sidene sier nå
  bare «(200 mill. kroner)». Notatene i `kilder.py` og `kilder_mdg.py` er oppdatert.
- **Hovedtall:** Innstillingen sier 10 855,4 mill. i utgiftsendringer (forlikstabellen: 10 849,5) og 7 416 mill.
  i økt oljepengebruk (7 411). «10,8 mrd.» i ingressen er IKKE endret (Gautes valg 28.11, og riktig for avtalen
  slik den ble lagt fram). Gaute er spurt om han vil bytte til 10,9.
- **Metode og kilder:** Begge sidene har fått en setning om kontrollen 4. desember og innstillingen som kilde.
- **MDG-sida, «Det viktigste» punkt 4:** Sier nå at posten på døra, folkehøgskolestipendet og sykepenger for
  VTA-ansatte står i avtalen, og at månedskort og marin verneplan står der delvis (som i tabellen).
- **Posten på døra er IKKE endret til «delvis»:** Ved ny lesing er både MDGs forslag (verbal 13, «landsdekkende
  tjeneste», treårig, 250 mill.) og avtalen («landsomfattende prøveprosjekt på inntil 3 år», 200 mill.)
  landsdekkende. 200 av 250 er 80 prosent, altså «ligger i avtalen» etter regelen. Gaute er fortalt dette.
- **Ikke kontrollert:** MDG-sidas MDG-kolonne er fortsatt bare kontrollert av Claude mot MDGs budsjett, ikke av
  noen uavhengig. Innstillingens del om skatte- og avgiftssatser (Innst. 3 S) er ikke lest.
- Nyhetsbildet 4.12: MDG støtter fortsatt ikke avtalen. Debatt og votering mandag 7. desember.

## 4. desember 2026, ca. kl. 00.20: setningen om kontrollen 4. desember er tatt bort

- Gaute: «Ikke ha med noe om kontroll.» Setningen om kontroll mot finansinnstillingen 4. desember er fjernet fra
  metoden på begge budsjettsidene. Metodeteksten er nå ordrett som før. Ikke legg den inn igjen.
- Innstillingen står fortsatt i kildelista på begge sidene (utleieboliger 200 mill. kroner bygger på den).
- Den eldre setningen «Tallene … er kontrollert mot … 28. november 2026» står fortsatt. Gaute er spurt om den
  også skal bort.

## 4. desember 2026, ca. kl. 01.10: klimabelønning som egen sak og lenke til kommentaren på MDG-sida

- **Klimabelønning** er egen sak på MDG-sida (tema «Skatter og avgifter», «ikke i avtalen»), bestilt av Gaute.
  Den ligger i fila rett etter «Moms på frukt, grønt og brukt», slik at den vises rett før «Bensin og diesel».
  «Bensin og diesel» slutter nå med «Pengene vil MDG dele ut igjen som klimabelønning.» Sida har 43 saker.
  `kilder_mdg.py` har egen oppføring, og «klimabelønning» står i `IKKE_I_AVTALEN`.
- **Lenke til kommentaren:** nytt felt `topp.kommentarLenke` (`/kommentar-mdg`) i `content/budsjettavtalen-mdg.yml`
  og i Pages CMS («Lenke til kommentar»). Vises nederst i den grønne toppen med merkelappen «Kommentar», som på
  hovedsida. Regel: vises så lenge MDG-sida selv er utkast; etter publisering bare hvis kommentaren er publisert.
- Begge sidene er fortsatt utkast. De skal publiseres sammen.

## 4. desember 2026, ca. kl. 02.00: ny forside med MDG øverst er bygd, men IKKE lagt ut

- Gaute valgte variant A (MDG stor og grønn øverst, budsjettavtalen som lavt rosa felt under) og ba om at den
  bygges uten å legges ut. **Forsida (`content/forside.md`) er ikke endret.**
- **Utkastet ligger på `/forside-utkast`** (`content/sider/forside-utkast.md`, `utkast: true`, noindex, ikke lenket
  fra noe). Resten av sida er kopiert fra forsida 4.12 og følger ikke med hvis forsida endres.
- **Koden:** klossen `hovedsak` har fått `tavle: mdg` (grønt felt, `MdgSmakebit` med sakene i `tavleSaker`, tittel
  og lenke fra MDG-sida) og `kompakt: true` (lavt felt med tittel, `tekst` og knapp, h2). Feltene finnes i Pages CMS.
  En hovedsak som peker på et utkast vises nå også på sider som selv er utkast (`ktx.utkastSide`), ellers som før.
- **Tekstene i utkastet er Claudes plassholdere** (teksten under MDG-tittelen på PC, teksten i det rosa feltet) og
  de seks sakene i smakebiten er valgt av Claude. Gaute skal se på dem.
- **Når Gaute sier «legg ut»:** (1) flytt de to `hovedsak`-klossene fra utkastet til toppen av `content/forside.md`
  i stedet for dagens hovedsak, (2) publiser MDG-sida og `/kommentar-mdg` samtidig. MDG-sida styres i dag av
  `UTKAST.partibudsjett`, som også styrer oversikten over partibudsjettene. Den må få sitt eget flagg, ellers
  publiseres oversikten også. (3) slett `content/sider/forside-utkast.md`. Spør før noe av dette gjøres.

## 4. desember 2026, ca. kl. 02.30: kommentaren «Avgiftspartiet MDG», flere eksempler lagt inn

- Gaute ba om at jernbanevedlikehold, skogvern og energisparing i husholdninger og kommunale bygg legges inn
  blant klimatiltakene «de andre vil kunne bli med på» (han tar eventuelt ut selv etterpå). Lagt til i samme
  setning som datasenteravgiften. Ellers er teksten hans urørt.
- Sagt til Gaute: Sp ville kutte 232 mill. i skogvern og hadde ikke penger til jernbanevedlikehold eller
  energisparing i husholdninger i sitt alternative budsjett. Sp hadde 200 mill. til energitiltak i kommunale bygg.
- Grunnlaget (gjennomgang av MDGs klimaforslag mot Sp, SV og Rødts alternative budsjetter) står i chatten 4.12
  og bygger på `/tmp/sjekk/tekst/{mdg,sp,sv,rodt}.txt`.

## 4. desember 2026, ca. kl. 02.45: lokalt utkast i Pages CMS, og en utrulling som feilet hos Vercel

- **Pages CMS viser ikke alltid fila.** Har Gaute ulagrede endringer, lagrer Pages CMS dem som «Local draft» i
  nettleseren (knappen «Draft» ved siden av «Save»). Da vises utkastet, ikke det som ligger i fila, selv etter at
  sida er lastet på nytt. «Last Pages CMS på nytt» hjelper altså ikke når det står «Draft». Da må han enten lime
  inn endringen selv og lagre, eller velge «Discard» (som kaster det han ikke har lagret). Lagrer han utkastet,
  overskrives det Claude har endret i samme fil. Spør derfor om han har noe ulagret før du endrer en fil han
  redigerer. Adressen til en side i CMS:
  `app.pagescms.org/github/gautery/valgogpolitikk-nettside/master/collection/sider/entry/content/sider/<fil>.md`.
- **Utrullingen av a746eca (Gautes lagring kl. 02.37) feilet hos Vercel** etter 20 sekunder: «Module not found» i
  `[next]/internal/font/google/inter_…module.css`. Byggmaskinen fikk ikke hentet skrifttypen Inter fra Google
  Fonts. Samme kode bygger feilfritt lokalt (`npm run build`). Løst ved å rulle ut på nytt med denne endringen.
  Skjer det igjen: vurder å legge skrifttypen i repoet (`next/font/local`) så bygget ikke er avhengig av nettet.
- Kommentaren: Gaute har lagt inn et avsnitt om moms på frukt, grønt og brukthandel og endret tittelen til
  «Avgiftspartiet MDG?». Meldt til ham, ikke rettet: «lavere klimabelønning» (MDG vil innføre den), «redusert
  moms» (MDG vil fjerne den), og «04. november 2026» i linja over tittelen.

## 4. desember 2026: MDG-sida, kommentaren og ny forside publisert

- **Publisert samtidig:** `/statsbudsjett/partiene/avtalen/mdg` («Hva sa MDG nei til?»), `/kommentar-mdg`
  («Avgiftspartiet MDG?») og ny topp på forsida (variant A: grønt MDG-felt øverst, budsjettavtalen som lavt rosa
  felt under). Gaute ga klarsignal i chatten.
- **Eget flagg:** `UTKAST.mdg = false` i `src/lib/utkast.ts`. `UTKAST.partibudsjett` er fortsatt `true` og gjelder
  nå bare parti for parti, lønnsmottaker og budsjettomaten. Hovedsida om avtalen lenker til MDG-sida (`visMdg`),
  men fortsatt ikke til oversikten over partibudsjettene.
- **Forsida:** de to `hovedsak`-klossene fra utkastet står øverst i `content/forside.md`. Den gamle hovedsaken
  (Gautes tre avsnitt om avtalen og smakebiten av tavla) er tatt ut av forsida. Teksten finnes fortsatt i ingressen
  på sida om avtalen og i git-historikken. `content/sider/forside-utkast.md` er slettet.
- **Fortsatt Claudes plassholdere på forsida:** teksten under MDG-tittelen (bare PC), setningen i det rosa feltet,
  og valget av de seks sakene i smakebiten.
- **Rettet i kommentaren (meldt til Gaute):** «04. november» → «04. desember», «fasinerende» → «fascinerende»,
  «så er det er nødvendig» → «så er det nødvendig», «sitt alternative budsjettet» → «sitt alternative budsjett».
- **Åpent på MDG-sida:** kilden «MDGs alternative statsbudsjett for 2027» mangler lenke (fant ingen offentlig
  adresse 4.12), MDG-kolonnen er bare kontrollert av Claude, og tittel/ingress må oppdateres etter voteringen
  mandag 7. desember.

## 4. desember 2026, ca. kl. 03.30: «Det viktigste» på MDG-sida, to punkter skrevet om med Gaute

- Punkt 1 «Størst avstand på drivstoff.» nevner ikke lenger klimabelønningen (bygd på Gautes formulering).
- Nytt punkt 2 «Ingen klimabelønning.» (Gautes utkast, fylt ut av Claude og godkjent av Gaute). Gaute ville ikke
  ha med sluttsetningen «Avtalen har ingen klimabelønning.» Ikke legg den inn igjen.

## 6. desember 2026, kl. 13.55: utkast til kommentaren «FrP skuffer sine egne», og ny kloss «banner»

- **Ny side `content/sider/kommentar-frp.md`**, `utkast: true`, adresse `/kommentar-frp`. Teksten er Gautes egen, limt inn
  uendret. Claude har bare fylt ut der det sto «??»: sitatet «avvikle formuesskatten» (FrPs program 2025–2029),
  «18,1 av 19,8 milliarder» (bompenger med og uten FrPs kutt på 1,7 mrd.), «rundt 140 millioner i året» (989 mill.
  på utvalg okt. 2017–sept. 2024, Støres svar til Listhaug) og «kanskje 70 millioner» (Claudes antakelse: halvparten
  av utvalgene kuttes). Siden har ingen ingress og ingen knapp. Beskrivelsen for søkemotorer er Claudes.
- **Meldt til Gaute, IKKE rettet:** «0,2%/0,1%» skal være prosentpoeng; «litt over 10 milliarder» (forliket er 13,35,
  han har før brukt 10,8); «Norges største parti» gjelder målingene; «cirka 90 milliarder» inkluderer dokumentavgift
  og toll som programmet vil fjerne «på sikt» (uten dem ca. 70); «krigsretorikk»; «kanskje mesteparten» om
  bomstasjonene. Ikke bekreftet: at FrP bare nevnte offentlige utvalg til DN, og at Jacobsen tok «et par telefoner».
  Skrivefeil er heller ikke rettet («immune», «lengre», «spør de»).
- **Ny kloss `banner`** (`src/lib/klosser.ts`, `Klosser.tsx`, Pages CMS): smal svart stripe med rosa merkelapp,
  tittel og pil. Felt: `merke` (tom gir «Kommentar»), `tittel` (tom gir tittelen på siden lenken peker på) og `lenke`.
  Samme regel som tilknyttet sak i hovedsaken: skjules så lenge siden den peker på er utkast. Umami: `forside-banner`.
- **Forsida:** `- type: banner` med `lenke: /kommentar-frp` står øverst i `content/forside.md`. Den vises IKKE nå.
  Den kommer av seg selv når kommentaren får `utkast: false` (bryteren «Utkast» i Pages CMS). Gaute har ikke sagt
  «publiser». Spør før noe publiseres.
- Karusellen «FrP skuffer sine egne» (Figma `O76dyuoPJDdbqqSrMGyX24`) viser på siste slide til valgogpolitikk.no for
  «liste over flere løfter» og kommentaren. Kommentaren har foreløpig ingen slik liste.

## 6. desember 2026, kl. 14.29: banneret i FrPs blå, og liste over løfter nederst i kommentaren

- **Banneret:** nytt felt `farge` på klossen `banner` (`svart` eller `frp`, også i Pages CMS). `frp` gir `--color-frp: #004f80`
  (lest av forsiden på FrPs alternative statsbudsjett for 2027, hvit tekst oppå har kontrast 8,6) og hvit merkelapp i
  stedet for rosa. Banneret på forsida har `farge: frp`. Gaute ba om FrPs farge i stedet for svart. Det er fortsatt
  skjult til kommentaren publiseres.
- **Lista i `/kommentar-frp`:** ny tekstkloss nederst, «Løfter som ikke kom med i FrPs alternative budsjett», bestilt av
  Gaute fordi siste slide i karusellen viser til en slik liste. **Teksten er Claudes, ikke Gautes.** Åtte løfter med
  ordlyd fra programmet, beløp og kilde per linje, sum rundt 90 mrd. (rundt 70 uten dokumentavgift og toll), pluss
  bompengegjelda på 72 mrd. som engangsbeløp.
- **Egne utregninger i lista:** avkorting ca. 6 mrd. (FrPs 2023-budsjett: halvering fra 1. juli = 1,5 mrd.), resten av
  grunnrenteskatten på havbruk ca. 1,8 mrd. (FrP: 25 → 15 prosent = 1,2 mrd.) og summen. Formuesskatten er satt til
  rundt 36 mrd. (Prop. 1 LS har 36,6 i en tabell, uklart for hvilket år). Bompenger: 19,8 mrd. er regjeringens siste
  anslag ifølge Nettavisen 26.11., statsbudsjettet i oktober hadde 19,44.
- Kommentaren er fortsatt `utkast: true`. Gautes egen tekst er ikke rørt.

## 6. desember 2026, kl. 16.28: linjer satt opp mot hverandre og større sumlinje i kommentaren om FrP

- Gaute har redigert `/kommentar-frp` selv i Pages CMS (ingress i toppen, kortere liste uten kilder, ferjer «ca. 2 mrd.»).
  Det er hans versjon som gjelder. Ikke legg kildene tilbake uten å spørre.
- **Linjer mot hverandre øverst:** de fire setningene i første avsnitt står nå som to avsnitt med ett linjeskift i hvert
  (løfte, så faktisk forslag). Ordlyden er uendret. Linjeskiftet er skrevet som `\` foran linjeskift i markdown. Pages CMS
  kan skrive det om til to mellomrom ved neste lagring. Begge gir `<br>`.
- **Regel i `KommentarSide.tsx`:** første avsnitt er stort som før. Har både første og andre avsnitt linjeskift, får det
  andre samme størrelse (`p:first-child:has(br)+p:has(br)`). De publiserte kommentarene er uendret.
- **Større sumlinje:** et avsnitt der hele teksten er i fet skrift, merkes `data-hel-uthevet` i `Markdown` (`Avsnitt` og
  `Sterk` i `Klosser.tsx`). Kommentarsidene viser slike avsnitt i 23 px. Andre maler bruker ikke merket. Gaute kan altså
  løfte fram en setning ved å sette hele avsnittet i fet skrift i Pages CMS.

## 6. desember 2026, kl. 16.42: rettelser i kommentaren om FrP, bestilt av Gaute

- Skrivefeil: «Dagens Næringslivs», «hovedsakelig», «lenger», «spør dem». **«immune» skal stå** (Gaute sa uttrykkelig nei).
- «0,2%» og «0,1%» er endret til prosentpoeng.
- «ikke er nevnt i» er endret til «ikke er finansiert i» i brødteksten (cirka 90 milliarder) og i sumlinja. I punktene i
  lista står «Ikke nevnt i budsjettet» fortsatt, der det er riktig.
- Kildelinje nederst i lista med de fem viktigste: FrPs program, FrPs alternative budsjett, Prop. 1 S, Finansdepartementets
  svar (Dok. 15:819) og SSB om eiendomsskatt. Ikke med: Nettavisen (19,8 mrd. i bompenger) og ferjesvaret (spm. 2770).
- Ikke endret, fordi Gaute ikke ba om det: sitatet «Bompenger er landeveisrøveri» (innlegget sier «Det er landeveisrøveri»).

## 7. desember 2026, ca. kl. 13.50: MDG ble med på avtalen, «Nytt 7. desember» på MDG-sida

- **Hva som skjedde:** Ap, Sp, SV, Rødt og MDG ble enige om morgenen 7. desember. Gaute la ved dokumentet
  «Budsjettavtale med alle fem partiene» (16 sider, bilde-PDF med sidene rotert 90 grader, uten tekstlag). Det er
  lest med OCR (engelsk språkpakke, så æ/ø/å er feil) til `/tmp/sjekk/tekst/avtale5.txt`. Side 1, 4, 5, 11, 12 og 13
  er sett på som bilde. Offentlig lenke til dokumentet mangler.
- **Innholdet:** avtaleteksten er uendret, med MDG som femte underskriver. Åtte nye verbaler/merknader (iskanten ved
  0,5 prosent, Enova 3 mrd. til tungtransport og anleggsmaskiner, ekspertutvalg og teknisk beregningsutvalg for
  utslipp, mål for CO2-pris på sokkelen til 2035, Grønn bok, Bionova). Samlet størrelse 13 350 → 18 054 mill.
  Hele økningen er engangspenger på 2026-budsjettet. 2027-tabellen er lik finansinnstillingen. Dieselkuttet og
  CO2-avgiften for fiskeflåten er uendret.
- **MDG-sida (bestilt av Gaute):** nytt tema `Nytt 7. desember` (`NYTT` i `mdg-felles.tsx`), først i lista, med
  grønn overskrift (`bg-mdg`), lysegrønne rader (`#edf5e4`) og en forklaring fra `saker.nyttTekst` (redigerbar i
  Pages CMS). Fem saker: «Enova: industri og tungtransport» (flyttet dit, nå 4,1 mrd. og «ligger i avtalen»),
  «Iskanten» (delvis), «Klimainvesteringsfondet», «Utslippskutt i 2027» og «CO2-pris på sokkelen» (liten grad).
  Sida har 47 saker. `SakBlar` har fått `gruppeKlasse` og `gruppeTekst`.
- **MDG-kolonnen i to av de nye sakene bygger på nyhetssaker** (E24 og NRK om kravene i forhandlingene), ikke på
  MDGs alternative budsjett. Det står i metodeteksten. Merkene på «Iskanten», «Utslippskutt i 2027» og «CO2-pris på
  sokkelen» er skjønn.
- **Rettet fordi det ikke lenger stemte:** ingressen på MDG-sida (også «regjerings» → «regjeringens»),
  beskrivelsen for søkemotorer, tre setninger i «Det viktigste» på MDG-sida, «Oljeleting» (peker til Iskanten),
  «Bistand» (600 mill., «liten grad»), avsnittet «Uten MDG har avtalen ikke flertall …» i ingressen på sida om
  avtalen, teksten ved nyhetsbrevet, og teksten i det grønne feltet på forsida. Smakebiten på forsida viser nå
  Iskanten og Enova i stedet for Oljeleting og Posten på døra.
- **IKKE gjort, venter på Gaute:** sida om budsjettavtalen (Sp, SV, Rødt) bruker fortsatt tallene fra 25.11
  (Enova 1,85 mrd., bistand 250 mill., landbruk 100 mill., «13,4 mrd. med engangspengene»). Den må oppdateres
  med 7.12-tallene (18,1 mrd.). Tittelen «Hva sa MDG nei til?» er ikke endret. Stortingets votering er ikke bekreftet.

## 7. desember 2026, ca. kl. 13.50: MDG-sida heter «Hva fikk MDG gjennomslag for?»

- Gaute valgte tittelen (hans utkast var «Hva fikk MDG gjennomslag for, og ikke? (oppdatert etter ny
  budsjettenighet)», og han valgte den korte varianten blant fire forslag). Endret i `content/budsjettavtalen-mdg.yml`,
  lenketeksten på sida om avtalen (`topp.mdgLenketekst`), sidetittelen for søkemotorer og kildetabellen. Forsida
  henter tittelen automatisk.
- Nytt felt `topp.overlinje` på MDG-sida («Oppdatert etter ny budsjettenighet 7. desember»), redigerbart i Pages
  CMS, vises som liten hvit linje over tittelen. Forsidas linje over tittelen er ikke endret.

## 7. desember 2026, ca. kl. 13.55: forsida sier at MDG-saken er oppdatert

- Gaute ba om at det også står på forsida at sida er oppdatert etter budsjettenigheten. Linja over tittelen i det
  grønne feltet (`overlinje` i den første `hovedsak`-klossen i `content/forside.md`) er endret fra «Norsk politikk
  med tall og kilder» til «Oppdatert etter ny budsjettenighet 7. desember». Bytt tilbake når saken ikke er ny lenger.

## 7. desember 2026, ca. kl. 14.00: «Utslippene skal regnes på» som egen sak på MDG-sida

- Gaute ba om at det som handler om å regne nøyere på utslippene, står i en egen sak og tas ut av andre saker der
  det ikke er nødvendig. Saken «Utslippskutt i 2027» er gjort om til «Utslippene skal regnes på» (ekspertutvalget,
  teknisk beregningsutvalg, Grønn bok og Bionova-modellen). Setningen «CO2-avgiften øker ikke, og dieselkuttet
  står» er tatt ut derfra, fordi det står i «Bensin og diesel» og i «Det viktigste». Ingen andre saker nevnte
  beregningene. Fortsatt 47 saker.

## 7. desember 2026, ca. kl. 14.10: nytt merke «nytt tiltak» på MDG-sida

- Gaute mente «Utslippene skal regnes på» ikke bør merkes «liten grad», men som et helt nytt tiltak. Nytt merke
  `nytt tiltak` («Nytt tiltak i avtalen», grønn rute med pluss) i `mdg-felles.tsx`, `.pages.yml` og `lag_mdg.py`.
  Brukes foreløpig bare på den saken. Metodeteksten har fått én setning om merket.
- Bakgrunn: «liten grad» var Claudes skjønn, målt mot MDGs krav om utslippskutt i 2027. Saken sto ikke i MDGs
  alternative budsjett, så sammenligningen var svak.
- Gaute er spurt om «Iskanten» (delvis) og «CO2-pris på sokkelen» (liten grad) skal ha samme merke. De er også
  satt på skjønn. Ikke endret.
- Nytt valg i en nedtrekksliste: Gaute må laste Pages CMS på nytt før han lagrer MDG-fila.

## 7. desember 2026, ca. kl. 14.45: ny kommentar «Fornuftige grep for klima i ny budsjettavtale» (utkast)

- Ny side `content/sider/kommentar-mdg-enighet.md` (`/kommentar-mdg-enighet`) med Gautes tekst, `utkast: true`.
  Utkastet vises ikke i nettstedskartet og er merket som utkast. Sett `utkast: false` når den skal ut.
- Teksten er hans egen og er ikke endret, bortsett fra én tydelig skrivefeil: «CO»-avgiften» er rettet til
  «CO2-avgiften».
- Ikke rettet, spurt om: «og at ??grønn bok» (uferdig setning), «holdes på å trappe ned» (trolig «holder på å»)
  og «som i tur kan gi» (trolig «som igjen» eller «i sin tur»).
- Ikke lagt til: knapp til MDG-sida, lenke fra forsida eller fra MDG-sida.

## 7. desember 2026, ca. kl. 15.10: banner på forsida til kommentaren om budsjettenigheten

- Gaute ba om et ekstra banner over FrP-banneret. Nytt `banner` først i `content/forside.md`: svart med rosa merkelapp,
  `tittel` satt for hånd til «Avtale mellom MDG og de andre: fornuftige men forsiktige grep for klima» (Gaute skrev
  «forsikte», rettet), `lenke: /kommentar-mdg-enighet`. FrP-banneret er uendret.
- Banneret vises ikke så lenge kommentarsida er utkast (`utkast: true`). Det kommer av seg selv når Gaute slår av
  «Utkast» i Pages CMS. Testet lokalt med utkast av (ikke pushet): to banner, ingen sidelengs rulling ved 390/320/1280.

## 7. desember 2026, ca. kl. 15.15: rettinger i kommentaren «Fornuftige grep for klima i ny budsjettavtale» (fortsatt utkast)

- På Gautes bestilling i `content/sider/kommentar-mdg-enighet.md`: «og det er i store deler av området» → «og det er også i
  områder som ligger innenfor den nye iskantsonen», med hans nye setning om SVs midlertidige seiere og TFO-områder;
  «løper ut med Støre-regjeringen» → «løper ut med stortingsperioden i 2029»; «i tur» → «i sin tur»; «ble enig» →
  «ble enige»; «med første øyekast» → «ved første øyekast». Utkastet er ikke publisert.
- Faktasjekk av setningen om SV: SV fikk stoppet *nummererte* konsesjonsrunder (26. runde utsatt ut 2025, i
  statsbudsjettet for 2023), og fikk i revidert 2022 tre blokker ved iskanten tatt ut av en TFO-runde. TFO-rundene
  fortsatte. Setningen sier «stoppet videre utlysning av TFO-områder», og det stemmer ikke. Gaute er varslet og har
  fått et forslag til ny formulering; teksten er ikke endret.

## 7. desember 2026, ca. kl. 15.25: kommentaren «Fornuftige grep for klima i ny budsjettavtale» er publisert

- `utkast: false` i `content/sider/kommentar-mdg-enighet.md` (Gaute sa ja). Lenke til Hilde Øvrebekks kommentar i
  Stavanger Aftenblad lagt rundt «Hilde Øvrebekk i Stavanger Aftenblad». Bannerne på forsida (denne og FrP) vises nå.
- Teksten er ellers Gautes egen. Setningen om SVs seiere er fjernet av ham etter faktasjekken.

## 7. desember 2026, ca. kl. 15.40: ny tittel på kommentaren om MDGs alternative budsjett

- Gaute syntes «Avgiftspartiet MDG?» ga et skjevt inntrykk og valgte forslag 2: «Avgifter som klimapolitikk: her er de
  rødgrønne uenige». Endret `tittel` og toppfeltets `tittel` i `content/sider/kommentar-mdg.md`. Adressen
  `/kommentar-mdg` er beholdt. Forsida og MDG-sida henter tittelen derfra. Teksten er ikke endret.
- Eldre dagboknotater over bruker fortsatt den gamle tittelen, og er ikke endret.

## 7. desember 2026, ca. kl. 21.30: ny layout på kommentaren «FrP skuffer sine egne»

- To nye byggeklosser som bare virker på kommentarsider (`passerSomKommentar` i `src/components/KommentarSide.tsx` godtar dem nå):
  `motstilling` (lovnad i hvitt, budsjett i svart under) og `loftetabell` (løfter sortert etter `mrd`, søyle, kolonnene
  «Programmet sier» og «FrPs budsjett»; på mobil står hver rad som et kort). Typer i `src/lib/klosser.ts`, felt i `.pages.yml`.
- `content/sider/kommentar-frp.md`: de to første avsnittene (lovnad/budsjett) er flyttet til en `motstilling`-kloss, og
  punktlista nederst er blitt en `loftetabell`. Ordene er Gautes. Endret: setningene i lista er delt mellom kolonnene
  «Programmet sier» og «FrPs budsjett», og «mrd.» er lagt til der enheten manglet («kutter 11,5», «kutter 1,7 totalt»).
  «Gratis ferjer» har ingen setning om budsjettet i originalen og viser derfor «–». Tallet «cirka 90 milliarder» i
  brødteksten lenker til lista (`#lofter`).
- Ikke gjort: tallboks øverst. `mrd`-feltet (tall) styrer sortering og søylelengde; «Kostnad slik den vises» er det som
  står i teksten.

## 7. desember 2026, ca. kl. 21.45: ryddigere motstilling og uten søyler i løftelista

- `motstilling` er nå ett lyst panel (`bg-surface`) i stedet for svarte bokser. Hver sak har et kort navn (`navn`, nytt felt:
  «Formuesskatten», «Bompengene»), en «Lovet»-linje og en «Budsjettet»-linje med fast tekststørrelse. De lange etikettene
  (`lovetEtikett`, `budsjettEtikett`) er flyttet til liten grå kildelinje under hver. Sakene står side om side fra `md`.
  «Lovet» og «Budsjettet» er faste ord i koden, ikke felt.
- Søylene i `loftetabell` er fjernet. `mrd` brukes bare til sortering.

## 7. desember 2026, ca. kl. 21.55: lenke under ingressen på kommentaren om FrP

- Nye valgfrie felt på `toppfelt` (bare brukt av kommentaroppsettet): `hoppTekst` og `hoppLenke`. Vises som en omrammet lenke
  med pil ned mellom ingressen og «Del»-knappen (`KommentarSide.tsx`). På `/kommentar-frp`: tekst «Trykk her for å gå til FrPs
  løfter på 90 milliarder, som de ikke prioriterer i sitt eget budsjett.» (Gautes ord), `hoppLenke: '#lofter'`.
- Samme dag, tidligere: Vercel-utrullingen av forrige endring feilet én gang, og en tom commit utløste ny bygging som gikk bra.

## 7. desember 2026, ca. kl. 21.45: budsjettavtalen (hovedsida) oppdatert med avtalen 7. desember og MDG

Gaute ba om at sida «Avtalen» skulle få med de samme sakene som MDG-sida og ikke motsi seg selv. Tolket som fempartiavtalen med MDG.
- **MDG er egen kolonne** i tavla (`REKKEFOLGE` og `KOLONNER` i `avtale-felles.tsx`, 34 px per kolonne, testet ved 320, 390 og 1280).
  Ny utfallsverdi `nytt tiltak` (grønt pluss-merke, bare brukt for MDG) i `Utfall`, `Merke`, `Tegnforklaring`, `vinner()` og kortet.
  MDG-merkene på de gamle sakene er hentet fra MDG-sida (`ligger i avtalen`=fikk det, `delvis`=fikk noe, `liten grad`=fikk lite,
  `ikke i avtalen`=fikk ikke, `motsatt vei`=ville ikke prioritere).
- **Fire nye saker:** Iskanten, CO2-pris på sokkelen, Utslippene skal regnes på, Klimainvesteringsfondet. Enova er ikke ny sak,
  men oppdatert (4,1 mrd.: 1,1 industri + 3 tungtransport/anleggsmaskiner). Nye celler for Sp/SV/Rødt: Iskanten SV fikk lite
  (vurdering), CO2-pris SV og Rødt fikk lite (200 mot 1 130 og 900), Klimainvesteringsfondet Sp fikk det (2 000 mot 1 600).
- **Utfall som ble regnet om:** Enova SV 62 → 70 prosent (fikk noe), Rødt 25 → 37,5 prosent (lite → noe); Investeringer i landbruket
  Sp fikk det (300 mot 200); Sykehusene Sp og SV fikk det (1 000 + 700 engangsbevilgning); Kommunene og Bistand oppdatert (utfall uendret).
  Skogvern og natur, Bolig og Bostøtte: MDG regnet som egen celle (Bolig uten bostøtte, som står for seg).
- **MDG-sida:** Enova endret fra «ligger i avtalen» til «delvis» (1 850 av 2 750 = 67 prosent), fordi avtalen ikke teller mer enn kravet
  til hvert formål. Samme regel som resten av kildetabellen. `kilder_mdg.py` ANDEL er rettet.
- **Tekster:** `topp.ingress` (fem partier, 18,1 mrd. med engangspenger; 10,8 uendret), `oppdatert: 2026-12-07`, `metode`, `kilder`
  (7. desember-avtalen og MDGs budsjett, uten lenke), forsidefeltet, meta-beskrivelsen i `avtalen/page.tsx`.
- **Kontroll:** `lag.py` (nå med MDG som parti, `avtale5.txt` som kilde): 44 saker, 129 krav, sitater 291/291. `lag_mdg.py`: 47 saker, 191/191.
- Ikke lagt inn (ikke bedt om): engangslinjene idrett 100, til fordeling 300, ungdom og fritid 50, krisesenter 5, Caritas 5.

## 7. desember 2026, ca. kl. 22.00: lista på avtale-sida sortert etter tema, som på MDG-sida

- Ny `tema` per sak i `content/budsjettavtalen.yml` (select i Pages CMS) og `saker.nyttTekst`. Temaene er de samme som på MDG-sida (`TEMAER` i `mdg-felles.tsx`) pluss «Andre saker». `sorterteAvtaleSaker()` i `src/lib/budsjettavtalen.ts` sorterer etter tema og beholder fil-rekkefølgen innenfor hvert tema. «Nytt 7. desember» (grønn overskrift) står først: Enova, Iskanten, Klimainvesteringsfondet, Utslippene skal regnes på, CO2-pris på sokkelen.
- Forsidens og kommentarenes smakebit bruker fortsatt `avtaleSaker` (fil-rekkefølge).
- Rettet i `.pages.yml` etter forrige endring: `parti` mangler ikke lenger MDG, `utfall` har `nytt tiltak`.

## 7. desember 2026, ca. kl. 22.10: Iskanten, MDG «fikk lite»

- MDG på Iskanten satt til «fikk lite» (hovedsida) og «liten grad» (MDG-sida), likt som SV. Gaute: SV og MDG kan ikke se ulike ut her.

## 7. desember 2026, ca. kl. 22.15: Klimainvesteringsfondet og CO2-pris på sokkelen

- Klimainvesteringsfondet: MDG satt til «fikk det» (2 000 mot 2 000, samme regnemåte som Sp). `kilder_mdg.py` ANDEL rettet.
- CO2-pris på sokkelen: MDG beholder «fikk lite» som vurdering, med forklaring på sida (200 mot 5 550 er under 5 prosent).

## 7. desember 2026, ca. kl. 22.55: merke for «fikk mer enn de ba om»

- Nytt valgfritt felt `mer` (boolean) på `krav` i `budsjettavtalen.yml`, bare sammen med `fikk det` (`lag.py` gir feil ellers). Merket er en full sirkel med ring rundt (`Merke` i `avtale-felles.tsx`), egen linje i tegnforklaringen, og «Fikk mer enn de ba om» i kortet. Regel: avtalen gir minst 10 prosent mer enn partiet krevde til samme formål.
- Satt på 11 celler: Månedskort (Rødt, SV), Sykehusene (SV, Rødt), CO2-avgift for fiskeflåten (Sp), Posten (SV), Bredbånd og nærbutikker (SV, Rødt), Rettshjelp (Sp), Klimainvesteringsfondet (Sp), Investeringer i landbruket (Sp). Andre «fikk det»-celler er gått gjennom for hånd og er like eller under kravet.
- Nytt checkbox-felt i `.pages.yml`.

## 7. desember 2026, ca. kl. 23.00: MDG på Sykehusene

- MDG lagt inn på Sykehusene: «fikk det» med `mer` (500 mill. til poliklinikk, genterapi, føde og barsel og psykisk helsevern, mot 1 700 i avtalen). Gaute valgte «fikk det med ringen». Ikke øremerket til MDGs formål, står i kildetabellen.

## 9. desember 2026, kveld: utkast til siden «FrP lovet å fjerne bompengene. Slik gikk det», og ny kloss «tabell»

Ligger på greina `utkast/frp-bompenger`, IKKE på `master`. Gaute har bedt om utkastet, men har ikke sett det.

- **Siden:** `content/sider/frp-bompenger.md`, adresse `/frp-bompenger`, `utkast: true`. Første side i en planlagt rekke
  med én side per tema om hva FrP lovet før 2013 og hva som skjedde i regjering. De andre temaene (eiendomsskatt,
  drivstoffavgifter, helseforetakene, underregulering av pensjon, byråkrati) er ikke bygd.
- **Teksten er Claudes utkast.** Gaute skriver om alt med egen stemme, særlig «Oppsummert».
- **Ny kloss `tabell`** (`src/components/klosser/Tabell.tsx`, `lesTabell` i `src/lib/klosser.ts`, blokk i `.pages.yml`).
  Tabellen skrives som tekst: én rad per linje, `|` mellom kolonnene, første linje er overskriftene. En linje som
  begynner med `*` utheves. Kolonner med bare tall høyrestilles. Feltet «Rader som vises først» gir knappen
  «Vis hele tabellen». En tabell uten overskrift, med samme bakgrunn som seksjonen over, henger sammen med den
  (ingen strek, mindre luft). Det samme gjelder tekst uten overskrift rett etter en tabell.
- **Datawrapper:** `qf9rL` (bompenger per år 2013–2025, kopi av `Xplnc`) og `gXWnU` (bomstasjoner etter vedtak, kopi
  av `Oo9nN`). Begge er publisert. Deleknappene på `gXWnU` peker på `https://valgogpolitikk.no/frp-bompenger`. Endres
  adressen, må den rettes i Datawrapper (Layout).
- **Tallene:**
  - Bompenger og bomstasjoner per år: Autopass' årsrapporter 2015–2025, «sum bompengeinntekter». Andre kilder (NRK,
    Samferdselsdepartementet) regner med andre poster og gir andre tall. Ikke bland seriene.
  - 155 + 107 av 383 bomstasjoner: Claudes egen opptelling av tabell 51 i Autopass' årsrapport for 2025, satt opp mot
    proposisjonen bak hvert prosjekt. Alle 31 proposisjonene er kontrollert mot tittelen på stortinget.no.
  - 8 259 mill. kr i åtte prosjekter: passeringsinntekter 2025 fra årsrapportene til Fjellinjen (5 006) og Ferde.
    Summen for hele landet, 16 807 mill. kr, er tabell 24 hos Autopass. Vegamot, Vegfinans og Bompengeselskap Nord er
    ikke hentet, så tallet er et minstemål.
- **Ikke kontrollert ennå:** FrPs program for 2013–2017 er gjengitt etter NRK og Aftenposten, ikke lest i original.
  Hoksrud-sitatet er hentet fra søketreff hos Nettavisen, artikkelen lot seg ikke åpne. Postene i FrPs alternative
  budsjett for 2027 (1 300 + 240 + 160 mill. kr) er maskinlest fra PDF-en og bør sjekkes mot s. 31–32. Hvordan FrPs
  stortingsgruppe stemte i hver sak, er ikke undersøkt.

## 9. desember 2026, kveld: bompengesiden lagt på `master`, og utkast til siden om strømkablene

- **Bompengesiden** (`/frp-bompenger`) ligger på `master` som utkast etter at Gaute sa ja. Den er skjult for søkemotorer,
  nettstedskartet og forsiden.
- **Ny side:** `content/sider/frp-stromkabler.md`, adresse `/frp-stromkabler`, `utkast: true`. Ligger på greina
  `utkast/frp-stromkabler` til Gaute sier at den skal på `master`. Samme oppsett som bompengesiden. Teksten er
  Claudes utkast, Gaute skriver om med egen stemme.
- **Datawrapper:** `lr0Xv` (eksport av strøm per år 2013–2025, SSB 08307) og `TxQBu` (kraftpris for husholdninger
  2013–2025, SSB 09007). Begge er publisert. Rosa søyler er årene med de nye kablene (2021–2025).
- **Kildene som bærer siden:**
  - FrP i opposisjon: Innst. 390 L (2012–2013), avgitt 30. mai 2013, FrPs merknad om utenlandskabler. Lest i original.
  - Konsesjonene 13. oktober 2014: OEDs pressemelding (lest som søketreff, regjeringen.no lar seg ikke åpne herfra) og
    Teknisk Ukeblad samme dag.
  - Stemmetall er hentet fra Stortingets åpne data (data.stortinget.no). I voteringsresultatene betyr 1 ikke til
    stede, 2 for og 3 mot. Energiloven 18. oktober 2016: 56 mot 43, for stemte H, FrP, KrF og V. Tredje
    energimarkedspakke 22. mars 2018: 73 mot 23. NorthConnect 23. april 2020 og krafteksport 9. juni 2026: FrPs
    forslag falt.
  - Prisvirkning: Statnett, «Prisvirkning av NordLink og NSL», mars 2022 (ca. 10 prosent av prisen i Sør-Norge i 2021,
    3–4 øre i 2030 og 2040, og 5 euro per MWh i analysen fra 2013). Kapasitet: RME-rapport 3/2022.
- **Ikke kontrollert ennå:**
  - «Rundt 4 øre per kilowattime» er Claudes omregning av 5 euro per MWh med eurokursen i 2013.
  - FrPs program for 2013–2017 er ikke lest. Et tidligere notat sier at programmet støttet utenlandskabler. Merknaden
    fra mai 2013 er likevel FrPs egen tekst.
  - At FrP «signaliserte» nei til NorthConnect i desember 2019, bygger på Vedums spørsmål til statsråden og en
    kommentar i Teknisk Ukeblad, ikke på FrPs egne ord.
  - NHH-studien (to prosent) er gjengitt etter Teknisk Ukeblad. Studien selv er ikke lest.
  - Datoen for voteringen over FrPs forslag i 2025 (Dokument 8:63 S) er uklar i Stortingets data. Siden sier bare at
    forslagene ikke fikk flertall.
  - Kraftprisen i grafen er landsgjennomsnitt for husholdninger. Tall for Sør-Norge alene (Nord Pool) ville vist større
    utslag, men lot seg ikke hente herfra.

## 9. desember 2026, kveld: oversiktssiden «FrP: løfter og fasit», og ny kloss «saksliste»

- **Strømkabelsiden** (`/frp-stromkabler`) ligger på `master` som utkast etter at Gaute sa ja.
- **Ny side:** `content/sider/frp.md`, adresse `/frp`, `utkast: true`. Oversikt over FrP-sidene i fire deler, bestilt
  av Gaute: 1. FrPs alternative statsbudsjett, 2. Standpunkter som er lite kjent, 3. Hva FrP gjorde i regjering,
  4. Listhaugs skandaler. Introen og kommentaren til hver del er korte plassholdere som Gaute skriver selv.
- **Ny kloss `saksliste`** (type i `src/lib/klosser.ts`, tegnes i `Klosser.tsx`, blokk i `.pages.yml`): liten linje,
  overskrift, kommentar og en liste med saker. En sak uten lenke vises som «Kommer». En sak som peker på et utkast,
  vises bare mens oversiktssiden selv er utkast, og er da merket «Utkast».
- **Del 4 har ingen saker ennå.** Gaute nevnte sykehjem i Spania, Facebook-innlegget og avgangen i 2018, og saken om
  Terje Søviknes. Ingenting av dette er undersøkt. Særlig påstandene i den siste saken må kontrolleres mot kilder før
  noe skrives.

## 9. desember 2026, kveld: utkast til sidene om datasentre og byråkrati

- **Oversiktssiden** (`/frp`) ligger på `master` som utkast etter at Gaute sa ja. Del 2 lenker nå til datasentersiden,
  og del 3 til byråkratisiden.
- **Nye sider, begge `utkast: true`:** `content/sider/frp-datasentre.md` («Hva mener FrP om datasentre?») og
  `content/sider/frp-byrakrati.md` («Ble staten mindre med FrP i regjering?»). Teksten er Claudes utkast.
- **Datawrapper:** `BnAm0` (strømforbruk i næringen informasjon og kommunikasjon 2012–2025, SSB 14489, blå søyler er
  årene med lav elavgift for datasentre) og `C5lmZ` (årlig vekst i statlige årsverk per periode). Begge er publisert.
  Deleknappene på `C5lmZ` peker på `https://valgogpolitikk.no/frp-byrakrati`.
- **Datasentre, kildene som bærer siden:** finansministerens brev i vedlegget til Innst. 183 S (2025–2026) for
  historien om elavgiften, Siv Jensens svar til Stortinget i 2018, Stortingets referater 5. mars og 21. april 2026,
  og stemmetall fra data.stortinget.no (sak 105697 og 200022). Forliket 3. desember 2026 er gjengitt etter Teknisk
  Ukeblad. Voteringene fra desember lå ikke i Stortingets data da siden ble laget.
- **Datasentre, ikke kontrollert:** FrPs program er lest maskinelt i utdrag. Tallene 2,79 TWh og «halve køen hos
  Statnett» er fra Altinget. DN-saken 7. november 2026 der Rødt kritiserer FrP, lot seg ikke åpne, så det er ukjent
  hva FrP selv sa i høst. At forslaget 23. april (falt 20–82) gjaldt utredning av høyere elavgift, er lest ut av
  saken og ikke av forslagsteksten.
- **Byråkrati, kildene som bærer siden:** Stortingets utredningsseksjon (2023), tabell 1 og 2, kontrollert mot PDF-en.
  Dokument 8:42 S (2026–2027) er lest i original. Inndelingen av de ti forslagene i typer er Claudes egen.
- **Byråkrati, ikke kontrollert:** ABE-satsene og innsparingene er hentet fra faktadokumentet tidligere samme dag
  (Fafo og Finansdepartementet), ikke lest på nytt. Anslaget på 100–150 milliarder kroner er gjengitt etter iNyheter
  og står ikke i selve representantforslaget. FrPs program for 2013 er ikke lest, så siden bygger løftet på
  Sundvolden-plattformen.

## 9. desember 2026, kveld: byråkratisiden gjort om til en side om FrPs plan, og ny kloss «Liste som kan åpnes»

- Gaute syntes tallene for byråkratiet under regjeringen Solberg var vanskelige å forholde seg til og usikre. Siden
  `/frp-byrakrati` er derfor skrevet om. Den handler nå om FrPs ti forslag for en slankere stat (Dokument 8:42 S) og er
  flyttet fra del 3 til del 2 («Standpunkter som er lite kjent») på oversikten `/frp`. Ny tittel: «Hva vil FrP gjøre med
  byråkratiet?». Siden er fortsatt utkast.
- Oppbygging etter Gautes bestilling: ingress, plass til intro («Introen skrives her.»), «FrPs plan for
  avbyråkratisering er mer rapportering» med de ti forslagene, «Hvorfor FrPs plan ikke kommer til å fungere»,
  «Oppsummering» og kilder. Tekstene under de to siste overskriftene er Claudes utkast og skal leses av Gaute.
- Ny kloss `utdypingsliste` («Liste som kan åpnes») i `src/lib/klosser.ts`, `Klosser.tsx`, `.pages.yml` og
  kloss-katalogen. Hvert punkt er et vanlig `<details>`-element og åpnes uten skript. Feltene per punkt: tittel,
  merkelapp, forklaring, kommentar og uthev. Kommentaren vises under merket «I praksis» (kan endres i klossen).
  På et utkast vises en gul plassholder der kommentaren er tom. På en publisert side vises tomme kommentarer ikke.
- Forklaringen til hvert forslag er Claudes forkortelse av forslagsteksten. Feltet «Kommentar» er tomt i alle ti,
  og er Gautes plass til å skrive hva forslaget betyr i praksis.
- Den forrige versjonen, med DFØs justerte tall for departementer og direktorater og en seksjon om Fafos funn,
  ligger på grenen `utkast/frp-byrakrati-revidert` og ble aldri lagt på master. Grafen `C5lmZ` i Datawrapper brukes
  ikke lenger.
- Ikke kontrollert: Difi-notat 2016:4 er ikke lest i original. At nye oppgaver var hovedårsaken til veksten 2009–2015,
  er hentet fra Stortingets utredningsseksjon (2023). FrPs anslag på 100–150 milliarder er bare kjent via iNyheter.

## 9. desember 2026, kl. 19.30: kildelista på `/frp-byrakrati` ryddet etter Gautes redigering

- Gaute har skrevet om siden i Pages CMS (ny tittel, ingress, intro, kommentarer til alle ti forslagene og ny
  oppsummering). Claude har ikke endret teksten hans, bortsett fra å sette inn lenken som manglet i introen
  («ligger i sin helhet ute hos Stortinget») og fjerne en tom tekstkloss.
- Kuttet fra kildelista fordi teksten ikke lenger viser til dem: iNyheter (anslaget tilskrives nå DN) og
  DFØ-notat 2021:2 (setningen om departementer og direktorater er tatt ut).
- Lagt til fordi teksten viser til dem: DNs nyhetssak og DNs leder om forslaget, SSB tabell 14669 (drift av helse
  og justis) og Altingets oversikt over kostnader til offentlige utvalg.
- Ikke kontrollert: DN-sakene ligger bak betalingsmur og lot seg ikke hente. Det siden sier om DNs leder og om
  svarene til Tom Staahle («litt byråkratisk», «gøy», offentlige utvalg) bygger på Gautes lesning. Datoen på
  DN-lederen er ikke bekreftet. Påstanden om at konkurranseutsetting ikke gir lavere kostnader, og at virksomheter
  «til dels» alt får beholde gevinster, har ingen kilde.

## 9. desember 2026, kl. 19.45: rettelser i Gautes tekst på `/frp-byrakrati`, etter avtale med ham

- Gaute ba om at endringene ble gjort, men at språket hans beholdes. Endret: tallet på forslag som gir nye oppgaver
  er nå likt overalt (seks av ti, hvorav fire er rapportering), «anslaget» er blitt «ambisjonen» med tillegget om at
  FrP ikke har tallfestet kuttene (NTB), «privatisering» er blitt «konkurranseutsetting» med «forskningen spriker»,
  forslag 4 sier nå hva som alt er praksis (fem prosent av ubrukt driftsbevilgning kan overføres), og setningen om å
  «ansette flere byråkrater» sier nå at planen i praksis krever flere.
- De to avsnittene om DN-intervjuet og offentlige utvalg er flyttet fra oppsummeringen til et nytt punkt under
  «Hvorfor …»: «FrP innrømmer selv at det blir byråkratisk». Innledningen til forslagslista gjentar ikke lenger introen.
- Skrivefeil rettet. Fila er skrevet ut på nytt av skriptet, så YAML-formatet ser litt annerledes ut enn det Pages CMS
  lager. Innholdet er det samme, og Pages CMS skriver den om igjen ved neste lagring.
- Nye kilder: NTB i Nettavisen, den danske forskningsoversikten om utlisitering (VIVE, 2014) og
  bevilgningsreglementet § 5. Oversikten er bare lest i sammendrag, og gjelder tekniske områder.
- Fortsatt ikke kontrollert: det siden sier om DNs leder og om Staahles svar til DN.

## 9. desember 2026, kl. 20.30: bompengegrafen i faste kroner, med knapp for løpende kroner

- Gaute ønsket grafen over innkrevde bompenger i faste kroner, med en knapp for å bytte til løpende kroner.
- Ny graf i Datawrapper: `QYwri` (kopi av `qf9rL`, samme farger og tittel, tallene i faste 2025-kroner). Publisert,
  men bare synlig for dem som har lenken. `qf9rL` er uendret og viser løpende kroner.
- Omregningen: beløp × KPI 2025 / KPI i året. KPI er årsgjennomsnitt fra SSB tabell 03014 (2015=100):
  2013 95,9 · 2014 97,9 · 2015 100 · 2016 103,6 · 2017 105,5 · 2018 108,4 · 2019 110,8 · 2020 112,2 · 2021 116,1 ·
  2022 122,8 · 2023 129,6 · 2024 133,6 · 2025 137,7. I 2025-kroner blir 2013 11,53 mrd. og 2019 14,38 mrd.
  Realveksten 2013–2019 er 24,7 prosent, mot 44 prosent i løpende kroner.
- Ny mulighet i klossene «Tekst» og «Graf fra Datawrapper»: en graf nummer to med egen knappetekst. Da vises to
  knapper over grafen (`GrafMedValg.tsx`). Den første grafen vises først. Feltene heter `grafMerke`, `graf2`,
  `grafMerke2` og `grafBeskrivelse2` i tekstklossen, og `merke`, `lenke2`, `merke2` og `beskrivelse2` i grafklossen.
- På bompengesiden: faste kroner vises først, teksten nevner begge vekstratene, årstabellen har fått en kolonne i
  2025-kroner, og SSBs KPI-tabell er lagt til i kildelista. `content/sider/frp-bompenger.md` er endret direkte, så
  skriptet `lag_bompengeside.py` hos Claude er ikke lenger i takt med fila.

## 9. desember 2026, kl. 21.10: kildelista på `/frp-byrakrati` kuttet til tre, og faste kroner i parentes på bompengesiden

- Gaute ville ha kildelista på byråkratisiden ned til et minimum. Den har nå tre kilder: stortingsforslaget og DNs to
  saker. De åtte andre kildene som teksten bygger på, er gjort om til lenker i selve teksten, på ordene der påstanden
  står (NTB/Nettavisen, SSB tabell 14669, bevilgningsreglementet, Difi 2016, DFØ 2025, Fafo, FrPs alternative budsjett
  og Altinget). Den danske forskningsoversikten om utlisitering er tatt helt ut, fordi Gaute har skrevet om setningen
  om konkurranseutsetting til sin egen vurdering.
- Bompengesiden: beskrivelsen, ingressen og det første nøkkeltallet sier nå «3,5 milliarder kroner mer i året
  (2,8 milliarder i 2025-kroner)». Claude oppga først 2,9 milliarder i samtalen. Det var en avrundingsfeil: 14,38 − 11,53
  gir 2,85, men de urundede tallene gir 2,849, altså 2,8.

## 9. desember 2026, kl. 21.40: utkast til side om Altea-saken (`/frp-altea`), på egen gren

- Gaute ba om et utkast til en side om sykehjemsprosjektet i Altea under «Listhaugs skandaler» (del 4 på `/frp`).
  Siden ligger på grenen `utkast/frp-altea` og er ikke lagt på master. Gaute skal se den først, fordi den handler om
  en navngitt person.
- Hovedkilden er Kommunerevisjonens rapport 17/2010, lest i sammendrag, kronologi og kapittel 5–6. Faktisk.no er lest
  i sin helhet. NRK, Nettavisen og Aftenposten er bare lest i utdrag fra søketreff.
- Viktige forbehold som står på siden: Listhaug kjøpte ikke tomten (Faktisk.no kaller den påstanden misvisende),
  Kommunerevisjonen fant ikke bevis for «svarte penger» og avdekket ikke misligheter, og mistillitsforslaget falt.
  Siden har et eget avsnitt med Listhaugs svar.
- Ikke kontrollert: PwC-rapporten er bare kjent gjennom Kommunerevisjonens gjengivelse. Om tomten er solgt etter 2019,
  er ikke undersøkt. Utfallet av den spanske straffesaken er ikke kjent. Stemmetallene for mistillitsforslaget
  er ikke funnet. Listhaug-sitatene fra Nettavisen er hentet fra søketreff.
- Andre saker fra byrådstiden som er funnet, men ikke skrevet om: Adecco-saken (2011), bydelsopprøret om
  sykehjemsplasser (2009), konflikten med politiet om Plata og St. Halvardshjemmet (2018). Påstanden om at Listhaug
  la ned sykehjemskjøkkenene, er avvist av Faktisk.no og skal ikke brukes.

## 9. desember 2026, kl. 22.00: Altea-siden skrevet om, fortsatt på grenen `utkast/frp-altea`

- Gaute ba om at rapporten ble lest nøyere, at artikkelen la vekt på Listhaugs feil, og at teksten ble skrevet mer i
  hans egen stil (direkte, med egne vurderinger). Ny tittel: «Listhaug la ned grunnsteinen. Sykehjemmet kom aldri».
- Lest i Kommunerevisjonens rapport 17/2010 denne gangen: hovedbudskap og hele sammendraget, kapittel 2 om ansvar og
  prosjektleder, kapittel 3 om informasjonen til bystyret (med utdrag fra spørretimen 23.04.2008 og høringen
  17.03.2010), kapittel 5–7 og kommentarene fra byrådsavdelingene. Vedleggene er ikke lest.
- Alle faktapåstandene i seksjonen «Feilene Listhaug må svare for» er hentet fra rapporten, bortsett fra årstallet for
  grunnsteinen (2006, fra Nina Baches innlegg i bystyret slik rapporten gjengir det) og spørsmålet i høringen om
  hvorfor prosjektet ikke ble stanset før (NRK). Vurderingene («dårlig dømmekraft», «en ganske spesiell måte å lese
  de ordene på») er skrevet i Gautes stemme og er hans å stå for.
- Siden har fortsatt egne seksjoner for det Listhaug ikke gjorde, det granskingene ikke fant, og svaret hennes.
- Ikke kontrollert: PwC-rapporten og internrevisjonens rapport (unntatt offentlighet) er ikke lest. Nettavisen-sakene
  fra 2009, 2010, 2019 og 2020 er bare lest i utdrag.

## 9. desember 2026: Altea-siden lagt ut som utkast

- Gaute sa ja til at `/frp-altea` legges på master som utkast (`utkast: true`), slik at han kan skrive den om i
  Pages CMS. Grenen `utkast/frp-altea` ble lagt oppå siste master og slått sammen.
- Konflikt i `content/sider/frp.md`: Gaute hadde skrevet sin egen innledning til Del 4 i Pages CMS. Hans tekst er
  beholdt uendret. Det eneste som er lagt til, er saken «Listhaug la ned grunnsteinen. Sykehjemmet kom aldri» i
  sakslista.
- Oversiktssiden `/frp` er fortsatt utkast.

## 9. desember 2026: utkast til side om First House-saken (`/frp-first-house`)

- Gaute ba om en nøye undersøkelse av First House-saken og deretter et kortere utkast. Siden lå først bare
  på grenen `utkast/frp-first-house`. Gaute sa ja samme kveld, og den ligger nå på master med `utkast: true` og i sakslista i Del 4 på `/frp`.
- Tittel: Gaute foreslo «Matlobbyisten som ble matminister». Utkastet bruker «Lobbyisten som ble matminister»,
  fordi det eneste dokumenterte matoppdraget er én vurdering for Rema 1000. De kjente kundene hennes er ellers
  kommuner, Ahus, NSB, idrettsforbundet og Travel Retail Norway. Tittelen er hans å bestemme.
- Laget med `/home/claude/skript/lag_firsthouse.py` (ligger utenfor repoet). Arbeidsnotater med tidslinje i
  `/home/claude/firsthouse/notater.md`.
- Lest i original: Sivilombudets uttalelse 2013/2751, NRK 25.10.2013 (Rema 1000), NRK desember 2017 (Jensen),
  skriftlig spørsmål fra Kaski med Sanners svar (9.1.2018), Stortingets votering om lobbyregister (april 2026) og
  debatten 14.4.2026.
- Ikke kontrollert: Dagbladets faktura-sak og kommentarer, DN-sakene (First Saus, Second House, kundene, taxfree),
  Aftenpostens leder, VG, Altinget, TV 2 og Minerva er bare lest i utdrag fra søk. Det gjelder blant annet tallet
  28,5 timer, «nærmere fem millioner», sitatet fra mai 2013 og taxfree-saken i 2019. Partilovnemndas
  tolkningsuttalelse (27.8.2025) er ikke lest. Det er ikke kontrollert når Listhaug gikk ut av sentralstyret, og
  heller ikke når pressesjefen gikk til First House.
- Vurderingene i teksten («Det burde hun vel ha skjønt selv», og hele oppsummeringen) er skrevet i Gautes stemme og
  er hans å stå for.
- Kildelista har tre kilder. Resten er lenket i teksten.

## 9. desember 2026: utkast til side om hva Erna Solberg sier om Listhaug (`/frp-solberg-om-listhaug`)

- Gaute ba om en kort sak bygget på avisenes gjengivelser av det Erna Solberg sier om Listhaug i boka «Mitt liv som
  Erna» (Kagge, 5. november 2026), med Solbergs poenger som hovedsak. Siden ligger foreløpig bare på grenen
  `utkast/frp-solberg-om-listhaug`, med `utkast: true`, og er lagt inn i sakslista i Del 4 på `/frp`.
- Tittel: Gaute foreslo «Erna Solberg var hennes sjef i 6 år: hva sier hun om Listhaug som politiker?». Utkastet
  sier fem år, fordi Listhaug var statsråd 16.10.2013–20.3.2018 og 3.5.2019–24.1.2020, til sammen fem år og to
  måneder. Tittelen er hans å bestemme.
- Laget med `/home/claude/skript/lag_solberg.py` (ligger utenfor repoet).
- Ikke kontrollert: Boka er ikke lest. NRK, TV 2, Nettavisen, Aftenposten, Dagbladet og BT er bare lest i utdrag fra
  søk (sidene lot seg ikke hente). Adresseavisens versjon av Aftenposten-saken og NTB-saken (via Radio Haugaland) er
  lest i sammendrag. Alle sitatene fra boka er altså annenhånds, og bør sjekkes mot boka før publisering.
- Sitatene er holdt korte, ett per avis. Lengre utdrag fra boka bør ikke limes inn.
- Vurderingene i «Hvorfor Solberg er verdt å høre på» og «Oppsummering» er skrevet i Gautes stemme og er hans å stå
  for. Spørsmålet om hvorfor Solberg beholdt Listhaug i fem år, er lagt inn som motvekt.

## 9. desember 2026: Listhaug-sakene flyttet ut av FrP-oversikten til egen side (`/listhaug`)

- Gaute sa ja til å legge Solberg-siden ut som utkast, og ombestemte seg om Del 4: Listhaug-sakene skal ikke stå på
  oversiktssiden `/frp`, fordi de er en type personangrep (relevant, men ikke rent politisk som de andre sakene).
  Han vil ha dem som en egen sak på en mindre viktig side.
- Del 4 er fjernet fra `content/sider/frp.md`. Setningen i introen er endret fra «delt i fire» til «delt i tre».
  Ingenting annet i fila er rørt.
- Ny side `content/sider/listhaug.md` (`utkast: true`): toppfelt med tittelen «Listhaugs skandaler» (Gautes overskrift
  fra Del 4), innledningen hans fra Del 4 flyttet ordrett til en tekstkloss, og en saksliste med de tre sakene:
  `/frp-altea`, `/frp-first-house` og `/frp-solberg-om-listhaug`. Beskrivelsen (metateksten) er ny og bygger på
  innledningen hans.
- Ingen sider lenker til `/listhaug` ennå. Den nås bare med adressen. Hvor den skal lenkes fra, er ikke avgjort.
- De tre sakene har fortsatt `frp-` i adressen. Det er ikke endret.
- Gaute vil fortsatt bli spurt før nye sider legges på master.

## 9. desember 2026: utkast til tre sider i Del 3 (pensjon, eiendomsskatt, drivstoffavgifter)

- Gaute ba om sakene om underregulering av pensjon, eiendomsskatten og drivstoffavgiftene. Han ba om en spissere
  tone enn i Listhaug-sakene: Sidene skal gjøre folk litt irriterte over at FrP ikke fulgte opp, og trenger ikke
  være balanserte. Tallene er likevel kontrollert, og der tallene er mindre entydige enn overskriften, står det i
  teksten (se drivstoff).
- Sidene lå først på grenen `utkast/frp-del3-tre-sider`. Gaute sa ja samme kveld, og de ligger nå på master med `utkast: true`: `/frp-pensjon`,
  `/frp-eiendomsskatt` og `/frp-drivstoffavgifter`. De tre oppføringene i Del 3 på `/frp` har fått lenke, tittel og
  tekst. «Helseforetakene» står fortsatt uten side.
- Laget med `/home/claude/skript/lag_del3.py` (utenfor repoet). Rådata i `/home/claude/del3/`.
- Pensjon: Realvekst i alderspensjon er fra Meld. St. 6 (2023–2024), tabell 7.1 (lest i utdrag fra søk).
  Samlet nedgang 2015–2018 på 3,8 prosent er egen utregning (0,996 × 0,982 × 0,991 × 0,992). Tallene gjelder
  pensjon over minstenivå, før skatt. Etter skatt gikk flere grupper i pluss i 2015 og 2017 (Faktisk.no), og det
  står ikke på siden. Innst. 37 S (2017–2018) og Innst. 95 S (2018–2019) er lest i sammendrag: FrP og Høyre så i
  2017 «ingen grunn til» å endre reglene, og FrP var ikke blant forslagsstillerne i 2018. Selve voteringen i 2018
  er ikke kontrollert, derfor står det «støttet ikke» og ikke «stemte mot». «Underreguleringen var aldri viktig nok
  til at partiet satte makt bak kravet» er en vurdering. Tallet 61 milliarder er FrPs eget, og perioden er ukjent.
- Eiendomsskatt: Alle tall er fra SSB tabell 14155, hentet med API. «Kommuner med skatt på bolig» er egen sum av
  kategoriene «hele kommunen» og «områder utbygd på byvis» (2013: 205, som NRK også oppgir, 2015: 250, som
  Aftenposten oppgir). Realvekst er regnet med KPI 95,9 (2013) og 110,8 (2019). Lovendringene (5 promille og
  30 prosent reduksjonsfaktor fra 2020, 4 promille fra 2021) er skrevet etter hukommelsen og bør sjekkes.
  «21 av 50» er VGs opptelling fra 2013, lest via FriFagbevegelse.
- Drivstoff: Satsene er fra Skatteetatens avgiftshistorie (PDF lastet ned og lest): veibruksavgift for svovelfritt
  drivstoff pluss CO2-avgift, per 1. januar. I faste kroner var bensinavgiften 14 øre lavere og dieselavgiften
  12 øre høyere i 2019 enn i 2013. Med 2020-satsene var bensin 49 øre lavere og diesel 3 øre lavere. Dette står
  i teksten under «Men prisveksten, da?». Overskriften gjelder løftet om én krone, som ikke ble innfridd.
  Løftet er hentet fra Innst. 2 S (2012–2013) (utdrag fra søk). E24, Aftenposten, Dagbladet og NTB er lest i utdrag.

## 9. desember 2026: saksforslag til Del 2

- Gaute ba om flere saker om kutt og upopulær politikk få kjenner til. FrPs alternative statsbudsjett for 2027 og
  partiprogrammet for 2025–2029 er gjennomgått, og forslagene ligger i `docs/frp-del2-saksforslag.md`. Ingen sider
  er laget.
- Begge dokumentene lot seg hente fra frp.no denne gangen, men bare som oppsummering. Beløp og sidetall må
  kontrolleres mot PDF-ene før noe publiseres. Sidetallene i programmet er usikre.

## 9. desember 2026: utkast til to sider i Del 2 (distriktene og fagforeningsfradraget)

- Gaute ba om saken om distriktene, med mer hvis det fantes, og saken om fagforeningsfradraget. Tonen er spiss, som i
  Del 3. Sidene lå først på grenen `utkast/frp-del2-to-sider`. Gaute sa ja samme kveld, og de ligger nå på master med `utkast: true`: `/frp-distriktene` og
  `/frp-fagforeningsfradraget`. Begge er lagt inn i sakslista i Del 2 på `/frp`.
- Laget med `/home/claude/skript/lag_del2.py` (utenfor repoet).
- Kildene er FrPs alternative statsbudsjett for 2027 og partiprogrammet for 2025–2029, begge lest gjennom et verktøy
  som oppsummerer. Alle beløp, sidetall og ordrette linjer må kontrolleres mot PDF-ene før publisering.
  Sidetallene i programmet er ikke brukt på sidene, fordi de er usikre.
- Distriktene: Nytt siden saksforslagene er pliktsystemet og leveringsplikten i fiskeriene, Finnmarkseiendommen,
  halvering av tilskudd til etablerere og bedrifter (−574), reiseliv (−90), klimaordningene i Landbrukets
  utviklingsfond (−469), mediestøtten (−320) og landsdelsmusikerne (−28). Raden «Fjerne ordningen med gjeldsslette»
  (−1 162) står under kutt i utdanning, uten forklaring. At det gjelder Lånekassens sletting av studielån, er en
  slutning. En annen post om gjeldsslette (−492, s. 65) gjelder internasjonal gjeldsslette under UD og er ikke brukt.
  Summen 7 308 millioner for de sju øverste postene er egen utregning. Seksjonen «Hva FrP gir i stedet» nevner
  fylkesveier (+1 500), fiskerihavner, Kystverket, drivstoffavgifter, CO2-avgiften for fiskeflåten og
  grunnrenteskatten på havbruk.
- Fagforeningsfradraget: 1 969 kroner er 22 prosent av 8 950 kroner, som er regjeringens forslag til maksfradrag i
  2027 (lest hos Sticos, ikke i proposisjonen). 3 850 kroner i 2013–2021 er fra Innst. 4 L (2022–2023). 5 800 kroner
  i skattelette for en gjennomsnittlig skattebetaler er FrPs eget tall (budsjettet s. 10). 11,5 milliarder i
  formuesskattekutt er samme tall som på `/kommentar-frp`. «Rundt to millioner» fagorganiserte og FrPs begrunnelse
  er fra et utdrag av en Dagbladet-sak fra 2024. Antall som faktisk får fradraget, er ikke funnet. Om fradraget for
  kontingent til arbeidsgiverforeninger også skal bort, er uklart, og står ikke på siden.
- Vurderinger skrevet i Gautes stemme: «Da er det grunn til å tro at færre blir det», «Det står ikke på
  valgplakatene», og avsnittet om hvem som får og hvem som mister i distriktene.

## 9. desember 2026: rettelse på siden om fagforeningsfradraget

- Første utkast sa at «en gjennomsnittlig skattebetaler» får 5 800 kroner i skattelette, slik FrP selv skriver.
  FrPs egen tabell (budsjettet s. 11) viser at 5 800 kroner bare gjelder dem som tjener over 705 000 kroner. Teksten
  bruker nå tabellen: 5 800 kroner over 705 000, og 4 400 kroner mellom 432 600 og 520 200.
- Tabellen på s. 11 gjelder bare inntektsskatten. Formuesskattekuttet er ikke med. Det er utgangspunktet for et
  mulig saksforslag om fordelingsprofilen.

## 9. desember 2026: utkast til side om fordelingsprofilen (`/frp-fordelingsprofil`)

- Gaute spurte om FrP selv har en tabell over hvem som får hva. Det har de: budsjettet s. 11, men bare for
  inntektsskatten. Siden ligger foreløpig bare på grenen `utkast/frp-fordelingsprofil`, med `utkast: true`, og er
  lagt inn i sakslista i Del 1 på `/frp`. Laget med `/home/claude/skript/lag_fordeling.py` (utenfor repoet).
- FrPs tabell og regneeksemplene (s. 16–21) er lest gjennom et verktøy som oppsummerer, og må kontrolleres mot
  PDF-en. De fire øverste inntektsgruppene i FrPs tabell er slått sammen, fordi alle får 5 800 kroner.
- Formuestabellen er egen utregning i skriptet: regjeringens forslag for 2027 (1,0 prosent over 1 990 000 kroner,
  1,1 prosent over 21,5 millioner) mot FrPs forslag (0,9 prosent over 3 millioner), for en enslig, regnet på
  skattepliktig formue. Satsene er bekreftet i utdrag fra regjeringens satstabell og Prop. 3 LS (2026–2027).
- 11,5 milliarder er 10 060 + 600 + 850 millioner (formuesskatt og boligverdsetting). Andelen på over en tredel er
  11 510 av 31 140 millioner i samlet skattelette.
- 690 000 som betaler formuesskatt, er Finansdepartementets anslag for 2026, lest i et Civita-notat.
- Den tredje tabellen er Finansdepartementets svar til Stortinget 27. august 2025 (Dokument 15, spørsmål 2955) om
  å fjerne formuesskatten på aksjer og næringseiendom, sammenlignet med 2025-regler. Det er ikke FrPs forslag for
  2027, og det står på siden. Tabellen er lest i sammendrag.
- Vurderinger i Gautes stemme: «Det sier noe om hvem budsjettet er skrevet for», og oppsummeringen.

## 9. desember 2026: notater om FrP og de uføre

- Gaute ba om en undersøkelse av hva FrP gjorde for uføre i regjering, hva partiet sier nå, hva som står i budsjettet,
  og hva partiet kan tas på. Notatene ligger i `docs/frp-ufore-notater.md`. Ingen side er laget.

## 10. desember 2026: de rikeste i skattelistene lagt inn på `/frp-fordelingsprofil` (fortsatt bare på grenen)

- Gaute ba om at siden også regner ut hva de rikeste i landet får, med tall fra de nye skattelistene. Ny seksjon
  «Hva de rikeste i landet får» med tabell over de seks høyeste formuene i skattelistene for 2025 (offentliggjort
  2. desember 2026). Det tredje nøkkeltallet er byttet fra «2 mill. kr» til «71 mill. kr» (Witzøe). Tittelen er
  ikke endret. Siden ligger fortsatt bare på grenen `utkast/frp-fordelingsprofil`, som nå er rebasert på master.
- Formuene er hentet fra NRKs tabell «Formuestoppen», lest i utdrag fra søk. NRK-siden, Finansavisen og sol.no lot
  seg ikke hente. Witzøe, Andresen-søstrene og Tangen er bekreftet i utdrag fra Dagbladet Børsen. Odd og Ole Robert
  Reitan står bare i NRK-utdraget. Tallene må kontrolleres mot skattelistene før publisering.
- Lettelsen er egen utregning i `lag_fordeling.py`: regjeringens satser for 2027 mot FrPs forslag, brukt på formuen
  fra 2025, for en enslig. For store formuer er lettelsen 0,2 prosent av formuen minus 14 400 kroner. FrPs kutt i
  verdsettingen av boliger er ikke med. Summen for de seks er 149,9 millioner kroner.
- «Like mye som 12 200 personer» er 70,9 millioner delt på 5 800 kroner. «Rundt 390 millioner» er Witzøes
  formuesskatt med regjeringens satser for 2027, regnet på formuen fra 2025. Det er ikke det han faktisk betalte.
- At Røkke står med null i formue, er lest i VGs toppliste i utdrag. At han flyttet til Sveits, er skrevet etter
  hukommelsen (2022).

## 10. desember 2026: `/frp-fordelingsprofil` lagt ut som utkast

- Gaute sa ja. Siden ligger nå på master med `utkast: true`, og er lenket fra Del 1 på `/frp`.
- Tittelen er byttet til «FrPs egen tabell stopper på 5 800 kroner. Witzøe får 71 millioner», både på siden og i
  sakslista på `/frp`. Jeg spurte om publisering og tittelbytte i samme spørsmål, og Gaute svarte «Ja, legg den ut».
  Den gamle tittelen var «… Milliardæren får 2 millioner».

## 10. desember 2026: utkast til spørsmålsside «Øker andelen uføre i Norge?» (`/oker-andelen-ufore`, bare på grenen)

- Gaute sa nei til å legge ut `/frp-ufore` («ikke så mye av interesse der»). Den ligger fortsatt bare på grenen
  `utkast/frp-ufore`. I stedet vil han ha sider bygget rundt spørsmål folk søker på, og kanskje en samleside med
  spørsmål og svar. Bakgrunnen er tråden «Populære søk i Norge», der uføretrygd var blant de mest søkte ordene.
- Rådet han fikk: én side per spørsmål, med beslektede spørsmål som underoverskrifter på samme side, og en samleside
  som lenker til dem. Samlesiden er ikke laget.
- Første side: `content/sider/oker-andelen-ufore.md`, `utkast: true`, på grenen `utkast/oker-andelen-ufore`. Laget
  med `/home/claude/skript/lag_uforeandel.py`. Ikke lenket fra noe sted. Overlinjen er «Spørsmål og svar».
- Tallene er hentet rett fra Navs tabeller med `/home/claude/ufore/hent_nav.py` (curl mot nav.no virker herfra) og
  ligger i `/home/claude/ufore/nav_serier.json`. Skriptet kontrollerer tallene på siden mot det som ble hentet.
  - Uføreytelser samlet (uførepensjon og tidsbegrenset uførestønad), per 31.12.: 1996 8,4, 2003 10,4, 2005 10,9,
    2009 11,1.
  - Uførepensjon/uføretrygd, per 31.12.: 2005 10,2, 2009 9,5, 2013 9,3, 2016 9,5, 2017 9,6, 2018 10,0, 2019 10,3,
    2020 10,4, 2021 10,5, 2022 10,5, 2023 10,4, 2024 10,5, 2025 10,5. September 2026: 10,6 (379 300 personer).
  - Aldersgrupper per 30. september 2017 og 2026 er fra Navs tabell «Andel av befolkningen. Kjønn og alder».
  - SSB tabell 11714 har 9,7 prosent i 2015 og 10,7 i 2025. SSB teller annerledes og er bare nevnt i noten.
- Forklaringene er fra Navs statistikknotat for 2025, statistikknotisen for september 2026 og Sigrid Landes artikkel
  i Arbeid og velferd 1/2023, alle lest gjennom et verktøy som oppsummerer. To tredeler (66 prosent) gjelder nye
  uføre under 30 år i 2015–2019. 10 400 unge uføre i 2013 er fra samme artikkel.
- Egne vurderinger på siden: «Ned i statistikken» om 2004–2013, «Men andelen er ikke rekordhøy» og at økningen
  2017–2020 «handler mye om reglene for AAP». Den første bygger på at den samlede serien steg til 11,1 prosent i
  2009 mens uførepensjonen falt. Nav har ikke en samlet serie etter 2009, fordi stønaden gikk inn i AAP i 2010.
- 150 milliarder kroner og 6,6 prosent er kap. 2655 post 70 i `public/data/statsbudsjett/2027-forslag.json`.
- Ikke gjort: graf i Datawrapper (tabellen står i stedet), AAP og uføretrygd sett under ett, sammenligning med
  andre land, og hva «flere jobber for ufaglærte» betyr i tall.

## 10. desember 2026: `/oker-andelen-ufore` skrevet om etter Gautes vurdering (fortsatt bare på grenen)

- Gaute mente svaret bør være nei: andelen har stått omtrent stille siden 2020. Deretter detaljene: perioden etter
  2010 med uføretrygd og AAP sammenlignet, og til slutt årene før 2010, med forbehold om at ordningene ikke kan
  sammenlignes direkte. Siden er bygget om slik. Første utkast svarte «ja» fordi det målte fra 2013.
- Nytt: AAP som andel av befolkningen per september 2010–2026, fra Navs regneark AAP320 (lastet ned til
  `/home/claude/ufore/aapdata/`, tallene ligger i `aap_andel_sept.json`). 2010 5,4, 2013 5,0, 2017 4,2, 2019 3,4,
  2021 3,8, 2023 4,2, 2026 4,7. Uføretrygd per september 2004–2017 er hentet fra Navs arkivtabeller
  (`nav_sept.json`).
- Summen av uføretrygd og AAP er egen utregning: 14,9 (2010), 14,3 (2013), 13,8 (2017), 13,6 (2019), 14,3 (2021),
  14,6 (2023) og 15,3 (2026). Den er omtrentlig. Nav oppgir AAP som andel av befolkningen 18–66 år og uføretrygd som
  andel av 18–67 år, og noen får begge ytelsene. Dette står i noten under tabellen. Aldersgrunnlaget for AAP er
  ikke kontrollert i Navs «Om statistikken».
- Egne vurderinger på siden: at økningen «handlet mer om at folk ble flyttet mellom ordninger, enn om at flere falt
  ut av arbeidslivet», at «folk ble flyttet fra en midlertidig ytelse til en varig», og at andelen i dag «ligger
  omtrent der den lå på begynnelsen av 2000-tallet» (10,4 prosent i 2003). «Erna Solbergs regjering» gjelder oktober
  2013 til oktober 2021. At firårsgrensen i AAP er fra 2010 (Stoltenberg-regjeringen) og innstrammingen fra 2018,
  står i teksten.
- Ikke gjort: graf i Datawrapper. Samlesiden for spørsmål og svar er ikke laget.

## 10. desember 2026: avsnittet om Navs artikkel om unge uføre rettet (`/oker-andelen-ufore`, grenen)

- Gaute spurte om Sigrid Landes artikkel (Arbeid og velferd 1/2023) var gjengitt godt nok. Artikkelen ble lest på
  nytt, med sidetall. Rettet i seksjonen «Hvorfor ble de flyttet?»:
  - 66 prosent gjelder økningen i gjennomsnittlig antall nye uføre under 30 år per år, 2015–2019 mot 2011–2013
    (fra 1 829 til 3 647, tabell 1 s. 151). Siden sa bare «fra 2015 til 2019».
  - Lagt til: 21 prosent var unge uten AAP (de fleste under 20 år), og årsaken der er usikker. 13 prosent var
    tidligere AAP-mottakere som ikke hadde nådd makstid. Det siste står ikke på siden.
  - Lagt til: veiledernes skifte fra arbeid til uføretrygd mot slutten av AAP-perioden (Ekelund 2022, s. 145), og
    forfatterens egen motforestilling om at veksten kan være en framskynding (s. 144).
  - «Færre jobber for dem uten utdanning» er byttet til «høyere krav til kompetanse i arbeidslivet», som er det
    artikkelen sier (s. 142). «På grunn av» er byttet til «Mest på grunn av», fordi diskusjonen (s. 156–157) er
    mer forsiktig enn sammendraget.
- Skjermbildene er ikke tatt på nytt etter denne rettelsen. Artikkelen er fortsatt lest gjennom et verktøy som
  oppsummerer, så sidetall og tall bør kontrolleres mot PDF-en.

## 10. desember 2026: graf i Datawrapper og `/oker-andelen-ufore` lagt ut som utkast

- Gaute sa ja til graf og til å legge siden ut som utkast. Siden ligger nå på master med `utkast: true`. Den er ikke
  lenket fra noe sted.
- **Datawrapper:** `oDO69`, kopi av `krafw` (linjediagrammet i leksjon 2). Tittel «Andelen uføre har stått omtrent
  stille siden 2020». To serier: «Uføretrygd» 1996–2026 (svart) og «Med tidsbegrenset stønad» 2003–2009 (grå).
  Navnene vises som forklaring over grafen, fordi de overlappet ved siden av linjene. Publisert, synlig for dem som
  har lenken. Deleknappene peker på `https://valgogpolitikk.no/oker-andelen-ufore`.
- Tallene i grafen er Navs tall per 31. desember, med to unntak som står i noten under grafen: 2026 er per
  september, og uførepensjon i 2004 (10,4) er per september, fordi desembertabellen for uførepensjon alene starter
  i 2005. Y-aksen starter på null.
- Grafen ligger i tekstklossen «Det korte svaret» (`graf` og `grafBeskrivelse`).

## 10. desember 2026: utkast til spørsmålsside «Hva bruker staten mest penger på?» (`/hva-bruker-staten-penger-pa`, bare på grenen)

- Gaute ba om en side med kakediagram over statsbudsjettet, med Nav-poenget (en tredel går gjennom Nav, men nesten
  halvparten er alderspensjon og bare 2 prosent er drift) og skillet mellom penger til folk og drift av tjenester.
  Han valgte den enkle versjonen: kakediagram fra Datawrapper, en liste som kan åpnes, og lenker til `/statsbudsjett`.
  En full versjon med kakestykker man kan trykke på og årsvelger er ikke laget. `/statsbudsjett` har alt det meste
  av dette, men er fortsatt utkast.
- Siden ligger på grenen `utkast/hva-bruker-staten-penger-pa` med `utkast: true`. Laget med
  `/home/claude/skript/lag_statenspenger.py`, som regner alle tall fra
  `public/data/statsbudsjett/2027-forslag.json`. Kjør skriptet på nytt med en ny datafil for å oppdatere tallene.
  Grafen må oppdateres for hånd i Datawrapper.
- Gaute lastet opp Finansdepartementets regneark for Gul bok 2027. Det er samme kilde som datafila på nettsiden:
  alle 1 158 utgiftspostene har samme beløp. Regnearket har i tillegg overføringen til oljefondet (568 mrd.), SDØE
  (35 mrd.) og 17 lånetransaksjoner (228 mrd.), som er holdt utenfor på nettsiden og på denne siden.
- **Inndelingen er Claudes egen**, ikke Finansdepartementets:
  - «Pensjon og trygd (Nav)», 811 mrd.: programområdene 28, 29 og 33 (folketrygden uten helsetjenester) pluss
    kapitlene 605 (Nav drift), 634 (arbeidsmarkedstiltak), 666 (AFP), 667 (supplerende stønad), 844 (kontantstøtte)
    og 845 (barnetrygd). Nav og regjeringen sier selv «om lag en tredel». Navs tall for folketrygden i 2025 er
    33,9 prosent.
  - Helse og sykehus: programområde 10 og 30. Kommuner og fylker: programområde 13. Forsvar 04, utdanning og
    forskning 07, samferdsel 21, politi og justis 06, bistand 03. Alt annet er resten.
  - «Stønader rett til folk», 776 mrd.: programområde 28, 29 og 33 pluss barnetrygd og kontantstøtte.
  - «Drift av tjenester», 1 023 mrd. (45 prosent): statens egne drifts­poster (post 01–29), alle overføringer til
    kommuner og fylker (post 60–69), helseforetakene (kap. 732) og universiteter og høyskoler (kap. 260).
- **Datawrapper:** `9HTwJ`, kakediagram, kopi av `gXWnU` med byttet graftype. Nav-stykket er rosa (`#cc0074`), resten
  gråtoner. Viser prosent. Stykket for kommuner og fylker heter «Kommuner» i grafen, fordi det lange navnet
  kolliderte med «Helse og sykehus» på mobil. Publisert, synlig for dem som har lenken. Deleknappene peker på
  `https://valgogpolitikk.no/hva-bruker-staten-penger-pa`.
- Ikke kontrollert: at Nav faktisk forvalter alle postene som er regnet med (AFP-tilskuddet og tiltakene er tatt
  med etter skjønn). Poenget om at størrelsen på offentlig sektor mot økonomien også teller overføringer, står uten
  tall. Tall fra SSB finnes i utkastet på grenen `offentlig-sektor-side` og bør sees sammen med denne siden.
- Tallene er regjeringens forslag, før budsjettavtalen.

## 10. desember 2026: `/hva-bruker-staten-penger-pa` lagt ut som utkast

- Gaute sa ja. Siden ligger nå på master med `utkast: true`. Den er ikke lenket fra noe sted, og samlesiden for
  spørsmål og svar er ikke laget.
- Kommentarfeltene i lista «Hva ligger i hvert kakestykke?» er tomme. Gaute kan fylle dem i Pages CMS.

## 10. desember 2026: ny kloss «Kort fortalt» og utkast til spørsmålsside om Finlands statsbudsjett (bare på grenen `utkast/finland`)

- Gaute ba om at de tidligere karusellene gjøres om til spørsmålssider, og at Finland-karusellen (29. juni 2026,
  85 000 visninger) kommer først. Han ba om at teksten skrives i hans språk, kort, med kildene han selv brukte.
- **Ny kloss `kortfortalt`** (Gautes idé): rosa boks rett under toppfeltet med det viktigste i to til fire punkter.
  Feltene er `overskrift` (tom gir «Kort fortalt») og `tekst` (punktliste). Lagt inn i `src/lib/klosser.ts`,
  `src/components/klosser/Klosser.tsx`, `.pages.yml` og katalogen på `/klosser`. Tanken er at spørsmålssidene bruker
  boksen i stedet for nøkkeltall. De to eldre spørsmålssidene har ikke fått den.
- **Siden** er `content/sider/er-finlands-statsbudsjett-halvparten-av-norges.md`, `utkast: true`, laget med
  `/home/claude/skript/lag_finland.py`. Teksten er i hovedsak Gautes egne setninger fra lysbildene og bildeteksten.
  Avslutningen («Hadde det bare vært så enkelt!») er hans, ordrett.
- Kilder, kontrollert 10. desember:
  - Finansdepartementets svar 29.9.2025 på Dokument nr. 15:3169 (2024–2025), spørsmål fra Sivert Bjørnstad (FrP):
    statsbudsjettet 2025 er 1 991,2 mrd. kr i Norge og 1 038,6 mrd. kr i Finland. Offentlige utgifter i 2024 er
    53,8 prosent av justert BNI i Norge og 57,2 i Finland, og 62,0 prosent av BNP for Fastlands-Norge mot 57,6 i
    Finland. Tallene i karusellen stemmer med svaret.
  - SSB Rapporter 2025/8, tabell 4.1: snitt 2019–2023 er 58,2 prosent for Norge (petroleumskorrigert BNI) og 54,5 for
    Finland. Norge ligger altså over Finland hos SSB og under hos Finansdepartementet. Siden viser alle tre målene.
  - ETK: arbeidspensjoner utbetalt i 2025 er 37,2 mrd. euro, rundt 435 mrd. kr med kursen Finansdepartementet brukte
    (88,8 mrd. euro = 1 038,6 mrd. kr). Kostnadene i privat sektor er 24,1 av 37,7 mrd. euro.
- **Avvik fra karusellen:** karusellen sier at delen av trygdesystemet utenfor statsbudsjettet er «over 500
  milliarder», og at «over halvparten» av forskjellen forsvinner. Det står ikke i Finansdepartementets svar, og
  Claude fant ikke kilden. Siden sier derfor 435 milliarder i arbeidspensjoner, at «det meste» går utenom
  statsbudsjettet, og at «en stor del» av forskjellen forsvinner. Statens egne tjenestepensjoner går trolig over
  det finske statsbudsjettet. Det er ikke kontrollert, og er grunnen til at siden ikke sier at alt ligger utenfor.
- Lagt til av Claude, ikke fra karusellen: setningen om at en lærer eller sykepleier koster mer i Norge, de to
  ekstra målene i tabellen, og hvem som stilte spørsmålet til Finansdepartementet.
- Ikke tatt med fra bildeteksten: at Finland må ha høyere skattenivå enn Norge (ikke kontrollert, og Finland har
  underskudd), og avsnittene om jernbanen og foretaksmodellen.
- Tallene er fra 2025 og 2024. De er ikke oppdatert, fordi svaret fra Finansdepartementet er den nyeste
  sammenligningen som er gjort på samme måte for begge land.
- Siden lenker ikke til `/hva-bruker-staten-penger-pa`, som også er utkast.

## 10. desember 2026: Finland-siden publisert, og samlesiden «Myter om norsk politikk» (`/myter`)

- Gaute sa at Finland-siden kan legges ut live, og ba om en samleside som heter «Myter om norsk politikk» med
  oppfordringen «Har du en myte om norsk politikk du vil at jeg skal gå igjennom, send meg e-post her» og e-posten.
- `/er-finlands-statsbudsjett-halvparten-av-norges` har nå `utkast: false`. Overlinja er endret fra «Spørsmål og
  svar» til «Myter om norsk politikk». Den må være lik tittelen på samlesiden: da regner koden siden som en
  artikkel under samlesiden (`forelderSide` i `src/lib/sider.ts`), og den får brødsmulesti til søkemotorene og
  «Del denne sida» nederst. Nye mytesider må ha samme overlinje.
- `/myter` (`content/sider/myter.md`) er publisert: toppfelt, en saksliste med Finland-siden, og en
  `samarbeid`-kloss med oppfordringen og `valgogpolitikk@proton.me`. Ingressen («Påstander som blir gjentatt i norsk
  politikk, sjekket mot kildene.») er skrevet av Claude. Gaute kan endre den i Pages CMS.
- Begge sidene lages av `/home/claude/skript/lag_finland.py`.
- **Deling:** alle publiserte sider bygd av klosser har «Del»-knapp under ingressen. Utkast har den ikke, og det var
  derfor Finland-utkastet manglet den. Ingen kode er endret for dette.
- **Nyhetsbrev:** Finland-siden har fått `nyhetsbrev`-klossen nederst, med samme tekst som på forsiden. Samlesiden
  har den ikke, fordi den alt har e-postoppfordringen. Gaute spurte hvor mange sider som bør ha påmelding. Rådet var
  én påmelding nederst på hver artikkelside. Det er ikke rullet ut på de andre sidene.
- Samlesiden er ikke lagt i menyen eller på forsiden. Eneste vei dit er knappen nederst på Finland-siden.
- De to eldre spørsmålssidene (`/oker-andelen-ufore`, `/hva-bruker-staten-penger-pa`) er fortsatt utkast med
  overlinja «Spørsmål og svar». Det er ikke avklart om de skal inn under «Myter om norsk politikk».

## 10. desember 2026: påmelding til nyhetsbrevet nederst på alle artikkelsider, «Myter om norsk politikk» på forsiden

- Gaute ba om påmelding til nyhetsbrevet nederst på alle artikkelsidene, om «Myter om norsk politikk» på forsiden,
  og om at samlesiden sier at det kommer flere etter hvert.
- **Nyhetsbrev:** `src/app/(site)/[side]/page.tsx` legger nå nyhetsbrev-klossen fra forsiden nederst på alle sider som
  begynner med et toppfelt med overlinje, og som ikke har `saksliste`, `samarbeid`, `nyhetsbrev`, `feiring` eller
  `fremhevet` (se `nyhetsbrevNederst`). Teksten endres ett sted: i nyhetsbrev-klossen på forsiden. Kommentarsidene
  hadde dette fra før gjennom `KommentarSide`. Nytt er de åtte leksjonene i Grunnkurset, Finland-siden og alle
  utkastene (FrP-sidene, spørsmålssidene, påbyggingen), som får den når de publiseres. Oversiktssidene, Om,
  `/myter` og feiringen har den ikke. En artikkelside uten overlinje får ikke påmeldingen.
- Den egne nyhetsbrev-klossen på Finland-siden er tatt ut, så den ikke står to ganger. Knappen nederst heter nå
  «Til Myter om norsk politikk».
- **Forsiden:** ny `saksliste` mellom budsjettavtalen og Grunnkurset, med overskriften «Myter om norsk politikk»,
  Finland-saken og lenke til `/myter`. Nye myter må legges inn i denne lista og i lista på `/myter`. Gaute skrev
  «Myter i norsk politikk» i meldingen. Siden heter «Myter om norsk politikk», og det navnet er brukt.
- **`/myter`:** ingressen slutter nå med «Flere kommer etter hvert.»
- «Myter» ligger også i menyen øverst, mellom «Grunnkurs» og «Om» (`content/innstillinger.yml`). Gaute ba om det
  like etterpå. Lenkene i bunnteksten er ikke endret.

## 10. desember 2026: utkast til myteside om utflyttingen til Sveits (bare på grenen `utkast/skattehullet`)

- Gaute ba om at den første på lista over mulige mytesider lages, med teksten hans fra Instagram som grunnlag.
  Siden bygger på karusellen fra 26. april 2026 (Instagram `DXmYVSHDBL2`, 82 000 visninger), alle åtte lysbildene og
  hele bildeteksten. Mye av teksten er hans egne setninger.
- Siden er `content/sider/flyttet-milliardaerene-til-sveits-pa-grunn-av-formuesskatten.md`, `utkast: true`, laget
  med `/home/claude/skript/lag_skattehullet.py`. Overlinja er «Myter om norsk politikk».
- **Viktig avvik fra karusellen: tallet for 2023.** Karusellen sier 134 mrd. i 2022 og 8 mrd. i 2023, etter Næss
  (NHH Bulletin, april 2025), som viser til tall fra Finansdepartementet gjengitt i Finansavisen 25.3.2025 (142 mrd.
  for 2022 og 2023 til sammen). Men Finansdepartementets svar til Stortinget 28.2.2025 (Dokument nr. 15:1236), som
  også står på karusellens kildeliste, har 7,6 mrd. i 2021, 134,4 mrd. i 2022 og **42,1 mrd. i 2023**. Tallene er
  lest rett fra PDF-en (`/home/claude/skattehull/dok1236.pdf`). Siden bruker Stortinget-tallene og sier «langt færre
  etterpå», ikke «nesten ingen». Hvorfor de to kildene spriker, er ikke avklart. Finansavisen-saken er ikke lest.
- Andre endringer fra karusellen:
  - «48 av Norges rikeste» er byttet til «flere titalls». DN skriver 49 «i løpet av kort tid», andre gjengir DN med
    «over 30» i 2022. Tallet 48 er ikke funnet.
  - «De 0,01 % rikeste betaler 8 %» er byttet til tallene i Grunnkurset (Ring, Seim og Zucman): 47 prosent midt i
    fordelingen, 22 prosent helt på toppen. Lenker til `/skatt-etter-inntekt-i-norge`.
  - «Veldig tydelig bevis» er blitt «veldig tydelig tegn», siden 2023-tallet er 42 og ikke 8 milliarder.
- Kontrollert: femårsregelen ble fjernet 29. november 2022 (Skatteetaten, SNL). Næss' tall: mer enn 50 mrd. i skatt,
  rundt 0,77 mrd. i formuesskatt per år, skattefritt for godt fra 2027. 37,84 prosent av 134,4 mrd. er 50,9 mrd.
  Utflytterne fra 2022 betalte 805 mill. kr i skatt til stat og kommune året før (samme stortingssvar).
- Ikke med: den andre siden utover at utflytterne selv peker på formuesskatten. Civita (notat 20/2025) viser at
  utflyttingen av personer med over 100 mill. i formue var høy også i 2023.
- Siden er ikke lagt inn i listene på `/myter` og forsiden.

## 10. desember 2026: Sveits-utkastet lagt inn på master som utkast

- Gaute sa ja til at `/flyttet-milliardaerene-til-sveits-pa-grunn-av-formuesskatten` legges inn som utkast, så han kan
  redigere den i Pages CMS. Han vil endre noen småting selv. Siden har `utkast: true`, er ikke lenket fra noe sted og
  står ikke i listene på `/myter` og forsiden.
- Uføre-mytesiden ligger fortsatt bare på grenen `utkast/ufore-myte`. På master ligger den gamle versjonen
  (`/oker-andelen-ufore`). Gaute har sagt at han vil skrive den om selv, men har ikke svart på om den nye versjonen
  skal inn på master.

## 10. desember 2026: utkast til myteside om de 700 000 utenfor arbeidslivet (bare på grenen `utkast/700-000`)

- Gaute ba om samme øvelse som for Sveits-siden: bygg på tekstene hans, og tenk nøye gjennom hva som treffer i søk.
- **Søk (Googles autofullføring):** «hvor mange står utenfor arbeidslivet i norge» (også «i sverige», «unge», «i
  arbeidsfør alder»), «700 000 står utenfor arbeidslivet i norge», «hvor mange prosent jobber i norge», «hvor mange
  er på nav i norge», «sysselsetting norge vs sverige». Øverst på Google ligger Nav, Aftenposten, VG og SSB. Ingen
  av dem setter tallet opp mot andre land. Tittelen er derfor «700 000 står utenfor arbeidslivet i Norge. Er det
  mange?», og mellomtitlene er søkene.
- Siden er `content/sider/700-000-utenfor-arbeidslivet.md`, `utkast: true`, laget med
  `/home/claude/skript/lag_700000.py`. Teksten er hentet fra to karuseller: Sverige-karusellen 10. august 2026
  (Instagram `Db3Q_wgjNi8`, bygger på Ali Esbatis kapittel i «For rikt for hvem?») og Spetalen-karusellen 3. november
  2026 (`DfSt7MojFyp`), med bildetekstene.
- Kontrollert 10. desember:
  - Nav, Utenforskap fra arbeidslivet 2025: 702 000 (20,5 prosent av 20–66 år), 457 000 med trygd, 245 000 uten.
    Unge 20–29 år: 110 000 (15,6 prosent, 18,7 i 2017). Justert for fordrevne fra Ukraina: 21,5 prosent i 2017,
    19,9 i 2025. Karusellens «litt over 450 000 på tiltak eller Nav» stemmer.
  - Eurostat 2025, hentet fra API-et: andel i jobb 15–74 år er 69,6 i Norge og 69,0 i Sverige. For 20–64 år er den
    79,5 i Norge, 81,8 i Sverige, 76,1 i EU og 67,6 i Italia. Arbeidsstyrken 20–64 år: 82,3 og 88,5. Ledighet: 4,5 og
    8,8. Med Italias andel ville 1,11 millioner av de 3,43 millionene mellom 20 og 66 år stått utenfor.
- Avvik fra karusellene:
  - Karusellen har 69,5 mot 69,4 prosent for Norge og Sverige (15–74 år). Siden bruker årstallene for 2025 og sier
    også at Sverige ligger litt over for 20–64 år. «Har likevel ikke flere i jobb» har fått tillegget «når vi ser
    på alle mellom 15 og 74 år».
  - «En viktig detalj som Spetalen ikke vil fortelle deg» er blitt «som sjelden blir fortalt».
- **Ikke kontrollert:** hvor og når Spetalen sa sitatet (kilden mangler på siden), og hvem på høyresida som bruker
  arbeidsstyrken som mål. «En enorm arbeidskraftreserve» er fra stortingsdebatten 9. desember 2025 og er lenket,
  uten navn, fordi det ikke er kontrollert hvem av talerne som sa det.
- Ikke med: at Sysselsettingsutvalget (NOU 2019:7) mente sysselsettingen for 25–54 år var klart lavere enn i
  Sverige, og at Nav og regjeringen selv kaller 700 000 «altfor mange».

## 10. desember 2026: 700 000-siden lagt inn på master som utkast

- Gaute sa ja til at `/700-000-utenfor-arbeidslivet` legges inn som utkast, og ba om at sitatet fra arbeidsministeren
  tas med. Poenget hans: påstanden blir sagt «fra det mange mener er et venstreparti og ut til høyre».
- Lagt til i bolken «Påstanden»: Kjersti Stenseng (Ap) om at det er «altfor mange som står utenfor arbeid og
  utdanning i Norge», og at det er en av de største utfordringene vi har. Kilde: pressemeldingen fra Arbeids- og
  inkluderingsdepartementet om Navs tall for 2025 (regjeringen.no). Sitatet er hentet fra søketreff, fordi
  regjeringen.no ikke kan åpnes herfra. Ordlyden bør sees over mot pressemeldingen.
- Siden har `utkast: true`, er ikke lenket fra noe sted og står ikke i listene på `/myter` og forsiden.

## 10. desember 2026: fire nye utkast til mytesider (grenen `utkast/myter-2`)

- Gaute ba om en side om «skattekutt for de rike gir vekst», og deretter, på egen hånd, «De rike betaler mer skatt
  i Norge enn i andre land» og korte myter fra quizen i Grunnkurset. Alle fire er laget av
  `/home/claude/skript/lag_myter2.py`, har `utkast: true` og overlinjen «Myter om norsk politikk», og er ikke lenket
  fra noe sted. De ligger bare på grenen, ikke på master.
- `/trickle-down-gir-skattekutt-for-de-rike-vekst`: bygget på karusellen 11. mai 2026 (Instagram DYNSBUKjDoV) og
  bildeteksten. Søkeord i tittel og mellomtitler: «trickle down economics», «hva er trickle down economics».
  Ingen søker på «gir skattekutt vekst», men det er spørsmålet siden svarer på.
  - Avvik fra karusellen: «økte i snitt 0,7 % hvert år» er blitt «over 0,7 prosentpoeng fem år etter» (slik Hope og
    Limberg skriver). «≈ 30 mrd kr» er blitt «over 30 milliarder kroner»: 0,7 prosent av BNP for Fastlands-Norge i
    2025 (4 440 mrd. kr, SSB tabell 09189) er 31 mrd. Nasjonalinntekten er ikke hentet. Lagt til: at studien dekker
    18 land, én setning om at det i Norge ofte kalles dynamisk skattepolitikk, og én setning om Gechert og
    Heimberger (42 studier av selskapsskatt). Tatt ut: avsnittet om at satsene må opp.
  - **Ikke kontrollert:** om MDG var med på skatteforliket (siden bruker Gautes liste), og at Ap «underskrev» (Ap
    var med i flertallet i Innst. 273 S). Hurdalsplattformen og de to SSB-kildene fra karusellen er ikke lest.
- `/betaler-de-rike-mer-skatt-i-norge-enn-i-sverige-og-usa`: bygget på karusellen 15. september 2026 (DdUnhVtjIkL,
  de sju første bildene er lest) og leksjon 7. Tabellen har bare de tre tallene som står i leksjonen (USA 24,
  Norge 22, Sverige 14). Karusellen har Frankrike 27 og Nederland 17; de er ikke kontrollert og står ikke i
  tabellen. Teksten sier likevel «lavere enn Frankrike», som i karusellen. Søkeord: «skatt norge vs sverige»,
  «skatt norge vs usa», «hvor mye skatt betaler de rikeste i norge».
- `/progressiv-skatt-norge`: bygget på leksjon 6 og quizen. Søkeord: «progressiv skatt norge», «hvem betaler mest
  skatt i norge». Bolken «Hva er progressiv skatt?» er ny tekst (to setninger).
- `/hva-mener-hoyres-og-frps-velgere-om-skatt-pa-de-rike`: bygget på leksjon 5 og quizen. Bolken «Myten» er Gautes
  egen formulering fra chatten. «Nesten dobbelt så mye» er 42,6 mot 22 prosent. Folk søker «hva mener høyre om
  skatt»; ingen søker på velgerne.
- Tallene i de tre siste er de samme som i Grunnkurset og er ikke kontrollert på nytt mot artiklene.
- Grafene fra Datawrapper (2obCo, dFq7w, Oo9nN) er gjenbrukt fra leksjonene. De lastes ikke i skjermbildene herfra,
  så det er ikke sett hvordan de står på sidene.
- Når sidene publiseres, må de inn i listene på `/myter` og forsiden.

## 10. desember 2026: de fire mytesidene publisert

- Gaute sa at de fire sidene «kan publiseres direkte på siden». De har nå `utkast: false`.
- Etter ønske fra Gaute står det nå på alle mytesider som bruker tallene fra Ring, Seim og Zucman, at forskerne har
  regnet ut hva alle grupper betaler i skatter og avgifter, inkludert blant annet moms: `/progressiv-skatt-norge`,
  `/betaler-de-rike-mer-skatt-i-norge-enn-i-sverige-og-usa`, `/hva-mener-hoyres-og-frps-velgere-om-skatt-pa-de-rike`
  og Sveits-siden (som fortsatt er utkast). Trickle-down-siden har ingen av tallene.
- `/myter` lister nå fem saker, de fire nye først. Beskrivelsen av siden er skrevet om, siden «Først ut» ikke passer
  lenger. Forsiden viser tre: trickle-down, Norge mot Sverige og USA, og Finland. Resten ligger bak «Se oversikten».
- Sveits-siden og 700 000-siden er fortsatt utkast.
- Den første utrullingen til produksjon (f587642) feilet hos Vercel med en gang, uten at bygget var endret;
  forhåndsvisningen av samme commit gikk fint. En tom commit (369cfbe) startet en ny utrulling, og den gikk gjennom.
  Årsaken er ikke funnet; loggen hos Vercel er ikke lest.
- Kontrollert på den publiserte siden etter utrulling: alle fire sidene svarer 200 uten utkast-merke og noindex, har
  «Del denne sida», og står i sitemap. Grafene dFq7w og Oo9nN er sett i nettleseren og vises som de skal. Grafen
  2obCo på Norge mot Sverige og USA er ikke sett, bare at den er lagt inn.

## 10. desember 2026: forslag til ny topp på `/myter` (grenen `utkast/myter-topp`, ikke på master)

- Gaute syntes første skjermbilde på `/myter` var for luftig på PC: bare tittel, ingress, dato og Del-knapp, og
  lista begynte under kanten av skjermen.
- Forslag: når et vanlig toppfelt (ikke rosa, uten bilde og bokrygger) følges rett av en saksliste uten overskrift,
  tekst og merke, vises de to som én «oversiktstopp» (`Oversiktstopp` i `Klosser.tsx`). På brede skjermer står
  lista ved siden av tittelen. På telefon står den rett under Del-knappen, uten strek og seksjonsluft imellom:
  første sak begynner ca. 90 punkter høyere enn før. Innholdet i `content/sider/myter.md` er ikke endret.
- Regelen treffer i dag bare `/myter`. En saksliste med overskrift eller tekst vises som før.
- Radene i sakslista er flyttet ut i `synligeSaker` og `Saksrader`, uten endring i utseendet.
- Kontrollert lokalt: bygget går, én h1, fem saker, ingen sidelengs rulling på 390 og 1440 punkter.
  **Ikke kontrollert:** nettbrett (768–1023 punkter, der lista står under tittelen), og tastaturrekkefølge.

## 10. desember 2026: ny topp på `/myter` lagt ut, ny rekkefølge og påstander i lista

- Gaute syntes forslaget var «veldig godt» og ba om: Finland øverst, så Norge mot Sverige og USA, og resten i
  rekkefølgen de sto. Ny ingress, ordrett fra ham: «Har du hørt disse påstandene? Her blir de sjekket mot fakta».
  «Flere kommer etter hvert» står derfor ikke lenger på `/myter` (det står fortsatt på forsiden).
- Han spurte om titlene da burde stå som påstander, og om spørsmålene er viktige for søketreff. Løsning: sidene
  beholder spørsmålene som tittel, h1 og adresse (det er dem folk søker på). I lista på `/myter` og forsiden har
  hver sak fått feltet `tittel` med påstanden i hermetegn. Fire av påstandene er Gautes egne formuleringer fra
  chatten og quizen. Finland-påstanden («Finlands statsbudsjett er halvparten så stort som Norges.») er ny.
  Gaute har ikke sett formuleringene før de ble lagt ut. De endres i Pages CMS under saken, feltet «Tittel».
- Forsiden viser de tre første i samme rekkefølge.

## 10. desember 2026: ny beskrivelse på `/myter`

- Gaute delte `/myter` på Facebook og så at beskrivelsen ble kuttet i delingsbildet («… og Finlands s…»). Bildet
  lages av tittelen og `beskrivelse`, og beskrivelsen kuttes ved 140 tegn (`lagDelingsbilde`).
- Etter ja fra Gaute er `beskrivelse` byttet til ingressen hans: «Har du hørt disse påstandene? Her blir de sjekket
  mot fakta.» Samme tekst brukes som beskrivelse i søk.
- Facebook lagrer forhåndsvisninger. Gaute må selv trykke «Scrape Again» i Sharing Debugger for å få det nye bildet.
- Vercel startet ingen utrulling for commit e043f54 (ingen status etter seks minutter, 43 utrullinger siste døgn,
  altså under grensen). En tom commit (159fc33) startet den. Det er andre gang i kveld at en utrulling må startes
  på nytt; årsaken er ikke funnet.
- Adressen til delingsbildet (`/myter/opengraph-image-19c1t8?2d576eeae3725e5f`) er den samme før og etter endringen.
  Facebook lagrer bilder etter adresse, så det gamle bildet kan bli hengende selv etter «Scrape Again».

## 10. desember 2026: forslag til delingsbilde for `/myter` som viser påstandene (lagt ut)

- Gaute spurte om delingsbildet kunne være «av myte-nettsida, med flere av påstandene synlig».
- `lagDelingsbilde` har fått valget `punkter`. Med to eller flere punkter tegnes bildet som oversiktssiden på PC:
  hvit bakgrunn, tittel og beskrivelse til venstre, og opptil fem saker til høyre med svart strek mellom
  (`lagOversiktsbilde`). `[side]/opengraph-image.tsx` sender inn sakene når siden er en oversiktsside, etter samme
  regel som `Oversiktstopp` i `Klosser.tsx`. Utkast og saker uten lenke er ikke med. Sakene vises med teksten i
  feltet `tittel` (påstanden), ellers sidens tittel.
- Regelen treffer i dag bare `/myter`. Alle andre sider har det mørke bildet som før (sett lokalt for
  `/progressiv-skatt-norge` og `/grunnkurs-i-ulikhet`).
- Adressen til alle delingsbilder får ny endelse (`?c61e376c…`) fordi koden er endret. Facebook henter dem derfor
  på nytt neste gang en side deles eller kjøres gjennom Sharing Debugger.
- Lagt ut på master (3166cd4) etter ja fra Gaute. Kontrollert på den publiserte siden: `/myter` leverer det hvite bildet
  med fem påstander på ny adresse, og `/progressiv-skatt-norge` har fortsatt det mørke.
- **Ikke gjort:** beskrivelsene på de fire nye mytesidene er lengre enn 140 tegn og kuttes i det mørke bildet
  (f.eks. «… den rikeste pr…» på `/progressiv-skatt-norge`). Ikke sett: hvordan Facebook beskjærer bildet.

## 11. desember 2026, natt: nye tekster i lista på `/myter`, og egen påmelding for mytene

- Bakgrunn: Gaute delte `/myter` på Facebook 10. desember kl. 23. Rundt 60 besøkende, to av tre landet på `/myter`,
  ingen nye abonnenter. Han ba om at tekstene i lista ble «mer interessante», og foreslo «Få neste myteknusing rett i
  innboksen» for nyhetsbrevet.
- **Tekstene under påstandene på `/myter` er skrevet om** (feltet `tekst` på hver sak). De gamle ga hele svaret. De
  nye gir ett konkret tall eller faktum og lar konklusjonen stå på siden. Alle tall er hentet fra sidene de peker
  til. Påstandene (`tittel`) og ingressen er ikke rørt. Tekstene var Claudes fra før, ikke Gautes.
- **`/myter` hadde ingen påmelding til nyhetsbrevet** (oversiktssider får den ikke automatisk). Siden har nå en
  `nyhetsbrev`-kloss mellom lista og «Har du en myte …»: overskrift «Få neste myteknusing rett i innboksen», og en
  tekst som bygger på Gautes setning fra forsiden. Gaute ba om ordlyden, men ikke uttrykkelig om plasseringen på
  `/myter`. Han er varslet. Klossen fjernes eller endres i Pages CMS.
- **Mytesidene bruker samme tekst.** `nyhetsbrevNederst` i `src/app/(site)/[side]/page.tsx` henter nå
  nyhetsbrev-klossen fra oversiktssiden over (`forelderSide`) hvis den har en, ellers fra forsiden som før. Teksten
  for alle mytesidene endres derfor ett sted: nyhetsbrev-klossen på «Myter om norsk politikk». Leksjonene i
  Grunnkurset, kommentarene og forsiden er uendret (sett lokalt).
- Den rosa boksen sier fortsatt «Nyhetsbrev. Få nye analyser rett i innboksen.» (standardteksten i
  `NewsletterForm`), så «rett i innboksen» står to ganger. Ikke endret.
- Kontrollert lokalt på 390 og 1440 punkter: bygget går, én h1 på `/myter`, ett skjema per side, ingen sidelengs
  rulling.

## 11. desember 2026, formiddag: «Neste myte» nederst på mytesidene

- Tall etter natta: 100 besøkende fram til kl. 11.30, 5 nye abonnenter (0 av rundt 60 kvelden før, da `/myter` ikke
  hadde påmelding). 77 % så bare én side. Gaute spurte hvordan flere kan klikke seg videre, og sa ja til «Neste myte».
- **Sakslista har fått feltet «Lenke til neste sak nederst på sidene» (`nesteMerke`).** Står det noe der (på `/myter`:
  «Neste myte»), får hver publiserte side i lista en lenke til den neste saken nederst, med samme tittel og tekst som i
  lista. Etter den siste kommer den første. Tomt felt gir ingen lenke, så Grunnkurset, FrP-sidene og andre oversikter
  er uendret. Rekkefølgen følger lista og endres ved å dra sakene i Pages CMS.
- Koden: `nesteSak` i `src/lib/sider.ts`, `src/components/NesteSak.tsx`, og `src/app/(site)/[side]/page.tsx`. Slutter
  siden med en knapp tilbake til oversikten («Til Myter om norsk politikk»), står lenken rett over knappen. Ellers
  etter innholdet. Utkast (Sveits, 700 000) står ikke i den publiserte lista og får ingen lenke før de er publisert.
- Kontrollert lokalt på 390 og 1440 punkter: alle fem mytesidene peker på riktig neste sak, ingen lenke på `/myter`,
  forsiden, en leksjon, en kommentar eller et utkast. Bygg, `tsc` og `eslint` går.
- **Ikke gjort, venter på Gaute:** gjøre hele raden på `/myter` trykkbar med «Se svaret» (han skjønte ikke forslaget,
  det er forklart på nytt), og ideen hans om å bygge `/myter` som en nyhetsside (VG/NRK) i stedet for en liste.
- Påmeldinger fra nettsiden merkes likt i Beehiiv (`utm_source: nettside`, `src/lib/beehiiv.ts`), så det går ikke an å
  se hvilken side en abonnent kom fra. Tilbudt å legge til sidenavnet. Ikke svart.

## 11. desember 2026: ny forside med myter øverst

- `content/forside.md`: mytene (saksliste) står nå først, med Lada-bildet (`public/bilder/finland-lada.webp`, 1600x900, fra Gautes opplasting, Foto: Juho Luomala / Unsplash). Alle fem mytene fra /myter er med. Banner og hovedsakene (MDG, budsjettavtalen) ligger nå under mytene.
- Saksliste har tre nye valgfrie felt: `bilde`, `bildeAlt`, `bildeKreditt` (også i `.pages.yml`). Med bilde blir overskriften en stor h1 på rosa bakgrunn med bildet ved siden av (over på mobil). Uten bilde er alt som før.
- Hovedsakens tittel er nå h2 (siden har bare én h1).
- Kjent fra før, ikke fra denne endringen: scripts/test/seo.py melder «datoene er ulike» på /myter (synlig dato 10. desember, men ingen dateModified i ld+json).

### 11. desember, ca. 15.00: toppen av forsida delt i to

- Overskriften (h1) er nå bare påstanden: «Finland har halvparten så stort statsbudsjett som i Norge». Resten, «og andre påstander som preger norsk politikk. Er de sanne?», står i feltet Kommentar og vises i mindre display-skrift under (21/25 px). Gaute ba om dette.
- «Er det sanne?» er rettet til «Er de sanne?» (meldt til Gaute). Linja «Påstander som blir gjentatt …» og lenken «Se alle mytene» er tatt ut av toppen (alle fem mytene står rett under, og Myter står i menyen).

### 11. desember, ca. 15.10: forsida, runde 3 (Gaute valgte forslag 1, 2 og 3)

- Overskriften og bildet i toppen lenker til Finland-saken (nytt felt `toppLenke` på saksliste). Finland er tatt ut av lista under, så den ikke står to ganger.
- Lista viser tre myter (nr. 2–4 fra /myter) og knappen «Se alle mytene» (nye felt `knapp` og `knappLenke` på saksliste, virker også uten bilde).
- De to kommentar-stripene (banner) er flyttet ned: de står etter budsjettavtalen-feltet, rett før Grunnkurs.
- Nyhetsbrevet står fortsatt nederst (Gaute spurte, rådet var å la det stå).

### 12. desember, ca. 00.45: luft mellom linjene i toppoverskriften

- Når overskriften i toppseksjonen er en lenke (understreket), er linjeavstanden 1,24 i stedet for 1,08, og understreken ligger 5 px under teksten. Før traff streken toppen av bokstavene på linja under (Gaute sendte skjermbilde fra Samsung Internet).

## 12. desember 2026: utkast til samleside om skattereformen, `/skattereform`

- Bakgrunn: Regjeringen legger fram stortingsmeldingen om skattereform i januar 2027 (DN/Finansavisen), og Stoltenberg
  vil ha et forlik før sommeren. Gaute vil ha sider klare før det. Han ba om en samleside som utkast, i hans språk,
  og foreslo inndelingen selv: 1) Skattekommisjonen (hva slags «kommisjon», hva den foreslo, hvilke skattehull den
  ikke tetter), 2) Regjeringens forslag, 3) Hva mener partiene?, 4) Ofte stilte spørsmål.
- **`content/sider/skattereform.md` (utkast).** Følger Gautes inndeling, med «Kort fortalt» og «Hvor står saken nå?»
  øverst. Del 2 har en tabell med kolonnen «Regjeringen foreslår» som fylles ut den dagen meldingen kommer. Da bør
  Del 2 flyttes over Del 1 (dras i Pages CMS), og tittel, ingress, «Kort fortalt» og beskrivelsen skrives om.
- **Kilder og hva som er kontrollert:**
  - Tallene fra NOU 2026: 9 (tabell 11.1 proveny, tabell 11.3 fordeling, tabell 6.2, kapittel 2, 5 og 6) er hentet
    ved oppslag i nettutgaven på regjeringen.no. Tabell 11.3 er slått opp to ganger med samme svar, og summene i
    tabell 11.1 går opp. Claude har ikke lest NOU-en i sin helhet. Skallet kan ikke lese regjeringen.no direkte.
  - Lekkasjen (0,75 prosent, rabattene fjernes) er fra utdraget av Finansavisens sak 8. desember, som gjengir DN.
    Selve artikkelen fikk Claude ikke åpnet. Det samme gjelder E24 og NRK-saken om de ti største formuene.
  - **Partioversikten bygger på utdrag fra nyhetssaker i søk**, ikke på hele artikler. Sp, MDG, KrF og Venstre har
    bare ett utsagn hver, fra juni 2026. Bør leses over før publisering. Hvilket parti hvert kommisjonsmedlem kom fra,
    står ikke i NOU-en. Siden bruker derfor NRKs formulering «medlemmene fra SV og MDG» og «fra KrF og Venstre».
  - Skatteutvalget (Torvik): oppnevnt 18. juni 2021, leverte 19. desember 2022 (regjeringen.no).
- **Vurderinger skrevet i Gautes stemme, og hans å stå for:** «Dette var altså mer en slags forhandling før
  forhandlingene, enn en utredning», «Legg merke til hva som ikke står der. Mandatet spør ikke om de rikeste betaler
  for lite skatt», «Hva gjør kommisjonen med dette? Ikke så mye», og at holdingselskapene er hovedgrunnen til den
  lave skatten på toppen (bygger på Grunnkurset og Ring, Seim og Zucman).
- «Min kommentar» under hvert parti står tom. På utkastet vises en gul plass der. Tomme kommentarer vises ikke når
  siden publiseres.
- **Ny bryter på «Liste som kan åpnes»: «Lista har ikke kommentarer» (`utenKommentar`).** Da vises ikke den gule
  plassen til kommentar på utkast. Brukt på «Ofte stilte spørsmål». Andre lister er uendret.
- Kontrollert lokalt på 390 og 1440 punkter: bygg, `tsc` og `eslint` går, én h1, ingen sidelengs rulling,
  nyhetsbrevet står nederst, siden er merket noindex.
- **Videre plan (ikke gjort):** egne sider for «Hvem tjener på lavere formuesskatt?», «Hva er verdsettelsesrabatt?»,
  myten «Norge er det eneste landet med formuesskatt», «Skattehullene reformen ikke tetter» (utkastene om
  holdingselskaper og privat forbruk finnes) og «Hva mener partiene om skattereformen?». Sveits-siden er utkast.

## 12. desember 2026, formiddag: skattereformen delt i åtte saker, med «Forrige» og «Neste»

- Gaute ville ha mer flyttet ut i egne saker: en kort intro foran hver del, en liste med sakene, og piler nederst.
  Han sa ja til åtte saker, partiene samlet på én side, og oversikten bygd om. Alt er utkast.
- **`/skattereform` er nå oversikt:** «Kort fortalt», «Hvor står saken nå?», fire sakslister (Del 1–4) med intro,
  «Korte svar» (liste som kan åpnes), påmelding til nyhetsbrevet og kilder. Den lange teksten er flyttet ut.
- **De åtte sakene** (alle har «Skattereformen 2027» i linja over tittelen, og slutter med knappen «Til oversikten
  over skattereformen»):
  1. `/hva-var-skattekommisjonen`
  2. `/skattekommisjonens-forslag`
  3. `/skattehull-skattekommisjonen-ikke-tetter`
  4. `/hva-foreslar-regjeringen-i-skattereformen` (fylles ut den dagen meldingen kommer)
  5. `/hvem-tjener-pa-lavere-formuesskatt`
  6. `/hva-mener-partiene-om-skattereformen` (tabell øverst, så ett avsnitt per parti med anker, f.eks. `#hoyre`)
  7. `/hva-er-verdsettelsesrabatt`
  8. `/hva-er-fritaksmetoden`
- **Nytt i koden:**
  - Sider har fått feltet «Kort navn (bare for oversiktssider)» (`kortnavn`). Sider som har det korte navnet i linja
    over tittelen, hører til oversikten. Trengs fordi tittelen på `/skattereform` er for lang til å stå i den linja.
  - Sakslista har fått «Lenke til forrige sak nederst på sidene» (`forrigeMerke`). Står det noe der, leses sakene i
    rekkefølge på tvers av sakslistene på oversikten: første sak har ingen «forrige», siste har ingen «neste».
    Uten det feltet er alt som før (mytene: bare «Neste myte», og etter den siste kommer den første).
    Koden: `sakrekke` i `src/lib/sider.ts`, `src/components/NesteSak.tsx`.
  - En oversikt som er utkast, regnes nå som oversikt for sider som selv er utkast (`forelderSide`). Publiserte sider
    ser fortsatt bare publiserte oversikter og saker.
  - Mellomtitler i tekstklosser (`##`) får et anker av teksten («Høyre» → `#hoyre`).
- **Ny tekst som ikke sto i det første utkastet, og som Gaute bør lese ekstra nøye:**
  - Medlemslista i kommisjonen (navn og stilling fra NOU kap. 2).
  - Eksempelet med aksjeformuer på 10, 50, 500 mill. og 5 mrd. kr på `/hvem-tjener-pa-lavere-formuesskatt`. Det er
    Claudes regnestykke, merket «Mitt eget regnestykke»: i dag 80 prosent verdsetting, bunnfradrag 1,9 mill., 1 prosent
    opp til 21,5 mill. og 1,1 prosent over. Forslaget: 100 prosent, bunnfradrag 2 mill., én sats. Ingen bolig, ingen gjeld.
  - Regnestykket 22 → 51,5 prosent på `/hva-er-fritaksmetoden` (22 + 78 × 37,84 prosent).
  - Grensen på 14 mill. kr for høy verdsetting av primærbolig i 2026 er fra et oppslag i NOU kap. 6. Statsbudsjettet
    for 2026 ble omtalt med 10 mill. kr. Ikke avklart.
  - At forslaget om privat konsum i selskap fra 2022 «ikke er innført», er fra Claudes kunnskap, ikke slått opp.
  - Høringssvarene fra NHO og Tax Justice Norge er gjengitt fra utdrag i søk.
  - Nyhetsbrev-teksten på oversikten lover «en e-post når skattereformen legges fram». Gaute har ikke bedt om den.
- **Vurderinger i Gautes stemme, i tillegg til dem fra første utkast:** «Rammene for kompromisset var lagt på forhånd:
  Skattene på næringslivet og eierne skulle ned», «Noen tusenlapper til folk flest, altså», «Hullene som gjør at de
  aller rikeste betaler 22 prosent, blir altså stående», og at 22 prosent i holdingselskapet er «omtrent så mye de
  aller rikeste betaler».
- Kontrollert lokalt på 390 og 1440 punkter: alle åtte har riktig «Neste» og «Forrige», knappen til oversikten,
  ett skjema, én h1, ingen sidelengs rulling. Tabellen på `/hva-foreslar-regjeringen-i-skattereformen` ruller
  sideveis i egen boks på mobil. Mytene er som før. Bygg, `tsc` og `eslint` går.
- **Ikke gjort:** egen side «Hva mener FrP om formuesskatten?» (foreslått som unntak, Gaute har ikke svart), og
  myten «Norge er det eneste landet med formuesskatt».
- Tekstene er laget med et skript (`/tmp/gen/lag.py`, ikke i repoet). Fra nå redigeres sidene i Pages CMS.

## 12. desember 2026 (kveld): Partisiden om skattereformen, område for område

- Gaute syntes `/hva-mener-partiene-om-skattereformen` var tynn og for opptatt av formuesskatt. Siden er skrevet om
  (fortsatt `utkast: true`). Den har nå en tabell med alle ni partiene for hvert område: formuesskatt, skatt på lønn,
  utbytteskatt og selskapsskatt, holdingselskaper og skattehull, arv, bolig og hytte, moms, utflytting, og til slutt
  hva de har sagt om selve forliket. «Parti for parti» med mellomtitler er borte, så ankrene `#hoyre` osv. finnes
  ikke lenger på denne siden (ingen lenket til dem).
- **Kilder:** partienes alternative statsbudsjetter for 2027 (lenker og sidetall i kildelista), Innst. 2 S (2026–2027)
  og nyhetssakene som sto der fra før. Lest fra PDF-ene: FrP, Høyre, KrF, MDG, SV, Sp, Venstre. Rødts PDF lot seg ikke
  laste ned (429) og er lest gjennom hente-verktøyet, to ganger. De siste 4 000 tegnene av dokumentet kom ikke med.
- **«Ingen endring» / «har ikke funnet»** betyr at søk i budsjettet ikke ga treff. Det er ikke det samme som at
  partiet har sagt nei.
- **Ikke fra budsjettene, og svakere belagt:**
  - Skatt på arv: at SV, Rødt og MDG er for, er fra NTB-saken i august 2025 og partiprogrammene, ikke slått opp på
    nytt. Ingen av dem har det i budsjettet for 2027.
  - Ap-raden bygger på regjeringens forslag til statsbudsjett, lekkasjen om 0,75 prosent (ikke bekreftet) og utsagn fra
    Stoltenberg.
  - Høyre i kommisjonen om hyttesalg (Huseierne) og FrP om bolig og hytte (Nettavisen) er fra utdrag i søk.
  - At regjeringen droppet ny verdsetting av hytter i april 2026: pressemelding fra Norges Hytteforbund 22.4.2026 og
    stortingsdebatten 21.4.2026.
- **Avklart:** grensen på 14 mill. kr for høy verdsetting av primærbolig stemmer. FrP («avvikle 14 mill.-grensen»),
  Høyre og Venstre (heve til 20 mill.) og Rødt bruker den alle.
- **Vurderinger i Gautes stemme som han må stå for:** avsnittene under tabellene («Her er partiene mest enige»,
  «Dette er det området der det skjer minst»), og hele «Hvorfor blir det vanskelig?», særlig «Går Arbeiderpartiet til
  høyre … Går det til venstre …» og «er det få som vil gjøre noe med holdingselskapene».
- Teksten om saken på `/skattereform` er oppdatert. Kontrollert lokalt på 390 og 1440 punkter: ni tabeller med ti
  rader, ingen sidelengs rulling, én h1, ett skjema, «Neste»/«Forrige» som før. Bygg og `tsc` går. `eslint .` melder
  to feil i `KildeListe.tsx` og `SisteFraKildene.tsx`, som ikke er rørt her.
- Siden er lang på mobil (rundt 20 skjermer). Mulig neste steg: hopplenker øverst til hvert område.

## 12. desember 2026 (senere): Hopplenker, og partiprogrammene inn på partisiden

- **Valg:** Gaute lot Claude velge mellom hopplenker og å dele partisiden i egne sider per tema. Valgt: én side med
  hopplenker. Ni temasider ville blitt tynne hver for seg, og serien under `/skattereform` ville gått fra 8 til 16
  saker. Å skille ut formuesskatten som egen side kan vurderes når regjeringens forslag er lagt fram.
- **Ny kloss «Hopp til» (`hopplenker`):** lager av seg selv en liste med lenker til overskriftene i klossene under
  (tekst, tabell, utdypingsliste, saksliste). Den vises bare når det er minst to overskrifter. Ett valgfritt felt:
  overskrift. Koden: `src/components/klosser/Klosser.tsx` (`overskrifterUnder`, `case "hopplenker"`), typen i
  `src/lib/klosser.ts`, feltet i `.pages.yml`, og et eksempel i kloss-katalogen.
- **Alle seksjonsoverskrifter (h2) har nå et anker** av teksten («Skatt på lønn» → `#skatt-pa-lonn`), så det går an
  å lenke rett til en seksjon på alle sider. Kontrollert at ingen av de 52 sidene har to like anker.
- **Tabeller:** `<br>` i en rute gir ny linje i samme rute (`Tabell.tsx`). Brukes på partisiden for å vise «Programmet»
  og «2027» under hverandre.
- **Partisiden** (`/hva-mener-partiene-om-skattereformen`, fortsatt utkast): hver rad har nå to linjer, hva partiet
  skriver i programmet for 2025–2029, og hva det foreslo i budsjettet for 2027. For Ap står «Regjeringen».
- **Programmene:** alle ni er lastet ned og lest som tekst (søk på skatt, formue, arv, utbytte, fritaksmetoden,
  eiendomsskatt, dokumentavgift, moms, exit/utflytting, forlik), og skattekapitlene er lest i sin helhet. Sidetallene i
  kildelista er de som står trykt på sidene. Rødts program lot seg ikke hente fra roedt.no (429). Det er lest fra en
  kopi hos Norges idrettsforbund («Rødts arbeidsprogram 2025–2029», 106 sider). Kildelista lenker til
  roedt.no/arbeidsprogram.
- **«Nevner ikke»** betyr at søk i programmet ikke ga treff på temaet. Programmer kan omtale et tema med andre ord.
- **Funn som endret tidligere tekst:** Høyres program sier «fjerne formuesskatten på arbeidende kapital», ikke hele.
  Budsjettet for 2027 (s. 9) sier at målet er å fjerne den «helt». «Kort fortalt» og «Hvorfor blir det vanskelig?» er
  rettet etter det. Aps program nevner ikke formuesskatt, arv, bolig eller utflytting.
- **Nye vurderinger i Gautes stemme:** «Arbeiderpartiets program sier lite konkret om skatt», avsnittet om at Rødt og
  MDG har mer i programmet enn i budsjettet om fritaksmetoden, og avsnittet om at Venstre «går motsatt vei» om dyre
  boliger. KrF: programmet vil øke skatten på de høyeste inntektene, ikke funnet i budsjettet.
- Kontrollert lokalt på 390 og 1440 punkter: 11 hopplenker, alle har et mål, overskriften lander 96 punkter fra
  toppen (menyen er 65), ni tabeller med ti rader, ingen sidelengs rulling, ett skjema, «Neste»/«Forrige» som før.
  Bygg, `tsc` og `eslint` på de endrede filene går. Siden er rundt 28 skjermer lang på mobil.

## 12. desember 2026 (middag): Oppsummering først, tabellene lukket

- Gautes forslag: hver del på partisiden begynner med en kort oppsummering av hovedforskjellene, og lista med alle
  partiene ligger lukket til leseren åpner den.
- **Tabell-klossen har to nye felt:** «Lukket til leseren åpner den» (`lukket`) og «Teksten på linja som åpner
  tabellen» (`apneTekst`, tomt gir «Vis tabellen»). Tabellen ligger i et vanlig `<details>`-element, så den er i
  siden hele tiden, og åpnes med mus, berøring og tastatur. Innledningen står alltid synlig over. Andre tabeller er
  som før.
- **Partisiden:** hver del har nå tre–fire punkter med hovedforskjellene, så «I dag» og «Kommisjonen foreslo», og
  til slutt linja «Se hva hvert parti vil». Avsnittene som sto under tabellene, er flyttet opp i punktene. Sitatet om
  dissensene i kommisjonen står i teksten under formuesskatt-tabellen. Siden er nå rundt 16 skjermer lang på mobil
  med alt lukket (28 før).
- **Punktene er Claudes oppsummeringer i Gautes stemme.** Han bør lese dem. Særlig: «De seks andre partiene sier nei»
  om arv (KrF og Venstre er svakest belagt), og «Seks partier vil ha lavere eller ingen moms på reparasjoner».
- Nytt i tabellen: Sp vil ha lavere moms på reparasjoner (programmet s. 19).
- Kontrollert lokalt på 390 og 1440 punkter: ni tabeller, alle lukket ved start, åpnes med klikk og med Enter,
  linja er 56 punkter høy, ingen sidelengs rulling, 11 hopplenker, ett skjema. Bygg, `tsc` og `eslint` på de endrede
  filene går.

## 12. desember 2026 (ettermiddag): `/myter` som nyhetsside med bilder

- Gaute ba om at `/myter` bygges om til en nyhetsside «som VG eller NRK», og lastet opp seks bilder fra Unsplash.
  VG og NRK ble åpnet og sett på først: bilde øverst, stor tittel under, én stor toppsak og resten i rader.
- **Sakene i en saksliste har fått tre valgfrie felt: `bilde`, `bildeAlt`, `bildeKreditt`** (også i `.pages.yml`,
  «Bilde til saken»). Har minst én sak bilde, tegnes lista som en nyhetsflate (`Nyhetsflate` og `Sakskort` i
  `src/components/klosser/Klosser.tsx`). Uten bilder er alt som før, så forsiden, Grunnkurset, FrP-sidene og
  skattereformen er uendret.
- **Slik ser flaten ut:** første sak er toppsak (bilde i full bredde, påstanden stort på rosa under). Resten står to
  og to: ett smalt og ett bredt kort, og annenhver rad har det smale til venstre og til høyre. Bildene i samme rad
  er like høye (8:9 i en tredel, 16:9 i to tredeler). Blir en sak alene til slutt, står bildet ved siden av teksten.
  På telefon står alt under hverandre. Hele kortet er trykkbart (lenken ligger på tittelen). Rekkefølgen følger
  lista i Pages CMS, så toppsaken byttes ved å dra en annen sak øverst.
- **Toppen av `/myter`:** tittelen «Myter om norsk politikk» er fortsatt sidens eneste h1, men liten, med ingressen
  under. Dato og «Del» står til høyre på brede skjermer og under sakene på telefon. Sakstitlene er h2.
- **Bildene** ligger i `public/bilder/myter/` (Finland bruker `public/bilder/finland-lada.webp` fra før):
  `champagnetarn.webp` (Brett Wharton), `monaco-havn.webp` (Victor He), `pengesekk.webp` (BP Miller),
  `valgurne.webp` (Arnaud Jaegers) og `sveits-flagg.webp` (Thiago de Andrade). Fotografnavnene er lest ut av
  filnavnene fra Unsplash. Krediteringene samles i én linje under sakene («A, B og C / Unsplash»).
- **`sveits-flagg.webp` er ikke i bruk ennå.** Det er til Sveits-myten, som er utkast og ikke står i lista. Når den
  publiseres: legg saken inn i lista på `/myter` og velg bildet på saken.
- **Runde 2 samme ettermiddag, etter at Gaute hadde sett skjermbildene:**
  - Han byttet to bilder: trappa ut med veggmaleriet av pengesekken, og Tjuvholmen («litt grått») ut med ett av to
    nye. Claude valgte havnen i Monaco framfor glasset og solbrillene ved bassenget. `trapp.webp` og
    `tjuvholmen.webp` er slettet.
  - **Pengesekk-bildet er et foto av et veggmaleri signert «ALEC».** Unsplash-lisensen gjelder fotoet, ikke
    kunstverket på veggen. Gaute er varslet.
  - Han ville ha champagneglassene høyt oppe. Rekkefølgen er nå Finland, skattekutt (champagne), de rike betaler
    mer (Monaco), høyest andel skatt (pengesekk), Høyres og FrPs velgere (valgurne). «Neste myte» følger samme
    rekkefølge. Første rad har nå det brede kortet til venstre, så champagnebildet er bredt.
  - **Påmeldingen til nyhetsbrevet står inne i flaten, etter sak tre** (`nyhetsbrevIFlaten` og `NyhetsbrevIFlaten`).
    Regelen: oversikt der sakene har bilder, minst fire saker, og en `nyhetsbrev`-kloss rett etter lista. Klossen
    står fortsatt på samme sted i Pages CMS, og teksten redigeres der. På telefon vises bare overskriften og skjemaet.
  - **Merke på bildene:** nytt felt på sakslista, «Merke på bildene» (`kortmerke`), satt til «Myte» på `/myter`.
  - **Nytt felt på hver sak, «Viktigste del av bildet» (`bildeFokus`):** midten, venstre, høyre, toppen eller bunnen.
    Styrer hvilken del som blir med når bildet beskjæres. Brukt på pengesekken (venstre) og Monaco (høyre).
  - **Delingsbildet for en nyhetsside** (`lagNyhetsbilde` i `src/lib/delingsbilde.tsx`) viser toppsaken: sidens
    tittel og påstanden på rosa til venstre, bildet til høyre. Det følger første sak i lista. Andre oversikter har
    det hvite bildet med sakene som før.
  - **Lagt ut på `master` 12. desember ca. kl. 15.25**, etter at Gaute skrev «Legg den ut live». Sikkerhetsfilteret i
    arbeidsmiljøet stoppet to forsøk før det, så alt lå først på greina `utkast/myter-nyhetsside`.
- Kontrollert lokalt på 390, 800 og 1440 punkter: én h1, fem saker med riktige lenker, alle bildene lastes, ingen
  sidelengs rulling, ett skjema, klikk på et bilde åpner saken, synlig fokus med tastatur, «Neste myte» som før.
  Forsiden, Grunnkurset og en myteside er uendret. Bygg, `tsc` og `eslint` på de endrede filene går.

## 12. desember 2026 (ca. 15.40): minibilder i mytelista på forsiden

- Gaute spurte om de tre mytene i lista på forsiden kunne få små bilder ved siden av teksten, uten at siden blir
  lengre, og om det blir for smått på mobil.
- **Løsningen:** saker med bilde i en vanlig saksrad (`Saksrader`, brukt i toppseksjonen på forsiden) får et lite
  kvadratisk bilde til høyre (`Minibilde`): 84 punkter på telefon, 104 på større skjermer. Teksten flyter rundt
  bildet. Bildet peker samme sted som tittelen. `content/forside.md` har fått `bilde` og `bildeFokus` på de tre
  sakene (Monaco, champagne, pengesekk).
- Målt lokalt: lista blir 55 punkter høyere på telefon (543 → 598) og 56 på PC (392 → 448). Ingen sidelengs rulling.
- Lagt ut på `master` etter at Gaute sa «Ja, gjør det» til å legge det ut.

## 11. desember 2026: FrP-sidene skrevet nærmere Gautes egne ord fra Instagram (lagt inn som utkast 12. desember)

- Gaute spurte om noen av FrP-sakene er noe han har skrevet om direkte på Instagram, og ba om at sidene det gjelder,
  tar utgangspunkt i språket hans der. Lest i nettleseren hans (bare lesing): alle innlegg fra 30. september til
  6. desember 2026. Tre handler direkte om FrP:
  - 6. desember (DgnP5SGDa2H), «FrP skuffer sine egne», ni bilder: formuesskatt, bompenger («landeveisrøveri»),
    eiendomsskatt, pensjonistparene, 90 mrd. Det er samme stoff som `/kommentar-frp`.
  - 13. november (DfsVnUkjERl), «FrP vil kutte i staten. Ved å innføre mer byråkrati», sju bilder.
  - 4. oktober (DeFjkofDClf), «Hei FrP! Lovde ikke dere velgerne krig mot byråkratiet?», seks bilder.
  Ingen innlegg funnet om Altea, First House, Solberg om Listhaug, datasentre, distriktene, fagforeningsfradraget,
  drivstoffavgifter eller strømkabler. Karusellene om bompenger og debattvegring som er laget i Figma, ligger ikke ute.
- Endret, med setninger hentet fra bildene og bildetekstene:
  - `frp-bompenger`: «Hva FrP lover nå» og siste avsnitt i «Oppsummert» (landeveisrøveri, «under en tidel»,
    18,1 av 19,8 mrd.). Tallene er de samme som i `/kommentar-frp`.
  - `frp-eiendomsskatt`: «Hva FrP lover nå» (ikke nevnt i budsjettet, kommunene må kompenseres, 0 kroner).
  - `frp-pensjon`: ny bolk «Hva FrP lover nå» om avkortingen for gifte og samboende (rundt 6 mrd., 0 kroner).
    Tallet 603 200 pensjonister fra bildet er ikke med, fordi det ikke er kontrollert.
  - `frp-byrakrati` (som Gaute selv skrev om i Pages CMS 9. desember): to nye bolker foran oppsummeringen.
    «Lovde ikke FrP krig mot byråkratiet?»: Anundsens kronikk (Dagbladet), Difi-rapporten fra 2016 og Aftenposten
    3. mai 2017 om 1 000 nye byråkrater (gjengitt i Stortinget 11. juni 2018). «Mye å hente i helse og utdanning?
    Enig. Start her»: sykehusene og jernbanen.
- **Utelatt fordi det ikke er kontrollert:** sitatet «Vi må ha byråkrati …» (TV 2, 18.03.2015), overskriften «Nå vil
  de slutte fred», at professorer bruker dobbelt så mye tid på søknader som i 2010, og at prisen per
  passasjerkilometer økte 14 prosent. «11 direktører ble til 49» er med, uten lenke (NRK 2019 ifølge Gautes notater).
- **Uoverensstemmelser som ikke er rettet:** karusellen sier at fem av ti forslag er økt rapportering, siden sier
  fire (og to nye faste oppgaver). Karusellen sier at utvalg koster rundt 160 millioner i året (DN), bildeteksten
  6. desember 140–160, `/kommentar-frp` rundt 140, og `frp-byrakrati` «litt over 100 millioner» (Altinget).
- Alle fire sidene er fortsatt `utkast: true`.

## 11. desember 2026: utkast til FrP-side om jernbanereformen (lagt inn som utkast 12. desember)

- Gaute ba om saken om jernbanen «med samme instruks som før»: bygg på hans egen tekst, forklar godt, ikke si mer
  enn nødvendig. Siden er `content/sider/frp-jernbanereformen.md`, `utkast: true`, laget av
  `/home/claude/skript/lag_jernbane.py`. Den er lagt inn i lista «Hva FrP gjorde i regjering» på `/frp` (som også er utkast).
- Bygget på karusellen 9. juni 2026 (Instagram DZYY8YDjBdR, sju bilder: «Hvordan det begynte» og «Hvordan det endte»)
  med bildetekst, og bildet om jernbanen i karusellen 13. november. Ingress, mellomtitlene om Go-Ahead, «I åresvis
  påstod de …», «Kanskje uendelig dobling i antall navnebytter», avsnittene om Storbritannia og ideologi og
  oppsummeringen er Gautes ord.
- Søkeord (Google-forslag): «jernbanereformen skulle spare milliarder» (tittelen), «privatisering av jernbanen norge»,
  «hvem privatiserte jernbanen», «evaluering jernbanereformen». Ingen søker på «hva er jernbanereformen», men
  mellomtittelen forklarer ordet.
- Kontrollert mot kilden:
  - 14 prosent: Stortingets utredningsseksjon, notat 2025285 (22.12.2025), tabell 3: 1,11 kr per passasjerkilometer
    i 2016 og 1,26 i 2024, i 2024-kroner. Tabell 2: 4,1 og 4,9 mrd. Notatet er lest som PDF.
  - 11 → 49 direktører: saksordfører Geir Adelsten Iversen (Sp) i Stortinget 11. april 2024, og Altinget. NRK-saken
    fra 2019 er ikke lest.
  - Go-Ahead: 2 005 avvik og 83 alvorlige (TU 11.3.2026), 470 mill. på buss og taxi (TU etter NRK), målet 1,3 mill.
    reisende og rundt 700 000 (TU), gir seg i 2027 (TU). 150 mot 486 mill. og over 3 mrd. på ti år: Innst. 422 S (2018–2019).
  - Solvik-Olsen «redusere kostnadene og øke kvaliteten»: pressemelding 2. mai 2017. FrP, H og V om «et bedre
    togtilbud»: Innst. 212 S (2024–2025). Stordalen (FrP) om «uaktuelt» og direktører som «ikke var synlige»:
    Stortinget 24. april 2025.
- **Ikke kontrollert:** ordlyden i Dale-sitatet (hentet fra skjermbildet av pressemeldingen i karusellen;
  pressemeldingen finnes, men regjeringen.no lot seg ikke lese herfra). Påstanden om at privatiseringen i Storbritannia
  var «en fullstendig fiasko» er Gautes vurdering.
- **Utelatt fra karusellen:** Solvik-Olsens kronikk i Aftenposten 28.07.2018 (ikke funnet), «flere forsinkelser» og
  «oftere buss for tog» (ingen landstall funnet; siden bruker beløpet for Sørlandsbanen i stedet).
- Tittelen i toppfeltet har mykt bindestrek i «Jernbane-reformen», så ordet deles riktig på mobil.
- 12. desember: Gaute sa ja til å legge de fire endrede FrP-sidene og jernbanesiden inn på master som utkast.

## 12. desember 2026 (ca. 16.40): myteside «Eser den norske staten ut?» (publisert ca. kl. 17.10)

- Gaute spurte om «staten eser ut» er noe folk søker på, og sa ja til et utkast bygd på karusellen hans fra
  6. september 2026 (instagram.com/p/Dc9ULfSjB5h, åtte slides) og teksten han skrev til den.
- **Søk (sjekket i Googles autofullføring og toppresultater):** ingen forslag på «staten eser» eller «vokser offentlig
  sektor». Det folk skriver, er «hvor stor er offentlig sektor i norge», «offentlige utgifter som andel av bnp»,
  «offentlig sektor norge vs sverige», «antall offentlig ansatte i norge» og «hvor mange byråkrater er det i norge».
  På «eser staten ut» ligger nesten bare meningsinnlegg som hevder det (Unge Høyre, DN, Finansavisen, Dagbladet Børsen).
- **`content/sider/eser-staten-ut.md` (utkast).** Følger karusellen slide for slide, med Gautes formuleringer fra
  slidene og innleggsteksten. Overlinje «Myter om norsk politikk», «Kort fortalt», og knapp tilbake til `/myter`.
  Siden står ikke i listene på `/myter` og forsiden, og har ikke bilde.
- **Tall og hva som er kontrollert:**
  - Skattenivået (43, 47 og 41 prosent i 1978, 2000 og 2024) er regnet ut på nytt av Claude fra SSB tabell 14671
    (skatt på inntekt og formue, avgifter, kapitalskatter og trygde- og pensjonspremier, uten petroleumsskattene) delt
    på BNP for Fastlands-Norge i løpende priser (tabell 09189): 43,4, 46,9 og 40,7. Karusellen hadde 44, 47 og 41.
    Avviket i 1978 skyldes trolig reviderte tall. Snittet 2000–2009 (44,2) stemmer med SSBs egen omtale (44,3).
  - 16,9 → 13,8 prosent i avgifter, «rundt 30 prosent» offentlig ansatte siden tidlig på 1990-tallet, veksten i sykehus
    og kommunal omsorg, og 55,6 → 58,2 prosent offentlige utgifter av petroleumskorrigert BNI (tabell 4.1) er fra
    oppslag i SSB Rapporter 2025/8 (Slettebø) gjennom hente-verktøyet. Claude har ikke lest rapporten i sin helhet.
  - «Rundt 3 prosent» → «under 1 prosent» for bilavgiftene og «rundt 17 prosent» ansatte i 1970 er lest av figurene
    (3.2 og 4.5) slik de står i karusellen, ikke fra tall i teksten.
  - 542 mrd. kr i oljepengebruk i 2025 er bekreftet mot Finansdepartementets pressemelding 15. mai 2025.
  - Ikke kontrollert: det Holmøy og Slettebø skriver i «For rikt for hvem?» (gjengitt etter Gautes tekst), og at
    momsfritaket for elbiler fases ut (Gautes tekst). SSB-rapporten nevner pensjoner som forklaring på utgiftsveksten,
    ikke Ukraina og forsvar.
- **Endret fra karusellen:** slide 6 sier «offentlig forbruk». Figuren viser samlede offentlige utgifter, så siden
  bruker «offentlige utgifter».
- **Publisert 12. desember ca. kl. 17.10**, etter at Gaute skrev «Du kan legge det ut live på sida» og ba om
  Svenneby-sitatet og bildet av babyen med kaka (førstesliden i karusellen).
  - Sitatet står øverst, rett under «Kort fortalt»: «Staten eser ut samtidig som folk flest må snu på krona. Det er
    urimelig.» Det er overskriften på Ola Svennebys debattinnlegg i Aftenposten i august 2025, da han var leder i
    Unge Høyre (han er nestleder i Høyre fra februar 2026). Ordlyden er kontrollert mot Gautes skjermbilde og mot
    Aftenpostens overskrift. Lenken står i kildelista.
  - Siden står nå sist i lista på `/myter` som «Staten eser ut.», med `public/bilder/myter/kake.webp`
    (Foto: Henley Design Studio / Unsplash, fokus venstre). Teksten på kortet er skrevet av Claude: «Da burde
    skattene ha økt, og stadig flere jobbet i det offentlige. Se hva tallene viser.» Med seks saker står den
    siste alene i full bredde med bildet ved siden av teksten.
  - Siden står ikke i lista på forsiden (den viser tre myter). Selve artikkelen har ikke bilde, som de andre mytene.
  - «Neste myte»: fra Høyre/FrP-velgerne til denne, og fra denne til Finland.
- Kontrollert lokalt på 390 og 1440 punkter: seks saker på `/myter`, alle bildene lastes, ett skjema, ingen sidelengs
  rulling. Siden er ikke lenger merket utkast eller noindex.

## 12. desember 2026 (ca. 17.20): linja over tittelen lenker tilbake til oversikten

- Gaute ba om at den lille linja øverst på mytesidene, «Myter om norsk politikk», blir klikkbar og går tilbake til
  `/myter`, så leseren har en vei tilbake.
- **Løsningen gjelder alle sider som hører til en oversikt** (`forelderSide`): navnet på oversikten i linja over
  tittelen er en understreket lenke med pil foran, «← Myter om norsk politikk». Det som står etter navnet, er
  vanlig tekst («← Grunnkurs i økonomisk ulikhet, leksjon 1 av 8»: bare navnet er lenke). Gjelder mytene,
  leksjonene i Grunnkurset og sakene under skattereformen. Sider uten oversikt (Om, kommentarene, FrP-sidene) er
  uendret. Teksten i linja redigeres som før i Pages CMS.
- Koden: `oversikt` i `KlossKontekst` og toppfeltet i `src/components/klosser/Klosser.tsx`, og
  `src/app/(site)/[side]/page.tsx`. Klikk måles i Umami som `overlinje-til-oversikt`.
- Kontrollert lokalt på 390 punkter: lenken går til riktig oversikt, trykkflaten er 39 punkter høy, og sider uten
  oversikt har ingen lenke. Bygg, `tsc` og `eslint` på de endrede filene går.
- Lagt ut på `master` etter at Gaute svarte ja på spørsmålet om å legge det ut.

## 12. desember 2026 (kveld): Rettinger på skattereform-sidene, og et arkiv med Gautes egne tekster

- **Gautes instrukser, punkt for punkt (alle sidene er fortsatt `utkast: true`):**
  1. `/hva-foreslar-regjeringen-i-skattereformen` sier nå tydelig «Det vet vi ikke ennå» i ingress, «Kort fortalt» og
     beskrivelse. Egen påmeldingskloss rett under «Kort fortalt»: «Få beskjed når sida blir oppdatert». Den lover en
     e-post den dagen forslaget kommer. **Gaute må altså sende nyhetsbrev den dagen.** Siden har én påmelding (ingen
     ekstra nederst).
  2. `/hva-er-fritaksmetoden` forklarer treprosentregelen (3 prosent av utbyttet, 0,66 prosent i skatt, ikke i konsern
     over 90 prosent). Kilde: Skatteetaten, lagt i kildelista. Lenker til partisiden, `#holdingselskaper-og-skattehull`.
  3. Gaute: Høyre og FrP har begge sagt at de vil fjerne formuesskatten helt, og det overstyrer programmet.
     Partisiden sier nå «Høyre og FrP vil fjerne den helt. KrF og Venstre vil fjerne den på aksjer og bedrifter». Raden
     for Høyre i tabellen viser fortsatt både programmet og budsjettet.
  4. Bunnfradraget står med 2027-tall overalt: 1,99 millioner kroner (regjeringens forslag for 2027,
     `scripts/typetilfeller/regler2027.json`; ikke kontrollert mot det endelige vedtaket). Regnestykket på
     `/hvem-tjener-pa-lavere-formuesskatt` er regnet på nytt: 10 mill. kr i aksjer gir 60 100 kr i skatt i 2027 og et
     kutt på 100 kr (før 1 000 kr), 50 mill. kr gir 398 600 kr.
  5. og 6. Lekkasjen om 0,75 prosent og regnestykket står som før. Gaute har sagt at det er greit.
- **Arkivet med Gautes egne tekster ligger IKKE i repoet, fordi repoet er offentlig.** Det er et privat dokument:
  «Tekstarkiv: Gautes egne tekster», https://claude.ai/artifact/MXmQ84WLV9Z9LPeiu1MvdP (leses med docs-verktøyene).
  Det har en oversikt over hvor tekstene ligger, og full tekst fra tre karuseller, hentet fra Figma: «Betaler de rike
  mer skatt i Norge?» (`gKCVL3pebncaoxJ0mDFhjQ`), «Hvor mye lavere skatt kunne du fått?» (`jOkgk2znR6B8rqCD6fgtid`) og
  skjermingsfradraget (`lxCdB1XPVwf1iQ1CwAJiLq`).
- **Enkleste vei til tekstene hans:** teksten på bildene leses rett fra Figma med ett `use_figma`-kall per fil
  (les alle tekstlag per ramme, sortert ovenfra og ned). Nyhetsbrevene leses fra Beehiiv. Bare bildetekstene og hva
  som faktisk ble publisert, finnes kun på Instagram. Ikke les Instagram i nettleseren på nytt uten å lagre teksten i
  arkivet.
- **Setninger hentet fra karusellen om de rikeste, lagt inn på to sider:** ingressen og andre avsnitt i «Hvorfor
  betaler de rikeste så lite?» og siste avsnitt i «Oppsummert» på `/skattehull-skattekommisjonen-ikke-tetter`, og
  siste avsnitt på `/hvem-tjener-pa-lavere-formuesskatt` («De rikeste bør få høyere skatt, så vi andre kan få
  lavere skatt»).
- **Fra karusellene, men IKKE lagt inn, fordi tallene ikke er kontrollert mot studien i denne økta:** at under
  2 prosent av milliardærenes inntekt står på selvangivelsen, at unoterte aksjer verdsettes til rundt en tredjedel
  av reell verdi, USAs skatt på holdingselskaper fra 1934, og de to løsningene (43 og 41 prosent).

- Utrullingen av dc22c77 feilet hos Vercel (årsaken er ikke sett, loggen er ikke tilgjengelig herfra; koden bygger lokalt). En tom commit (c8bb43c) rullet ut uten feil, og sidene er kontrollert på nett etterpå.

## 12. desember 2026 (kveld): Sveits-myten er lagt ut

- `/flyttet-milliardaerene-til-sveits-pa-grunn-av-formuesskatten` er publisert (`utkast: false`) etter at Gaute sa
  «Ja, legg ut Sveits-myten». Teksten er ikke endret. Gaute har fått beskjed om de tre stedene som avviker fra
  karusellen (42 mrd. i 2023, «flere titalls», «veldig tydelig tegn»).
- Den er sjuende sak på `/myter`, med `public/bilder/myter/sveits-flagg.webp` (Foto: Thiago de Andrade / Unsplash,
  `bildeFokus: hoyre`). Tittelen på kortet («Milliardærene flyttet til Sveits på grunn av formuesskatten.») og
  ingressen («De flyttet mens et skattehull sto åpent. Se hvor mye skatt de slapp unna.») er skrevet av Claude, første
  setning er Gautes.
- «Neste myte»-rekka: … → «Staten eser ut» → Sveits → Finland.
- Kontrollert lokalt på 390 og 1440 punkter: sju saker med riktige lenker, sju bilder lastet, ett skjema, ingen
  sideveis rulling.
- **700 000-siden (fortsatt utkast):** Sitatet fra arbeidsminister Stenseng er kontrollert mot pressemeldingen
  11. august 2026. Begge setningene står der ordrett («Det er likevel altfor mange som står utenfor arbeid og utdanning
  i Norge.» og «Jeg mener det er en av de største utfordringene vi har.»). Spetalen-sitatet er ifølge Gaute fra et
  intervju med Gutta før valget i 2025. Claude har ikke funnet opptaket.

## 12. desember 2026 (kveld, del 2): Fire poeng fra karusellen kontrollert mot studien og lagt inn

- Studien er lastet ned og lest som tekst: Ring, Seim og Zucman (2026), `https://gabriel-zucman.eu/files/RSZ2026.pdf`
  (70 sider). Det som er kontrollert:
  - **USA:** «Personal Holding Company tax» ble innført i 1934, 20 prosent på inntekt som ikke deles ut (trykt s. 1 og 11; s. 3 og 13 i PDF-en).
  - **Skattbar andel:** for de 0,0005 prosent med høyest inntekt er «less than 5%» av inntekten gjenstand for
    personlig inntektsskatt (trykt s. 3). For de 0,0002 prosent rikeste i USA er det 40 prosent (trykt s. 28). Karusellen sier
    «under 2 prosent» (lest av figur 5b). Sidene bruker studiens egne ord: under 5 prosent.
  - **De to løsningene** står i konklusjonen (s. 29–30): formuesskatt på full markedsverdi med 2 prosent over
    50 mill. kr, og skatt på alt selskapsoverskudd som eierens inntekt. **43 og 41 prosent er lest av figur 11a**
    (oransje og blå firkant-linje i gruppen helt til høyre). De står ikke i teksten. Sidene sier «rundt» og at tallene
    er lest av figuren. Forskerne skriver at en skatt bare på holdingselskaper gir mindre enn de to brede løsningene.
  - **Unoterte aksjer:** NOU 2026: 9 kap. 6.5.2 (lest gjennom hente-verktøyet): kommisjonen foreslår ingen endring i
    den generelle verdsettelsen av ikke-børsnoterte aksjer, bare å fjerne rabatten (80 → 100 prosent av skattemessig
    formuesverdi). «Cirka en tredjedel» er SSB Rapporter 2022/31, slik det står på `/formuesfordelingen-i-norge`.
    Ikke slått opp på nytt i SSB-rapporten.
- **Lagt inn:** ny bolk «Hva kunne vært gjort?» og setningen om under 5 prosent på
  `/skattehull-skattekommisjonen-ikke-tetter`; avsnitt om rabatten kommisjonen ikke rører på
  `/hvem-tjener-pa-lavere-formuesskatt` og `/hva-er-verdsettelsesrabatt` (SSB-rapporten lagt i kildelistene).
  «Det kan vi også gjøre i Norge» og «Formuesskatten kunne vært en viktig skatt på de rike …» er Gautes egne setninger
  fra karusellen. «Skattekommisjonen foreslo ingen av delene» er Claudes setning.
- **Tekstarkivet** har nå en oversikt over 15 Figma-filer med filnøkkel og antall bilder. Full tekst er bare kopiert
  for tre. Resten leses fra Figma ved behov (Gaute redigerer teksten der selv). Fila om skjult eierskap bygger på
  materiale merket konfidensielt og er ikke lest inn.
- **Bildetekstene på Instagram er ikke hentet.** Anbefalt vei: Instagrams egen eksport av kontoen, som Gaute laster
  opp i chatten. Ikke hent dem med skript mot Instagram.

## 12. desember 2026 (kveld): 700 000-myten er lagt ut

- Gaute foreslo et bilde av en folkemengde (Unsplash, filnavn `buddy-an-SNwAVQ97KtI-unsplash.jpg`, fotografens navn
  er lest fra filnavnet): `public/bilder/myter/handlegate-folkemengde.webp`. Første forslag var klippet til bare
  folkemengden, uten reklameskiltene med ansikter og japansk tekst.
- På greina er `/700-000-utenfor-arbeidslivet` satt til `utkast: false` og lagt inn som åttende sak på `/myter`.
  Tittel og ingress på kortet er satt sammen av Gautes egne setninger fra siden.
- Spetalen-sitatet har fått kilde i teksten: «i et intervju med Gutta før valget i 2025» (Gautes opplysning).
- Gaute syntes utsnittet med bare folkemengden så «fengselsaktig» ut (skyggene fra gjerdet foran) og ville ha med
  bygningene og reklameskiltene. Bildet er derfor **hele** bildet, ikke klippet. Det er Gautes valg at skiltene med
  ansikter er med.
- Lagt ut på `master` etter at Gaute svarte «Legg det ut ja».

## 12. desember 2026 (kveld): Tall per ytelse på 700 000-siden

- Gaute ba om tall for uføretrygd, dagpenger, AAP og én ytelse til under «Hvor mange er på Nav?», og om å kutte
  setningen om at 457 000 får en trygd. Setningene er hans egne, med tallene fylt inn.
- **Fordelingen per ytelse finnes bare for 2024.** Navs presentasjon for 2025 (15 sider), tabellen (xlsx),
  pressemeldingen og statistikksiden har den ikke. Tallene er lest av side 12 i Navs presentasjon for 2024 (22 sider,
  hentet fra Kudos): uføretrygd 288 569, AAP 82 120, sosialhjelp 38 192, dagpenger 25 042, introduksjonsstønad 13 806,
  sykepenger 9 826, tiltakspenger 3 521, KVP 3 436, enslig forsørger 1 538. Summen er 466 050 («kun trygd» i 2024).
  Hver person telles én gang, i prioritert rekkefølge med uføretrygd først.
- Setningen «Tallene for hver ytelse er fra Navs oversikt for utgangen av 2024 …» er Claudes. «av de 700 000» er lagt
  til i Gautes setning, fordi 373 000 fikk uføretrygd i alt i desember 2024.
- **Parentesen om uføre i jobb:** Gaute foreslo «de 80 000». Kilden gir rundt 70 000: 18,6 prosent av 376 300 med
  uførevedtak var registrert med arbeidsforhold i september 2024 (Navs statistikknotat for 2024, s. 17, figur 13).
  70 000 er Claudes utregning. Forskjellen mellom 373 000 og 289 000 (84 000) rommer også uføre i utlandet og uføre
  utenfor aldersgruppen 20–66 år. Gaute har fått beskjed.
- Lagt ut på `master` etter at Gaute skrev «kan du bare legge ut».

## 12. desember 2026 (kveld): Instagram-arkivet (privat side, ikke i dette repoet)

- Gaute lastet opp Instagrams egen eksport av @valgogpolitikk (zip, 162 MB) og ba om alt samlet på et sted som er
  lett å bruke. Han foreslo en passordside på valgogpolitikk.no. **Det ble ikke gjort, fordi dette repoet er åpent.**
  Arkivet er en privat artifakt: https://claude.ai/artifact/M9gcRLZGBozpaCyJifVnNg (bare Gaute ser den).
- Innhold: 65 innlegg med bildetekst (55 publiserte, 10 arkiverte, 12. juli 2025 til 6. desember 2026), 549 slides
  som bilder, 24 reels og 57 historier med tall, 613 egne kommentarer, nye følgere per uke, og Instagrams sammendrag
  for kontoen. Faner: Innlegg, Reels, Historier, Kommentarer, Følgere, Kontotall. Søk i all tekst.
- **Slik leser en ny Claude-økt dataene:** artifaktens filer `data/innlegg.json`, `data/kommentarer.json`,
  `data/reels.json`, `data/historier.json`, `data/folgere.json`, `data/konto.json` (filverktøyene for artifakter).
  Bildene ligger pakket per innlegg i `bilder/<id>.json`.
- **Teksten på slidene er maskinlest** (tesseract, norsk) fra bildene. Rekkefølgen på linjer kan være feil, og tekst
  oppå foto eller i grafer kan mangle. Sjekk mot bildet, eller mot Figma der fila er kjent, før teksten brukes.
- «Nye følgere på tre døgn» er antall nåværende følgere som begynte å følge de første 72 timene etter innlegget.
  Det viser sammenfall, ikke årsak. Innlegg som kom tett, deler de samme følgerne. De som har sluttet å følge, er
  ikke med i Instagrams liste.
- Tall for hvert enkelt innlegg (rekkevidde, likerklikk) finnes ikke i eksporten, bare for reels og historier.
- **Privat innhold er ikke åpnet og ikke lagt i arkivet:** meldinger (49 samtaler, 20 forespørsler), likerklikk,
  søk, innlogginger, posisjon og betalingsinformasjon. Følgerlista er bare brukt som antall per dag, uten navn.
- Punktlista «Slik svarer du i kommentarfeltet» på Kommentarer-fanen er Claudes oppsummering, bygd på opptelling
  av ord i de 613 kommentarene. Gaute har ikke gått gjennom den.
- Tekstarkiv-dokumentet (https://claude.ai/artifact/MXmQ84WLV9Z9LPeiu1MvdP) peker nå til Instagram-arkivet.
  Nye innlegg etter 6. desember 2026 krever en ny eksport.
- Samme kveld, i Figma-fila «Spetalen - enkel»: siste slide fikk bilde av /myter og lenketekst, slidene heter
  «Spetalen - 01» til «Spetalen - 13», og gamle slide 10 er satt til side (ikke slettet).

## 12. desember 2026 (kveld, del 3): Gautes språk fra Instagram lagt inn i utkastene

Gaute ba om en gjennomgang av de upubliserte sidene mot Instagram-arkivet, for at språket skal bli mer hans.

**Stemmeprofil (bygd på 65 bildetekster og 613 kommentarer, 50 000 ord).** Hele profilen står i tekstarkivet
(https://claude.ai/artifact/MXmQ84WLV9Z9LPeiu1MvdP, «Slik skriver Gaute»). Det viktigste:

- Han skriver «en» (767) og ikke «man» (1), «syns» (102) og ikke «synes» (3), «frem» (23) og aldri «fram»,
  «høyresida/venstresida». Han skriver nesten aldri «ifølge» (1), men «X sier at», «X viser at», «tyder på at».
  Aldri «nemlig» eller «imidlertid».
- Setningene hans har 15 ord i median. Hver femte er under 8 ord, hver femte over 25. Claudes utkast lå på 6–10.
  Han binder sammen med «men», «så», «fordi» og «også», og bruker «jo», «altså», «veldig», «kanskje» og «litt».
- Han skriver i jeg-form («Jeg tror», «syns jeg») og sier fra når han er usikker.
- Faste uttrykk: «oss andre», «vanlige folk», «de som eier og de som arbeider for lønn», «sørge for at»,
  «sno seg unna», «problemet er bare at», «Rettferdig? Absolutt ikke».
- Nettsidas regel om «prosent» med hardt mellomrom står fast, selv om han skriver «%» på Instagram.

**Gjort i utkastene (alle er fortsatt `utkast: true`):**

- «fram» er byttet til «frem» 36 steder i 14 utkast som bare Claude har skrevet. Sitater og lenker er ikke rørt.
  Ikke rørt: `frp`, `frp-byrakrati` og `frp-datasentre` (Gaute har redigert dem selv), og de publiserte sidene.
- «ifølge» er skrevet om 18 steder (skattereform-sidene, first-house, solberg, strømkabler, bompenger, uføre).
- Gautes egne setninger fra Instagram er lagt inn, og er meninger han må stå for:
  - `skattehull-…`: «Den store forskjellen … ikke mellom legen og butikkmedarbeideren …» og «Det er den
    grunnleggende skjevheten» (bildetekst 20. april 2026).
  - `hvem-tjener-…`: «Formuesskatten er ikke hellig for meg …» (17. juni 2026) og «De rikeste er de som betaler
    minst skatt, men likevel klager de …» (20. april 2026).
  - `hva-er-fritaksmetoden` og `holdingselskap-og-utsatt-skatt`: «Vi som er lønnsmottakere, må selvfølgelig betale
    full skatt …» og «Rettferdig? Absolutt ikke, men dette er altså systemet vi har» (11. september 2026).
  - `hva-er-verdsettelsesrabatt`: «Her burde Finansdepartementet funnet en annen løsning …» (20. april 2026).
- `privat-forbruk-i-selskaper` var bare stikkord. «Hovedpoenget» er nå satt sammen av bildetekstene hans fra
  18. april og 31. august 2026. **Tallene (36 og 31 prosent, Leite 2024) er ikke kontrollert mot kilden** og er
  merket [Sjekk]. Plassholderen for Skatteetatens kontroller står igjen.

**Forslag som ikke er lagt inn (Gaute avgjør):**

- Skjermingsfradraget: «Cirka 28 millioner i innskutt kapital gir 1 million skattefritt» (11. september 2026).
  Passer i `skattehull-…`. Skjermingsrenta må sjekkes først.
- «Dette er nesten så typisk Ap som det går an å bli …» (17. juni 2026). Passer i «Hvorfor blir det vanskelig?»
  på partisiden.
- Demokrati-argumentet (14. august 2026): makt som samles hos de rikeste, og kampanjer med feilinformasjon.
- Lån med sikkerhet i aksjer som et eget skattehull (11. september 2026). Trenger kilde.
- Jernbanen (28. mars 2026): 12,7 milliarder skulle spares, nesten 5 milliarder i engangsutgifter, hvert fjerde
  tog forsinket eller innstilt, kritikk fra Riksrevisjonen. Trenger kilder før det kan inn i `frp-jernbanereformen`.
- Strømkablene (reel 28. juli 2025): Tord Lien om høyere priser, og Acer. Trenger kilder.
- Uføre (1. mars 2026): diskriminering, mangel på deltidsstillinger og universell utforming. Passer som avslutning
  i `oker-andelen-ufore`.
- **Ikke brukt:** «vanlige folk skal betale for formuesskattekuttet gjennom økt moms» (17. juni 2026). Det bygde på
  lekkasjer. I den ferdige rapporten betaler momsøkningen for lavere skatt på lønn, ikke for formuesskatten.
- De publiserte sidene har «fram» 5 steder, «ifølge» 3, «man» 5 og «synes» 1. Ikke endret.

Kontroll: `npx next build` går gjennom. De nye setningene står i de bygde sidene, sidene har fortsatt noindex, og
alle 29 utkast er fortsatt utkast. Sidene er ikke åpnet i nettleser etter endringen.

## 12. desember 2026 (kveld, del 4): Setningsrytmen på de ni skattereform-sidene

- Gaute sa ja til å få setningsrytmen skrevet om på de ni skattereform-utkastene, etter stemmeprofilen over.
- 69 steder er korte setninger bundet sammen med «men», «og», «så», «mens», «fordi» eller kolon. Ingen tall, lenker,
  tabeller, punktlister eller «Kort fortalt» er endret. «Resten av oss» er blitt «vi andre», og «Problemet er bare
  at» er brukt to steder.
- Ord per setning i løpende tekst, median før og etter: skattekommisjonen 11 → 15, forslagene 8 → 11,
  skattehullene 12 → 13, regjeringen 10 → 15, hvem tjener 11 → 14, verdsettelsesrabatt 11 → 11,5,
  fritaksmetoden 10 → 13, partiene 12 → 12, oversikten 8 → 8 (snittet gikk fra 9,5 til 11,4). Gaute ligger på 15.
- Skriptet og lista over alle byttene ligger i Claudes arbeidsområde (`/home/claude/stemme/rytme.json`), ikke i repoet.
- Alle ni er fortsatt `utkast: true`. Bygget går gjennom. Sidene er ikke åpnet i nettleser.

## 12. desember 2026 (kveld, del 5): FrP-utkastene etter Gautes egne FrP-tekster

- Gaute ba Claude først lese det han selv har skrevet om FrP, ta utgangspunkt i det, og så rette resten av
  setningene etter stemmeprofilen. Lest: 196 setninger om FrP fra Instagram (86 i bildetekster, 68 på slides,
  42 i kommentarer), blant annet karusellene 6. desember (alternativt budsjett), 13. november (ti forslag),
  4. oktober («Hei FrP!»), 9. juni og 28. mars (jernbanen) og reelen 28. juli 2025 (strøm).
- Han har skrevet mye om budsjettet, byråkrati og jernbanen. Han har ikke skrevet om pensjon, drivstoff,
  distriktene, fagforeningsfradraget, datasentre, Altea eller First House på Instagram.
- **Hans egne formuleringer lagt inn som avslutninger eller overganger (meninger han må stå for):**
  - `frp-bompenger`: «Så fikk FrP makt, og hva skjedde da?» og «Store ord, altså, men veldig lite konkret.»
  - `frp-eiendomsskatt`: «De har lovet mye, mye mer enn de har dekning for.»
  - `frp-pensjon`: «Er ikke det pinlig da?»
  - `frp-drivstoffavgifter`: «… hvis vi skal ta dem på deres ord (alltid risikabelt med FrP).»
  - `frp-fordelingsprofil`: «Hvorfor slipper FrP unna med dette?»
  - `frp-jernbanereformen`: «Noe å ha i bakhodet neste gang FrP og Høyre lover at de skal «effektivisere».»
  - `frp-stromkabler`: «Problemet er bare at Statnett selv hadde anslått …»
- **Setningsrytmen:** 73 steder i de tolv FrP-utkastene som bare Claude har skrevet. Korte setninger er bundet
  sammen der de var flate opplistinger. Korte poenger som «Eiendomsskatten forsvant ikke. Den spredte seg.» er
  beholdt, fordi han skriver slik på slidene. «makten» er blitt «makta», «dessuten» «også», «selvsagt»
  «selvfølgelig», og «nemlig» og det siste «ifølge» på First House-siden er borte.
- Ikke rørt: `frp`, `frp-byrakrati`, `frp-datasentre` og `listhaug` (Gautes egen tekst), tabeller, nøkkeltall,
  sitater, kilder og tall.
- Ikke lagt inn, trenger kilde: Tord Lien om at høyere strømpriser var ønsket (reel 28. juli 2025).
- Alle er fortsatt `utkast: true`. Bygget går gjennom. Sidene er ikke åpnet i nettleser.

## 12. desember 2026 (ca. 22.30): karusell-endringene i tre FrP-utkast lagt ut på `master`

- Gaute svarte «Gjerne» på spørsmålet om å legge karusell-endringene inn på de tre FrP-utkastene på nettsida
  (`frp-jernbanereformen`, `frp-fagforeningsfradraget`, `frp-byrakrati`). Alle tre er fortsatt `utkast: true`.
- Grenen `utkast/frp-instagram-2` fra i ettermiddag (seksjonen «ca. 18.00») ble **ikke** flettet inn, fordi andre
  økter hadde endret de samme sidene i mellomtiden (del 3 og del 5 over). Endringene er i stedet lagt på nytt oppå
  fersk `master` med `/home/claude/skript/instagram2.py` (gren `utkast/frp-instagram-3`), så ingenting av det de
  andre øktene gjorde er skrevet over. Innholdet og kontrollene er de samme som i seksjonen «ca. 18.00», med disse
  forskjellene:
  - «ifølge» er ikke brukt (stemmeprofilen): «… kostet 280 millioner kroner, sa styrelederen i NSB» og «Det viser
    en studie fra to forskere i IMF».
  - Setningen «Noe å ha i bakhodet neste gang FrP og Høyre lover at de skal "effektivisere"» sto allerede i
    oppsummeringen på jernbanesiden (del 5), og er ikke lagt inn én gang til.
  - På fagforeningssiden er de to avsnittene som sto fra før, beholdt slik de sto på `master`. Gautes tekst og
    «Hva forskningen sier» står mellom dem.
- Bygget går gjennom.

## 13. desember 2026: Analyse-fane i Instagram-arkivet

- Gaute spurte hva Instagram-tekstene viser om temaer, vinklinger, argumentasjon og mulige karuseller. Svaret ligger
  som fanen «Analyse» i Instagram-arkivet (privat artifakt), med dataene i `data/analyse.json`.
- Metode: Temaene (åtte) er sortert av Claude ved å lese de 65 innleggene. Vinkling er lest med regler av første
  slide og første linje. «Nye følgere» er nåværende følgere som kom etter innlegget og før det neste, i høyst sju
  døgn. «Svar» er Gautes egne kommentarer under innlegget. Argumentgrep, hvem han nevner og emner er ordsøk.
  Hull mot nettsida er målt med ordlikhet mellom hvert innlegg og hver side.
- Hovedfunn: skatt på de rikeste er 17 av 65 innlegg og 36 prosent av følgerne. Myteinnlegg ga 52 nye følgere i
  median, nyhetsinnlegg 14. Over 10 slides ga 61, 6 eller færre 22. Ap, FrP og Høyre er nevnt i hvert fjerde innlegg hver (26, 25 og 24 prosent,
  målt i løpende tekst). Første versjon sa 51 prosent for Ap. Det var feil, fordi partinavnene på siste linje i
  bildetekstene ble talt med.
  Arbeid, trygd og velferd ga 6 i median.
- Innlegg uten side på nettsida: fagforeninger (319), «topp 5 verste» (293), lakseskatten (131), renta (130),
  klima og de rikeste (110), arbeidstid (86), strømleverandører (68), dagligvare (61).
- Sider uten karusell: fagforeningsfradraget, fordelingsprofilen, de to sidene om hva velgerne mener om skatt på de
  rike, hva staten bruker penger på, hva slags kommisjon, distriktene, drivstoff, First House, strømkablene.
- Forbehold: 65 innlegg er få. Tall for rekkevidde og likerklikk per innlegg finnes ikke i eksporten.

## 14. desember 2026, ca. kl. 01.30: kilde for påmeldinger til nyhetsbrevet

Gaute ville se hvor nye abonnenter kommer fra, ikke bare «nettside». Ligger i `master`.

- `src/components/Besokskilde.tsx` (i rot-layouten) husker i sessionStorage, én gang per besøk, merking fra
  lenken (`utm_source`, `utm_medium`, `utm_campaign`), nettstedet leseren kom fra og første side.
- `NewsletterForm` sender dette og siden skjemaet står på til `/api/newsletter`, som sender det til Beehiiv
  (`src/lib/beehiiv.ts`). I Beehiiv vises kilden som «api: KILDE / SIDE», f.eks. «api: facebook / myter/finland».
  KILDE er lenkemerkingen, ellers nettstedet (kjente navn i `src/lib/besokskilde.ts`), ellers «direkte».
- Korte adresser for bio-lenker: `/ig`, `/tt` og `/fb` sender til forsiden med merking (`next.config.ts`).
  Navnene står i OPPTATT i `[side]/page.tsx`.
- Gamle abonnenter beholder «nettside / (none)». Instagram og TikTok skjuler ofte henvisningen, derfor bio-lenkene.

## 16. desember 2026 (natt): forslag til ny «Del 1» på `/frp` (gren `utkast/frp-del1`, **ikke** på `master`)

- Gaute syns delen om FrPs alternative statsbudsjett er for tynn, siden det er et veldig viktig poeng.
- Forslaget (i Gautes fil `content/sider/frp.md`, endret med eksakt teksterstatning):
  - Overskrift: «FrP har lovet mye, mye mer enn de har dekning for» (hans egne ord fra karusellen 6. desember).
    Innledning: «FrP skal være glad for at så få leser de alternative statsbudsjettene. For der ser en hva partiet
    faktisk prioriterer.» (første setning er hans, fra kommentaren).
  - Fire nøkkeltall, alle hentet fra sider som alt er kontrollert: 90 mrd. (løftetabellen i `kommentar-frp`),
    11,5 av rundt 36 mrd. i formuesskatt, 18,1 av 19,8 mrd. i bompenger, 5 800 kr / Witzøe 71 millioner
    (`frp-fordelingsprofil`).
  - Lista under tallene har fire saker: kommentaren (ny tittel «Løfter for 90 milliarder mangler i FrPs eget
    budsjett. Her er lista»), `frp-fordelingsprofil` (sto ikke i lista før), og `frp-distriktene` og
    `frp-fagforeningsfradraget`, som er flyttet fra del 2 fordi begge handler om budsjettet. Del 2 har nå to saker.
- Kode: nøkkeltall-klossen kan ha «Liten linje over overskriften» (`merke`) og «Innledning» (`tekst`), også i
  Pages CMS. En saksliste uten overskrift og merke rett under nøkkeltall med samme bakgrunn henger sammen med dem
  (regel i `fortsetter()`). Ingen andre sider bruker den kombinasjonen i dag, så ingenting annet endrer utseende.
- Bygget går gjennom. Sett lokalt på 390 og 1280 punkter.

## 16. desember 2026 (natt): ny del 1 på `/frp` lagt ut, og «Et smålig kutt» på `frp-fagforeningsfradraget`

- Gaute godkjente forslaget til ny del 1 («gjennomfør gjerne»). Grenen `utkast/frp-del1` er flettet inn i `master`
  og ligger ute. `/frp` er fortsatt utkast.
- Ny seksjon «Et smålig kutt» på `frp-fagforeningsfradraget` (utkast), med Gautes egen tekst. Bare skrivefeil er
  rettet («kontigent» → «kontingent», «pg» → «og», «også videre» → «og så videre»), og «de ikke er på jobb» er
  blitt «en ikke er på jobb». «Oss andre kan jo tenke» og «nudge» står som han skrev.
  - Kontrollert: FrPs alternative statsbudsjett 2027, s. 67: «Kutte ordningen med automatisk trekk av
    fagforeningskontingent. −6 000 000». Ordningen gjelder trekk i ytelser fra Nav (sykepenger, foreldrepenger,
    svangerskapspenger, pleie- og opplæringspenger, omsorgspenger), ikke lønnstrekk hos arbeidsgiver (Prop. 78 L
    (2025–2026)). FrP i Stortinget 26. mai 2026, sak 14: «For Fremskrittspartiet er dette et prinsipielt spørsmål.»
  - Setningen «Lenger bak står det også at FrP vil kutte ordningen …» i «Én linje i budsjettet» er tatt bort, fordi
    den nye seksjonen dekker det. Bakgrunnene i de tre siste seksjonene er byttet så hvit og lys fortsatt veksler.
    Stortingsreferatet er lagt til i kildelista.
- (00.55) Gaute la til slutten på siste setning i «Et smålig kutt»: «… være et lite nudge, som på sikt kan svekke
  norske fagforeninger litt.»

## 16. desember 2026 (formiddag): pensjon og helseforetakene tatt ut av `/frp`

- Gaute ba om at «det om pensjonsranet» og «det om helseforetakene» tas bort fra FrP-oversikten «enn så lenge».
  Begge punktene er fjernet fra lista i del 3 i `content/sider/frp.md`. Siden `frp-pensjon` er ikke slettet og er
  fortsatt utkast; den lenkes bare ikke fra oversikten nå. «Helseforetakene» hadde ingen side.


## 16. desember 2026: sidene lagt i mapper, adresser etter mønsteret gruppe/sak

Gaute ville ha sidene i Pages CMS gruppert etter oversiktssiden de hører til, og ryddigere adresser. Han godkjente
forslaget: mapper i CMS og adresser `/gruppe/sak`, der de gamle adressene sender videre.

- **Filer:** `content/sider/<gruppe>/index.md` er oversiktssiden (adresse `/<gruppe>`), `content/sider/<gruppe>/<sak>.md`
  er en sak (`/<gruppe>/<sak>`). Grupper: `frp`, `listhaug`, `myter`, `grunnkurs`, `skattereform` (alle med
  `index.md`) og `kommentar` (ingen oversikt, så `/kommentar` gir 404). `om`, `hva-bruker-staten-penger-pa` og
  `oker-andelen-ufore` ligger fortsatt øverst. Listhaug ble egen gruppe, ikke undermappe av FrP, så ingen adresse får
  tre ledd. Flyttet med `git mv` (historikken følger med). Skript: `/home/claude/skript/flytt.py`.
- **Ruter:** `src/app/(site)/[side]` (én del) og ny `src/app/(site)/[side]/[sak]` (to deler), begge med
  delingsbilde. Visningen er flyttet til `src/components/Innholdsside.tsx` og delingsbildet til
  `src/lib/innholdsbilde.tsx`, så begge rutene bruker samme kode. En «catch-all»-rute (`[...sti]`) gikk ikke:
  Next tillater ikke `opengraph-image` under den.
- **`src/lib/sider.ts`:** `lesSide` leser `x.md` eller `x/index.md`, `hentAlleSider` går gjennom mappene, ny
  `slugFraLenke` (tåler `#`, `?`, full adresse). `tilknyttetSide` og `sideFraLenke` i Klosser godtar nå adresser med
  skråstrek. Kommentaroppsettet gjelder også adresser som begynner på `kommentar/`.
- **Videresending:** `FLYTTET` i `next.config.ts`, permanent (308). `/kurs` går nå til `/grunnkurs` (fortsatt 307).
  Flyttes en side igjen, skal den gamle adressen legges til i `FLYTTET`.
- **Lenker i innholdet:** 138 interne lenker i `content/` rettet til ny adresse (forsiden, oversiktene,
  innstillinger.yml, lenker i teksten). Hardkodede adresser i koden: `utforsk`-klossen, 404-siden, nettstedskartet
  (`grunnkurs/fullfort` holdes utenfor), kommentarer i koden.
- **Pages CMS:** `view.layout: tree`, `node: index.md`, `foldersFirst: true`, og beskrivelsen forklarer at ny side
  lages ved å åpne mappa og trykke «Ny side», med kort filnavn. Filnavn-feltet vises fortsatt når en side lages
  (`field: create`). CMS-visningen er ikke testet i Pages CMS selv; den må sjekkes der.
- **Kontrollert lokalt:** alle 46 gamle adresser gir 308 til en ny adresse som gir 200; alle 57 interne lenker på
  alle sidene virker (eneste ikke-200 er `/budsjett`, som er en tilsiktet 307); nettstedskartet har bare nye
  adresser; delingsbilde, lenke tilbake til oversikten, «Neste myte», kommentaroppsett og canonical virker.

Gamle → nye adresser:
  - `/frp-bompenger` → `/frp/bompenger`
  - `/frp-byrakrati` → `/frp/byrakrati`
  - `/frp-datasentre` → `/frp/datasentre`
  - `/frp-distriktene` → `/frp/distriktene`
  - `/frp-drivstoffavgifter` → `/frp/drivstoffavgifter`
  - `/frp-eiendomsskatt` → `/frp/eiendomsskatt`
  - `/frp-fagforeningsfradraget` → `/frp/fagforeningsfradraget`
  - `/frp-fordelingsprofil` → `/frp/fordelingsprofil`
  - `/frp-jernbanereformen` → `/frp/jernbanereformen`
  - `/frp-pensjon` → `/frp/pensjon`
  - `/frp-stromkabler` → `/frp/stromkabler`
  - `/frp-altea` → `/listhaug/altea`
  - `/frp-first-house` → `/listhaug/first-house`
  - `/frp-solberg-om-listhaug` → `/listhaug/solberg-om-listhaug`
  - `/700-000-utenfor-arbeidslivet` → `/myter/700-000-utenfor-arbeidslivet`
  - `/betaler-de-rike-mer-skatt-i-norge-enn-i-sverige-og-usa` → `/myter/rike-betaler-mer-skatt-i-norge`
  - `/er-finlands-statsbudsjett-halvparten-av-norges` → `/myter/finland-statsbudsjett`
  - `/eser-staten-ut` → `/myter/eser-staten-ut`
  - `/flyttet-milliardaerene-til-sveits-pa-grunn-av-formuesskatten` → `/myter/milliardaerer-til-sveits`
  - `/hva-mener-hoyres-og-frps-velgere-om-skatt-pa-de-rike` → `/myter/hoyre-og-frp-velgere`
  - `/progressiv-skatt-norge` → `/myter/progressiv-skatt`
  - `/trickle-down-gir-skattekutt-for-de-rike-vekst` → `/myter/trickle-down`
  - `/grunnkurs-i-ulikhet` → `/grunnkurs`
  - `/inntektsfordelingen-i-norge` → `/grunnkurs/inntektsfordelingen`
  - `/har-inntektsulikheten-okt` → `/grunnkurs/har-inntektsulikheten-okt`
  - `/formuesfordelingen-i-norge` → `/grunnkurs/formuesfordelingen`
  - `/har-formuesulikheten-okt` → `/grunnkurs/har-formuesulikheten-okt`
  - `/hvor-mye-skatt-vil-nordmenn-at-de-rike-skal-betale` → `/grunnkurs/hva-mener-nordmenn`
  - `/skatt-etter-inntekt-i-norge` → `/grunnkurs/skatt-etter-inntekt`
  - `/skatt-pa-de-rike-i-andre-land` → `/grunnkurs/skatt-i-andre-land`
  - `/hva-koster-lav-skatt-pa-de-rikeste` → `/grunnkurs/hva-koster-lav-skatt`
  - `/grunnkurset-fullfort` → `/grunnkurs/fullfort`
  - `/holdingselskap-og-utsatt-skatt` → `/grunnkurs/holdingselskap-og-utsatt-skatt`
  - `/privat-forbruk-i-selskaper` → `/grunnkurs/privat-forbruk-i-selskaper`
  - `/hva-er-fritaksmetoden` → `/skattereform/fritaksmetoden`
  - `/hva-er-verdsettelsesrabatt` → `/skattereform/verdsettelsesrabatt`
  - `/hva-foreslar-regjeringen-i-skattereformen` → `/skattereform/regjeringens-forslag`
  - `/hva-mener-partiene-om-skattereformen` → `/skattereform/hva-mener-partiene`
  - `/hva-var-skattekommisjonen` → `/skattereform/skattekommisjonen`
  - `/hvem-tjener-pa-lavere-formuesskatt` → `/skattereform/hvem-tjener-pa-lavere-formuesskatt`
  - `/skattehull-skattekommisjonen-ikke-tetter` → `/skattereform/skattehull`
  - `/skattekommisjonens-forslag` → `/skattereform/skattekommisjonens-forslag`
  - `/kommentar-budsjettavtalen` → `/kommentar/budsjettavtalen`
  - `/kommentar-frp` → `/kommentar/frp-skuffer-sine-egne`
  - `/kommentar-mdg` → `/kommentar/mdg`
  - `/kommentar-mdg-enighet` → `/kommentar/mdg-enighet`

## 16. desember 2026: datasentersida skrevet om, med ny vinkling

- **Bestilt av Gaute:** dypdykk i FrPs historie med datasentre, og siden skrevet om i hans stemme med vinklingen at
  FrP heia på bransjen da de satt i regjering. Etterpå ba han om mer historiefortelling, mindre teknisk språk og
  tidslinjer som sier hva leseren ser på. Han sa «legg den inn».
- **Siden:** `content/sider/frp/datasentre.md` (`/frp/datasentre`), fortsatt `utkast: true`. Ny tittel: «FrP ville gjøre
  Norge til datasenternasjon. Slik gikk det». Bygd som tre deler (i regjering, i opposisjon, høsten 2026), en
  voteringstabell og en tidslinje med tre uthevede perioderader. Hele teksten, med notater, ligger i Claude-dokumentet
  «FrP og datasentre: ny tekst til sida» (https://claude.ai/artifact/6EWEadefVaiqGQzVnYqxaB).
- **Fila lages av et skript** i Claudes arbeidsområde (`/home/claude/skript/lag_side.py`), ikke i repoet. Rediger heller
  fila direkte eller i Pages CMS.
- **Bilder:** fire utklipp fra strategien «Norge som datasenternasjon» (2018) i `public/bilder/frp/`: to tekstutklipp
  (elavgift, eiendomsskatt) og to sitatklipp (Solvik-Olsen, Søviknes) der portrettene er skåret bort. Forsiden av
  strategien er ikke brukt, fordi bildet av datahallen ser ut som et innkjøpt arkivbilde.
- **Feil i forrige versjon som er rettet:** forslaget om å utrede høyere elavgift 23. april 2026 falt 15–87 (forslag 3 i
  Innst. 183 S), ikke 20–82. Forliket ble lagt frem 3. desember og vedtatt 11. desember. Kryptovedtaket ble opphevet
  våren 2020, etter at FrP gikk ut av regjering (FrP var budsjettpartner). Altinget-tallene (2,79 TWh, halve køen) er
  byttet med NVE (3,3 TWh i 2025) og FrPs eget tall (58 prosent av køen).
- **Claudes egne regnestykker**, alle med en husstand på 15 000 kWh i året: 2 400 kroner (× 16 øre), 72 kroner
  (× 0,48 øre), 220 000 husstander (3,3 TWh), over 65 000 husstander (1 TWh), og «25 ganger» (4 217 MW / 169 MW).
- **Ikke kontrollert godt nok:** overskriften på pressemeldingen fra 2018 (regjeringen.no lot seg ikke åpne). FrPs
  merknad i Innst. 3 S (2022–2023), Martinussens sitat (NTB i digi.no) og Waras 4 000 jobber (TU) er lest gjennom
  sammendrag. Abelia-kommentaren i TU er bare lest i ingressen. Hvordan FrP stemte over Rødts forslag 11. desember, er
  ikke slått opp.
- **Meninger lagt i Gautes munn** (han må stå for dem): overskriftene på de tre delene, innrammingen av tidslinja,
  «De visste altså at det ga få jobber … De heia likevel», «Så er det vingling? Ja, men bare helt på slutten» og hele
  «Oppsummert».
- **Uavklart:** tittelen (alternativ: «Hva mener FrP om datasentre?», som er best for søk). Grafen
  `BnAm0` viser SSBs tall for hele IKT-næringen (3,9 TWh), mens teksten bruker NVEs tall for datasentre (3,3 TWh);
  en setning i parentes over grafen forklarer forskjellen. Holdt utenfor teksten: at daglig leder i Norsk
  Datasenterindustri var politisk rådgiver og statssekretær (FrP) for Solvik-Olsen 2013–2017.
- **Kontrollert lokalt:** `npx next build` går gjennom. Siden er åpnet i Chrome med mobilbredde: overskrifter, lenker,
  bilder, sitater og begge tabellene vises riktig, og utkast-banneret og noindex står. Grafen fra Datawrapper er ikke
  sett lokalt (ingen nettilgang i den nettleseren).
- **Senere samme dag:** Gaute sa ja til å flytte saken på oversikten `/frp` fra del 2 til del 3 (etter strømkablene),
  med den nye tittelen. Del 2 har nå bare byråkratisiden.

## 16. desember 2026: bryter for å holde egne besøk utenfor statistikken

- Gaute ba om at hans egne besøk ikke skal registreres, fordi de gir støy i Umami når han jobber med siden.
- **Ny side:** `/ikke-tell-meg` (`src/app/(site)/ikke-tell-meg/page.tsx` og `src/components/Statistikkvalg.tsx`). En knapp
  setter eller fjerner `umami.disabled` i nettleserens localStorage, som er Umamis egen måte å utelate besøk på
  (https://docs.umami.is/docs/exclude-my-own-visits). Siden har noindex, står ikke i nettstedskartet og er ikke lenket
  fra noe sted.
- **Valget gjelder per nettleser og enhet.** Det må gjøres på hver nettleser han bruker, også i nettleseren inne i
  Instagram-appen. Private vinduer husker det ikke.
- Umami-skriptet leser nøkkelen hver gang det skal sende noe, så valget virker uten at siden lastes på nytt.
- **Kontrollert lokalt** med Playwright og Chrome: knappen setter og fjerner verdien, valget står etter ny lasting,
  og knappen virker med tastatur. `npx next build` og eslint går gjennom. Lokalt telles ingenting uansett
  (`data-domains`), så selve tellingen må kontrolleres på det ekte domenet.

## 16. desember 2026 (ettermiddag): datasentersida etter Gautes redigering i CMS

- Gaute har skrevet om ingress, kort fortalt, deler av del 1 og hele «Oppsummert» selv. **Språket hans skal ikke
  endres. Flagg i stedet hvor han bør se på språket.** Skrivefeil er derfor ikke rettet (datsentre, heigjengen,
  Istedet, Regjering, «i mot dem..»), bare meldt til ham.
- **Husholdningssammenligningen for elavgiften er tatt ut** (72 kroner mot 2 400). Han ville ikke ha en
  bedriftssammenligning heller. Nå står det at full sats var 16 øre og at store datasentre betalte 0,48 øre.
  Bakgrunn: 0,48 øre er den samme reduserte satsen som industrien har, så sammenligningen med husstander var lett å
  angripe. Datasentrene betalte full sats til og med 2015 (12,39 øre i 2014, rundt 14 øre i 2015).
- **Bitcoin-delen** er satt sammen igjen etter hans oppskrift. Kontrollert: forslaget om full avgift for krypto kom
  fra budsjettavtalen mellom H, FrP, V og KrF (Innst. 3 S (2018–2019) kap. 13.6, s. 51), saksordføreren sa i debatten
  12. desember 2018 at et enstemmig storting sluttet seg til, og opphevingen i 2020 var regjeringens eget forslag i
  revidert budsjett, som FrP var med på. Derfor står det «ble vedtaket reversert, i et budsjett regjeringen
  forhandlet frem sammen med FrP», ikke at det skjedde i forhandlingene.
- **44 prosent** av strømmen datasentrene brukte i 2025, gikk til kryptoutvinning (Nkom og NVE, desember 2026). Tallet
  gjelder strømforbruk, ikke kapasitet.
- **Siv Jensen:** ikke sitert i strategien, og ingen entusiastiske uttalelser om datasentre er funnet. Hun la frem
  avgiftskuttet og forsvarte det nøkternt i 2018. Setningen er endret til «FrP uttalte seg entusiastisk».
- **Jobber og verdiskaping:** «Hva skulle vi få igjen?» er kortet ned, og «De visste altså at det ga få jobber» er
  tatt ut. Aluminium gir færre jobber per kilowattime enn datasentrene (Hydro Sunndal rundt 110 per TWh, operatørene
  rundt 190, hele metallindustrien 370 ifølge Menon), og verdiskapingen per kilowattime er omtrent lik (SSB og Menon).
- **Tatt ut:** tabellen med SSB-tall under grafen og tabellen «Slik stemte FrP i 2026» (tidslinja dekker det samme).
- **Plassholdere fylt inn:** «over 20 terawattimer i året» (NVEs anslag for reservert kapasitet, 21,5 TWh, så
  «søknader» ble til «reservert strøm») og «å slippe maskinskatten og raskere saksbehandling».
- **Fortsatt åpent i Gautes egen tekst:** «brukte penger på lobbyister» mangler kilde, og «planen fantes» står tre
  steder.

## 16. desember 2026 (sen ettermiddag): datasentersida, ny runde etter Gautes redigering

- Gaute har endret tittelen til «FrP var heiagjengen bak flere datasenter i Norge», kuttet «Hva skulle vi få igjen?»,
  avsnittene om reservert kapasitet og forbeholdene (at avgiftskuttet ikke forklarer alt, og at FrP ikke var alene).
  Disse skal ikke settes inn igjen uten at han ber om det. Oppføringen på `/frp` har fortsatt den gamle tittelen.
- **Spets:** Jeg holder direkte sitater korte (under 15 ord, ett per kilde). Begrunnelsen hans er derfor gjenfortalt
  i et eget avsnitt under sitatet (feil signal, byråkrati og usikkerhet, investeringer, data lagres i utlandet).
  Gaute kan selv lime inn hele ordlyden fra referatet.
- **2. november:** FrPs begrunnelse (Wara til NTB og på frp.no) var at Stortingets lovsekretariat ikke hadde hjulpet
  til med forslaget, og at alle forslagene burde behandles samlet i komiteen. Ikke krav om utredning. Forslaget
  gikk til vanlig behandling med høring 24. november og debatt 11. desember, der FrP stemte mot stans (NTB i
  Finansavisen 12. desember).
- **Kildelista er kuttet fra 33 til 12.** Resten av kildene står som lenker i teksten der de brukes. Kilder som er
  tatt ut og ikke lenger er lenket noe sted: DN om bitcoin (2018), Innst. 238 S (2015–2016), Innst. 189 S
  (husstand på 15 000 kWh, grunnlaget for «220 000 husstander»), Elhub og FriFagbevegelse.
- **Rettet faktafeil:** «endret det til 0,48 øre» fikk tillegget «for store datasentre».
- **Meldt, ikke rettet:** skrivefeil og setninger som halter, og at «så stemte i mot» gjelder hastebehandlingen.
  «De viser til at Finansdepartementet frarådet» er ikke belagt som noe FrP har vist til.
- **Etter Gautes svar (14.47):** skrivefeilene er rettet, unntatt «i Regjering», som skal stå. Tittelen er nå «FrP
  var heiagjengen bak flere datasentre i Norge», også på `/frp`. Setningen om Finansdepartementets råd er tatt ut.
  «for store datasentre» er tatt ut igjen etter hans ønske (setningen «endret det til 0,48 øre»); jeg har meldt at
  den kan leses som at satsen ble kuttet for alle, og foreslått «for datasentre».
- **Kildelista er nede i fire** (strategien, finansministerens brev, NVEs energibruksrapport og FrPs vedtak
  20. oktober). De sju andre kildene er flyttet inn som lenker i setningene de belegger (innstillingene fra 2022, 2024
  og 2025, de to voteringene i 2026, Teknisk Ukeblad om 11. desember og FrPs program). Ordlyden er ikke endret.

## 16. desember 2026 (kl. 15): CMS-lagring overskrev fire endringer, og avsnitt i ingressen

- **Hva som skjedde:** Gaute hadde datasentersida åpen i Pages CMS fra før 14.40 og lagret kl. 15.02. Pages CMS
  lagrer hele fila slik den så ut da han åpnet den, så lagringen la tilbake versjonen fra 14.35 med hans nye
  endringer oppå. Fire endringer fra meg forsvant (Spets' begrunnelse, skrivefeilene, «for datasentre», kort
  kildeliste med lenker i teksten). De er flettet inn igjen med `git merge-file` (felles utgangspunkt `19f69c3`).
  Der begge hadde endret samme setning, gjelder hans siste ordlyd.
- **Regel fremover:** Etter at jeg har lagt ut en endring på en side, må han laste siden på nytt i Pages CMS før
  han redigerer videre. Si det hver gang jeg har endret en side han jobber i.
- **Hans endringer i den lagringen** (skal stå): nøkkeltallene og avsnittet «Stor vekst …» med grafen er tatt ut,
  Martinussen-sitatet er ute, «uten et politisk vedtak» er lagt til, ny slutt på «Hva FrP selv sier», og avsnittet
  «Jeg syns det er helt greit å skifte mening» er ute. Kildelista har nå tre kilder (NVE-rapporten brukes ikke lenger).
- **Avsnitt i ingressen:** Ingressen i toppfeltet ble tegnet som ett avsnitt, så Enter to ganger i CMS syntes
  ikke. Ny komponent `src/components/Ingress.tsx` deler teksten i avsnitt ved hvert linjeskift. Brukt i toppfeltet
  og de to andre toppene i `Klosser.tsx`, `KommentarSide.tsx` og `KarusellSide.tsx`. Tekstfelt med markdown og
  feltene som bruker `avsnitt()` hadde dette fra før.
