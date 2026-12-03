# Kildetabell: Budsjettavtalen, hvem fikk viljen sin?

Denne fila viser hvilken linje i dokumentene hver celle i tavla bygger på. Den lages automatisk av
`scripts/kildetabell/lag.py` fra `content/budsjettavtalen.yml` (teksten på sida) og
`scripts/kildetabell/kilder.py` (kildelinjene). Ikke rediger fila for hånd.

- **Saker:** 40. **Celler med krav:** 94 (fikk det 22, fikk noe 27, fikk lite 9, fikk ikke 27, ville ikke prioritere 9). **Celler uten krav:** 26.
- **Sitater i «…»:** 214 av 214 funnet ordrett i dokumentene ved siste kjøring.
- **«Regjeringen foreslo»:** 16 saker bygger på tall fra Gul bok 2027 mot saldert budsjett 2026, 9 på regjeringen.no, 6 på avtaleteksten eller partienes budsjetter, 7 følger av forlikstabellen, og 2 er ikke kontrollert. Typen står i klammer under hver sak.
- **Tall fra Gul bok og Blå bok:** 21 tallpar kontrollert mot datafilene ved siste kjøring.
- Beløp er i millioner kroner. F er forlikstabellen, A er avtaleteksten med verbalforslag.
- «Ingen krav» betyr at det ikke er funnet noen linje i partiets budsjett. Søkeordene står ved siden av.

## Dokumentene

- Forlikstabellen («Forliksdokument 25.11»), 8 sider, og avtaleteksten («Budsjettavtale om statsbudsjettet for 2027»), 11 sider: arbeiderpartiet.no/aktuelt/enighet-om-budsjett
- Senterpartiets alternative statsbudsjett 2027, 76 sider: senterpartiet.no/aktuelt/sp-varsler-hard-kamp-mot-sentralisering
- SVs alternative statsbudsjett 2027: sv.no/wp-content/uploads/2026/11/alt-statsbudsjett-2027-interaktiv.pdf
- Rødts alternative statsbudsjett 2027, 64 sider: roedt.no/budsjett2027

## Slik er utfallet satt

- **Fikk det:** avtalen gir 75 prosent eller mer av beløpet til samme formål, eller hele tiltaket.
- **Fikk noe:** mer enn 25 prosent, men mindre enn 75.
- **Fikk lite:** mer enn 5 prosent, til og med 25.
- **Fikk ikke:** 5 prosent eller mindre, ingenting, eller bare en utredning.
- **Ville ikke prioritere:** avtalen bruker penger på noe partiet ville kutte i eller bruke på noe annet. Het «motsatt vei» til 29. november 2026.

Andelen er det avtalen gir til de formålene partiet krevde penger til, delt på summen partiet krevde. Avtalen
teller ikke med mer enn partiet krevde til hvert formål. Regnestykket står etter «Andel:» på hver celle.
Skriptet gir feil hvis utfallet på sida ikke følger regelen. Der kravet ikke kan måles i penger, står det
«vurdering», og utfallet er satt på skjønn.

## Det som ikke er kontrollert

- Saldert budsjett 2026 er vedtaket fra desember 2025. Endringer i revidert budsjett 2026 er ikke med i sammenligningen.
- regjeringen.no slipper ikke gjennom nedlasting herfra. Sitatene derfra er utdrag hentet via nettsøk 28. november 2026 og er ikke kontrollert ordrett mot hele dokumentet. Kontroller dem mot Prop. 1 S og Prop. 1 LS, eller mot finansinnstillingen.
- Tallet 34 mill. og beskrivelsen av sykepengekuttet for uføre er Gautes.
- Utleieboliger: forlikstabellen sier 200 mill., avtaleteksten sier 100 mill.
- Finansinnstillingen (Innst. 2 S (2026–2027)) er ikke kommet. Den bør brukes til en siste kontroll.

## 1. Strøm

**Avtalen på sida:** Ikke nevnt i avtalen. Norgespris øker til 45 øre.

Kilde: Ingen linje i F. Ordet Norgespris finnes ikke i A.

**Regjeringen foreslo, på sida:** Norgespris opp fra 40 til 45 øre.

Grunnlag: [regjeringen.no] Gul bok kap. 1: «Norgespris fastsettes til 45 øre per kWh ekskl. avgifter i 2027». 40 øre: Rødts budsjett.

- **Sp: fikk ikke.** På sida: «41 øre (1 mrd. kroner).» Kilde: Kap. 1820 post 77 «Norgespris på strøm til 41 øre/kWh», 1 000.
- **SV: fikk ikke.** På sida: «Øke prisen bare med prisstigningen og senke taket (600 mill. kroner), og fjerne Norgespris for hytter.» Kilde: ED 1820 77 «Reversere økningen utover prisjustering i Norgespris samt senke taket til 4500 kWh», 600. «Fjerne norgespris for hytter», −660.
- **Rødt: fikk ikke.** På sida: «Fryse prisen på 40 øre (1,2 mrd. kroner).» Kilde: Satsingstabell «Fryse Norgesprisen på strøm», 1 200. Tekst: «budsjetterer med å fryse Norgesprisen på 40 øre».

## 2. Tannlege

**Avtalen på sida:** Alle over 75 år får 75 prosent rabatt fra 1. juli (1,9 mrd. kroner). Folketrygden sparer samtidig 265 mill. kroner i refusjoner. Partiene har som mål at hele befolkningen er omfattet i 2033. Regjeringen skal foreslå hvordan tannregulering kan bli gratis til og med 18 år fra 2028.

Kilde: F: HOD 572 60 «Tannhelsereform: 75 prosent kostnadsdekning for personer over 75 år … Knyttet til rettigheter fom. 1. juli», 1 925. F inndekning: HOD 2711 72 «Redusert refusjon folketrygden, Tannhelsereform», 265. A punkt 29 (alle omfattes i løpet av 2033) og punkt 31 (tannregulering t.o.m. 18 år fra 2028, 15 mill. til forberedelser).

**Regjeringen foreslo, på sida:** Rabatten for de over 75 år var ikke med.

Grunnlag: [følger av forlikstabellen] Følger av forlikstabellen: beløpet er et tillegg til regjeringens forslag.

- **Sp: ingen krav.** Søkt etter tannhelse, tannlege, tannregulering.
- **SV: fikk noe.** På sida: «Rabatt for 29- og 30-åringer, gratis tannregulering for barn og gratis tannhelse for dem med store behov (1,2 mrd. kroner).» Kilde: KDD 572 60 «Gjøre nødvendig tannregulering gratis for alle barn», 500. «Gi 75 % rabatt på tannhelse for 29 og 30-åringer fra 1. juli», 152. «Styrke den offentlige tannhelsetjenesten og sørge for at de med store tannhelsebehov skal kunne få gratis tannhelse fra 1. juli», 500. Sum 1 152. Andel: vurdering, ikke regnet i penger. Avtalens penger går til en annen gruppe (over 75 år) enn SV foreslo (barn, 29- og 30-åringer og dem med store behov). Ingen av SVs tre poster er med, men regjeringen skal foreslå gratis tannregulering fra 2028.
- **Rødt: fikk noe.** På sida: «Staten dekker 40 prosent av regninger over 2 500 kroner, og tannregulering blir gratis til 18 år (3,4 mrd. kroner).» Kilde: Kap. 2711 post 72 «Innfase egenandelstak på 2 500 kroner med 40 % refusjon over dette beløpet for tannhelsetjenester», 3 000. «Nødvendig tannregulering for alle opp til 18 år», 400. Sum 3 400. Andel: 57 prosent. 1 925 til rabatt for dem over 75 år, mot 3 000 til egenandelstak og 400 til tannregulering. Samme formål, annen innretning.

## 3. Månedskort

**Avtalen på sida:** 1,3 mrd. kroner til billigere månedskort i kollektivtrafikken. Målet er månedskort til 499 kroner i snitt i alle fylker fra våren 2027.

Kilde: F: SD 1330 62 «Tilskudd til redusert pris månedskort», 1 310. A punkt 27: «fra våren 2027 til 499 kroner i gjennomsnitt, og minst til utgangen av 2027».

**Regjeringen foreslo, på sida:** 620 mill. kroner i tilskudd, som i saldert budsjett for 2026. Den ekstra rabatten fra revidert budsjett løper ut.

Grunnlag: [Gul bok 2027 mot saldert budsjett 2026] Saldert budsjett 2026 → Gul bok 2027, mill. kroner: kap. 1330 post 62 Tilskudd til kollektivtransport: 620,0 → 620,0. A punkt 27: RNB 2026 ga 495 mill. til 160 kroner lavere pris, og rabatten «vil vare noe tid ut i 2027».

- **Sp: ville ikke prioritere.** På sida: «Kutte 200 mill. kroner i tilskuddet til billigere månedskort.» Kilde: Kap. 1330 post 62 «Tilskudd til redusert pris på periodebilletter i fylkeskommunen», −200 (står under innsparinger).
- **SV: fikk det.** På sida: «Stoppe prisøkningen på 160 kroner (620 mill. kroner).» Kilde: Satsingstabell «Øke tilskuddsordningen for billigere månedskort, stoppe den foreslåtte prisøkningen på 160 kroner», 620. I tillegg SD 1352 70 «Redusere prisen for månedskort på tog med 200 kr», 90.
- **Rødt: fikk det.** På sida: «Fryse prisen på månedskort (1 mrd. kroner).» Kilde: Satsingstabell «Opprettholde rimelige månedskort og reversere regjeringens prisøkning», 1 000.

## 4. Barnehagepris

**Avtalen på sida:** Prisen går ned med 200 kroner i måneden fra 1. august (242 mill. kroner).

Kilde: F: KD 571 60 «Billigere barnehage - redusere prisen med 200 kr fra 1. august», 242.

**Regjeringen foreslo, på sida:** 1 200 kroner i måneden, som i 2026.

Grunnlag: [regjeringen.no] regjeringen.no, Statsbudsjettet 2027 A til Å: «videreføre maksimalprisen i barnehage nominelt på 1 200 kroner per måned i 2027».

- **Sp: ingen krav.** Søkt etter barnehagepris, makspris, foreldrebetaling. Treffet på «maksimalprisforskriften» gjelder drosjer.
- **SV: fikk noe.** På sida: «600 kroner lavere pris fra 1. august (1,1 mrd. kroner).» Kilde: KDD 571 60 «Halvere barnehageprisen med 600 kr fra 1. august», 1 078. Andel: 33 prosent. 200 av 600 kroner i måneden. Regnet i penger: 242 av 1 078, som er 22 prosent.
- **Rødt: ingen krav.** Søkt etter barnehagepris, makspris, foreldrebetaling.

## 5. Ansatte i barnehagene

**Avtalen på sida:** 500 mill. kroner til flere ansatte.

Kilde: F: KD 231 60 «Tilskudd til toppet bemanning i barnehagene», 500.

**Regjeringen foreslo, på sida:** 800 mill. kroner til toppet bemanning, som i 2026.

Grunnlag: [Gul bok 2027 mot saldert budsjett 2026] Saldert budsjett 2026 → Gul bok 2027, mill. kroner: kap. 231 post 60 Toppet bemanning i barnehagene: 800,0 → 800,0.

- **Sp: ville ikke prioritere.** På sida: «Flytte 400 mill. kroner fra øremerket bemanning til kommunenes frie midler.» Kilde: Kap. 231 post 60 «Kutt i tilskudd til toppa bemanning (ses i sammenheng med økt kommuneramme)», −400.
- **SV: fikk noe.** På sida: «1,5 mrd. kroner til toppet bemanning.» Kilde: Satsingstabell «Øke bemanningen i alle barnehager gjennom et kraftig løft for toppet bemanning», 1 500. Andel: 33 prosent. 500 av 1 500.
- **Rødt: fikk noe.** På sida: «Ett ekstra årsverk i alle barnehager med over 50 barn (800 mill. kroner).» Kilde: Kap. 231 post 60 «Toppe bemanningen ved å ansette ett ekstra årsverk til alle 2 500 barnehager med mer enn 50 barn fra høsten 2027», 800. Andel: 62 prosent. 500 av 800.

## 6. SFO

**Avtalen på sida:** Gratis halvdagsplass i 4. klasse i de minst sentrale kommunene (sentralitetssone 4–6) fra 1. august (328 mill. kroner). Ingen penger til flere ansatte.

Kilde: F: KD 571 60 «SFO: 12 timers gratis SFO 4-trinn i sentralitetsone 4, 5 og 6 fra 1. august», 328,3. Sentralitet har seks soner, der 6 er minst sentral. Ingen linje om bemanning i SFO.

**Regjeringen foreslo, på sida:** Gratis halvdagsplass bare for 1.–3. klasse.

Grunnlag: [følger av forlikstabellen] Følger av forlikstabellen, der 4. trinn er nytt. Ordningen for 1.–3. trinn er ikke kontrollert mot Prop. 1 S.

- **Sp: ingen krav.** Bare kap. 480 post 50 «Svalbard: Gratis SFO 1. til 3. trinn», 1,0.
- **SV: fikk lite.** På sida: «Gratis halvdagsplass i 4. klasse i hele landet (1,1 mrd. kroner), og 500 mill. kroner til flere ansatte for barn med særskilte behov.» Kilde: KDD 571 60 «Gratis halvdagsplass i SFO for 4. trinn fra 1. august, fullfinansiering», 1 072. Satsingstabell «Opprette ny ordning med tilskudd til bemanning i SFO for barn med særskilte behov», 500. Andel: 21 prosent. 328,3 til gratis halvdagsplass, mot 1 072 til gratis plass og 500 til bemanning.
- **Rødt: fikk ikke.** På sida: «700 flere ansatte i SFO, til barn som trenger ekstra oppfølging (517 mill. kroner).» Kilde: Satsingstabell «Ansette 700 ekstra årsverk i SFO for å følge opp barn med vedtak om sosial støtte», 517.

## 7. Kommunene

**Avtalen på sida:** 2 mrd. kroner mer i frie midler: 1,7 mrd. til kommunene og 0,3 mrd. til fylkene, fordelt etter fylkesveier. Grunnskoletilskuddet øker til 1 mill. kroner per skole. I tillegg kommer 153 mill. kroner til ressurskrevende tjenester, og kuttet i vertskommunetilskuddet halveres (109 mill. kroner).

Kilde: F: KDD 571 62 «Økte frie midler til kommunene (øke grunnskoletilskuddet til 1 million, øvrig bevilgning per innbygger)», 1 700. KDD 572 60 «Økte frie midler til fylkeskommunen (fordeles etter fylkesveinøkkel)», 300. KDD 575 60 «Ressurskrevende tjenester», 152,7. HOD 760 62 «Halv reversering av vertskommunetilskudd», 109,4.

**Regjeringen foreslo, på sida:** 3,2 mrd. kroner i vekst i frie inntekter: 2,6 mrd. til kommunene og 0,6 mrd. til fylkene.

Grunnlag: [regjeringen.no] Kommunal- og distriktsdepartementet 7.10.2026: «realvekst i kommunesektoren sin frie inntekter på 3,2 milliardar kroner». Fordelingen 2,6 og 0,6 er fra statsforvalternes omtale.

- **Sp: fikk noe.** På sida: «4,8 mrd. kroner til kommuner og fylkesveier (0,8 mrd. av dem er øremerkede tilskudd som flyttes), grunnskoletilskudd på 1 mill. kroner per skole, og reversere kuttene i ressurskrevende tjenester og vertskommunetilskuddet (372 mill. kroner).» Kilde: Kap. 571 post 60 «Øke de frie inntektene til kommunene (2 mrd. til start omsorgsløft)», 3 793,5, hvorav 790 er innlemming av øremerkede tilskudd. Kap. 572 post 60 «Øke de frie inntektene til fylkeskommunene (Styrke fylkesvegene)», 1 000. Tekst: «1 mrd. kr. til å øke grunnskoletilskuddet til 1 mill. kr per» grunnskole. Kap. 575 post 60 «Ressurskrevende tjenester», 152,7. Kap. 760 post 62 «Vertskommunetilskuddet», 218,8. Andel: 52 prosent. 1 700 + 300 + 152,7 + 109,4 = 2 262,1. Krevd: 3 003,5 i nye frie midler (3 793,5 minus 790 som flyttes) + 1 000 + 152,7 + 218,5.
- **SV: fikk noe.** På sida: «4,5 mrd. kroner mer til kommuner og fylker, og 153 mill. kroner til ressurskrevende tjenester.» Kilde: KDD 571 60 «Økt overføring til kommunene, frie midler», 4 000. KDD 572 60 «Økt overføring til fylkene, frie midler», 500. Satsingstabell «særlig ressurskrevende tjenester», 152,7. Andel: 46 prosent. 1 700 + 300 + 152,7, mot 4 000 + 500 + 152,7.
- **Rødt: fikk noe.** På sida: «6,1 mrd. kroner mer til kommuner, fylker og fylkesveier, og reversere kuttene i ressurskrevende tjenester og vertskommunetilskuddet (372 mill. kroner).» Kilde: «Øke kommunenes frie inntekter», 4 096. Kap. 572 post 60 «Øke fylkeskommunenes frie inntekter», 1 000. «Videreføre ekstraordinært tilskudd til vedlikehold av fylkesveier», 1 000. Kap. 575 post 60 «Reversere regjeringens kutt til ressurskrevende tjenester i kommunene», 153. Kap. 760 post 62 «Reversere kutt i vertskommunetilskudd (HVPU-reformen)», 219. Andel: 35 prosent. 1 700 + 300 + 152,7 + 109,4, mot 4 096 + 1 000 + 1 000 + 153 + 219.

## 8. Sykehusene

**Avtalen på sida:** 1 mrd. kroner mer, delvis som midlertidig støtte til helseforetak med særlig vanskelig økonomi.

Kilde: F: HOD 732 72-75 «Sykehusramma», 1 000. A punkt 62: bør «blant annet benyttes til midlertidig inntektsstøtte til helseforetak i en særlig utfordrende økonomisk situasjon».

**Regjeringen foreslo, på sida:** 3,1 mrd. kroner mer enn lønns- og prisvekst.

Grunnlag: [regjeringen.no] Helse- og omsorgsdepartementet 7.10.2026: «bevilgningsøkning på 3,1 milliarder utover det som følger av blant annet lønns- og prisvekst».

- **Sp: fikk noe.** På sida: «2,1 mrd. kroner til å kutte sykehusenes rentekostnader og styrke tilbudet.» Kilde: Kap. 732 post 72-75 «Kutte rentekostnadene til helseforetakene og styrke tjenestetilbudet», 2 140. Andel: 47 prosent. 1 000 av 2 140.
- **SV: fikk noe.** På sida: «1,5 mrd. kroner til sykehusøkonomi og grunnbemanning.» Kilde: HOD 732 72-75 «Styrket sykehusøkonomi og økt grunnbemanning», 1 500. Andel: 67 prosent. 1 000 av 1 500.
- **Rødt: fikk det.** På sida: «1,26 mrd. kroner til bemanning og lavere rentekostnader.» Kilde: Kap. 732 post 72-75 «Styrke sykehusøkonomien og bedre bemanningen», 1 000. Satsingstabell «Styrke sykehusøkonomien: Øke bemanninga og redusere rentekostnader», 1 260.

## 9. Bolig

**Avtalen på sida:** Husbanken får låne ut 5 mrd. kroner mer, som partiene anslår kan gi 1 100 boliger. Tilskuddet til kommunale utleieboliger kommer tilbake (200 mill. kroner). Regjeringen skal innen september 2027 foreslå at kommunene kan forby korttidsutleie.

Kilde: F: KDD 2412 90 «Øke lånerammen til Husbanken med 5 milliarder kroner», *251. KDD 581 76 «Tilskudd til utleieboliger i kommunene», 200. A punkt 30: «bevilges 100 mill. kroner til en ny tilskuddsordning for kommunale utleieboliger» (avviker fra tabellen). A punkt 60: «vil kunne utløse 1100 boliger». A punkt 12: korttidsutleie, «innen september 2027».

**Regjeringen foreslo, på sida:** Uendret låneramme i Husbanken, og ikke tilskudd til kommunale utleieboliger.

Grunnlag: [avtaleteksten eller partienes budsjetter] A punkt 30: tilskuddsordningen ble avviklet i statsbudsjettet for 2024. Lånerammen: Teknisk Ukeblad («forblir lånerammen for Husbanken på stedet hvil»), ikke regjeringen.no.

- **Sp: fikk noe.** På sida: «Husbanken får låne ut 10 mrd. kroner mer.» Kilde: Kap. 2412 post 90 «Øke rammen til Husbanken med 10 mrd., blant annet til en satsing på trygghetsboliger», 502. Andel: 50 prosent. 5 av 10 mrd. kroner i høyere låneramme.
- **SV: fikk noe.** På sida: «Husbanken får låne ut 20 mrd. kroner mer, og 200 mill. kroner til kommunale utleieboliger.» Kilde: «Øke låneramma til Husbanken med 20 milliarder», 1 005. «Tilskudd til å bygge flere utleieboliger i kommunene», 200. Andel: 37 prosent. Virkning på budsjettet: 251 (låneramme) + 200 (utleieboliger), mot 1 005 + 200. Avtaleteksten sa 100 til utleieboliger, men finansinnstillingen (Innst. 2 S (2026–2027)) sier 200 i både tabell og merknad.
- **Rødt: fikk noe.** På sida: «Husbanken får låne ut 10 mrd. kroner mer, og 92 mill. kroner til kommunale utleieboliger.» Kilde: Kap. 2412 post 90 «Øke lånerammen for Husbanken med 10 mrd. kroner», 502. Kap. 581 post 78 «Gi tilskudd til bygging av 200 kommunale utleieboliger», 92. Andel: 58 prosent. 251 (låneramme) + 92 (utleieboliger, ikke mer enn Rødt krevde), mot 502 + 92.

## 10. Skatt på formue, utbytte og oppdrett

**Avtalen på sida:** Ingen endring i satsene. Regjeringen skal sende regler for grunnrenteskatten på havbruk på høring.

Kilde: Ingen linje i F om formuesskatt, utbytteskatt eller grunnrente. A punkt 34: «sende høringsnotat om inntektsfastsettelsen i grunnrenteskatten på havbruk på høring».

**Regjeringen foreslo, på sida:** Ingen endring i skatten på formue og utbytte.

Grunnlag: [regjeringen.no] Prop. 1 LS kap. 1: «Innenfor kapitalbeskatningen ønsker regjeringen å avvente Stortingets behandling av den kommende meldingen om skattereform».

- **Sp: ingen krav.** Søkt etter formuesskatt, utbytteskatt, grunnrente.
- **SV: fikk ikke.** På sida: «16,1 mrd. kroner mer i formuesskatt, høyere utbytteskatt og 3,5 mrd. kroner mer fra oppdrett.» Kilde: Skattetabell: formuesskatt samlet 16 056. «Øke grunnrenteskatten på oppdrett til 35 prosent og fjerne bunnfradraget», 3 500. «Utbytteskatten økes (oppjusteringsfaktoren økes til 1,91 …)».
- **Rødt: fikk ikke.** På sida: «Om lag 16 mrd. kroner mer i formuesskatt og 8,6 mrd. kroner mer i utbytteskatt.» Kilde: Kap. 5501 post 70 «Gjøre formuesskatten mer progressiv», 16 420. «Øke utbytteskatten», 8 630.

## 11. Skatt på lønn

**Avtalen på sida:** Trygdeavgiften blir 7,5 prosent, ikke 7,4. Personfradraget øker med 975 kroner, og trinn 4 og 5 øker med 0,1 prosentenhet. Samlet er det 1,9 mrd. kroner mer i skatt på lønn enn regjeringen foreslo. Alle med lønn over om lag 215 000 kroner betaler litt mer, og mest på toppen.

Kilde: F: FIN 5700 71 «Øke trygdeavgiften i lønn/trygd og næringsinntekt med 0,1 pst.-enheter sammenliknet med regjeringens forslag», 2 470. FIN 5501 72 «Øke personfradraget med 975 kroner … (fra 120 180 til 121 155)», −841. FIN 5501 70 «Øke satsen i trinn 4 og 5 med 0,1 %-enheter», 300. Netto 1 929.

**Regjeringen foreslo, på sida:** Trygdeavgiften ned fra 7,6 til 7,4 prosent, og personfradraget opp til 120 180 kroner.

Grunnlag: [regjeringen.no] Prop. 1 LS punkt 3.1.1: «personfradraget økes med 4,9 pst. til 120 180 kroner». Trygdeavgiften 7,6 til 7,4: EYs gjennomgang av budsjettet, og forlikstabellen («sammenliknet med regjeringens forslag»).

**Kort forklart, på sida:** Lønnsmottakere får mindre skattelette enn regjeringen foreslo, og den blir jevnere fordelt. Regjeringens kutt i trygdeavgiften ga mest i kroner til dem med høyest lønn. Avtalen halverer det kuttet og senker i stedet skatten med om lag 215 kroner for alle. Tjener du 600 000 kroner, betaler du 385 kroner mer i skatt enn med regjeringens forslag. Tjener du under om lag 215 000 kroner, betaler du litt mindre.

Grunnlag: Regnet mot regjeringens forslag. Trygdeavgiften blir 0,1 prosentenhet høyere: 0,001 × lønna. Personfradraget øker med 975 kroner, og skatten på alminnelig inntekt er 22 prosent: 975 × 0,22 = 214,50 kroner lavere skatt for alle. Netto: 0,001 × lønna − 214,50. Ved 600 000 kroner: 600 − 214,50 = 385,50 kroner mer i skatt. Null ved 214 500 kroner i lønn. Trinn 4 og 5 kommer i tillegg for de høyeste lønningene. Samlet: 2 470 + 300 − 841 = 1 929 mill. kroner. Regjeringens kutt i trygdeavgiften (7,6 til 7,4 prosent) er 0,2 prosent av lønna og gir derfor mest i kroner til dem med høyest lønn. Regjeringens forslag hadde også 4,9 prosent høyere personfradrag. Det er ikke med i regnestykket, fordi avtalen ikke endrer det.

- **Sp: fikk noe.** På sida: «Litt mindre kutt i trygdeavgiften (1,2 mrd. kroner), 4 900 kroner høyere personfradrag og 4,7 mrd. kroner mer i skatt på høye inntekter.» Kilde: Kap. 5501 post 70 «Øke personfradraget med kr 4900», −4 110. «Økt skatt på høye inntekter», 4 652. Kap. 5701 post 70 «Minre reduksjon i trygdeavgiften ifht. regjeringens forslag», 1 232,5. Andel: vurdering, ikke regnet i penger. Trygdeavgiften: avtalen gir 2 470, Sp foreslo 1 232,5. Personfradraget: 975 av 4 900 kroner. Skatt på høye inntekter: 300 av 4 652.
- **SV: fikk lite.** På sida: «Fjerne trinn 1, flytte trinn 2 og øke skatten på inntekter over 800 000 kroner.» Kilde: Skattetabell: «Trinnskatt, trinn 1 fjernes», «trinn 2: innslagspunktet økes til 415 300 kr», «trinn 4: satsen økes til 18,2 pst og innslagspunktet reduseres» (800 000 kr), «trinn 5: satsen økes til 19 pst». Ingen linje om trygdeavgift eller personfradrag. Andel: vurdering, ikke regnet i penger. SV foreslo å fjerne trinn 1, flytte trinn 2 og øke trinn 4 og 5. Avtalen øker trinn 4 og 5 med 0,1 prosentenhet (300). Resten av SVs opplegg er ikke med, og SV hadde ingen linje om trygdeavgift eller personfradrag.
- **Rødt: fikk noe.** På sida: «Fjerne trinn 1, øke personfradraget med 3 000 kroner og øke skatten over 800 000 kroner.» Kilde: Kap. 5501 post 70 «Innføre mer progressiv trinnskatt og endringer», 8 618. Tabell 1: personfradrag fra 120 180 til 123 180. Ingen linje om trygdeavgift. Andel: vurdering, ikke regnet i penger. Personfradraget: 975 av 3 000 kroner. Trinn 4 og 5 øker med 0,1 prosentenhet (300), mot 8 618 i Rødts trinnskatt. Trinn 1 fjernes ikke.

## 12. Moms på mat

**Avtalen på sida:** Ingen endring.

Kilde: Ingen linje i F eller A.

**Regjeringen foreslo, på sida:** 15 prosent, som i dag.

Grunnlag: [ikke kontrollert] Ingen endring i forlikstabellen. Ikke kontrollert mot Prop. 1 LS.

- **Sp: ingen krav.** Søkt etter matmoms, moms.
- **SV: ingen krav.** Søkt etter matmoms, moms. Bare momsfritak på reparasjoner og nyhetstjenester.
- **Rødt: fikk ikke.** På sida: «Ned til 10 prosent fra 1. juli.» Kilde: Kap. 5521 post 70 «Redusere merverdiavgift på mat fra 15 til 10 % fra 1. juli», −10 600 påløpt, −3 550 bokført.

## 13. Bensin og diesel

**Avtalen på sida:** Veibruksavgiften på diesel kuttes midlertidig med 1 krone per liter (1,85 mrd. kroner). Bensin er ikke med.

Kilde: F: FIN 5538 71 «Midlertidig redusere veibruksavgiften på mineralolje og biodiesel med 1 kroner per liter», −1 850. Ingen linje om bensin.

**Regjeringen foreslo, på sida:** Lavere veibruksavgift og høyere CO2-avgift.

Grunnlag: [Gul bok 2027 mot saldert budsjett 2026] Saldert budsjett 2026 → Gul bok 2027, mill. kroner: kap. 5538 post 70 Veibruksavgift på bensin: 2 770,0 → 2 470,0; kap. 5538 post 71 Veibruksavgift på autodiesel: 5 220,0 → 3 800,0; kap. 5543 post 70 CO2-avgift: 19 532,0 → 21 126,0. Tallene er inntekter.

- **Sp: fikk lite.** På sida: «Fjerne veibruksavgiften på bensin og diesel til 1. juli (3,1 mrd. kroner), og kutte CO2-avgiften midlertidig og stanse økningen (5,1 mrd. kroner).» Kilde: Kap. 5538 post 70 «Fjerne veibruksavgift på bensin frem til 1. juli 2027», −1 235. Post 71 «Fjerne veibruksavgift på autodiesel frem til 1. juli 2027», −1 900. Kap. 5543 post 70 «Ikke trappe opp CO2-avgiften», −2 460, og «Midlertidig reduskjon i CO2-avgiften frem til 1. juli 2027», −2 600. Andel: 23 prosent. 1 850 i lavere dieselavgift, mot 1 235 + 1 900 i veibruksavgift og 2 460 + 2 600 i CO2-avgift. Av veibruksavgiften alene: 59 prosent. Gaute har bestemt at dette er én sak.
- **SV: ville ikke prioritere.** På sida: «Høyere avgifter enn regjeringen foreslo.» Kilde: «Reversere kuttet i veibruksavgiften på diesel (mineralolje) (0,5 kr)», 800. «… på bensin (0,5 kr)», 250.
- **Rødt: fikk noe.** På sida: «Om lag 1,70 kroner lavere pumpepris.» Kilde: Kap. 5538 post 70 «Kutte i veibruksavgift for bensin - om lag 1,7 krone lavere pumpepris enn regjeringa», −1 300. Post 71 «… diesel og biodiesel …», −3 460. Andel: 39 prosent. 1 850, mot 1 300 + 3 460.

## 14. CO2-avgift for fiskeflåten

**Avtalen på sida:** Avgiften fjernes midlertidig (950 mill. kroner). Regjeringen skal vurdere den på nytt senest i 2030.

Kilde: F: FIN 5543 70 «Midlertidig fjerning av CO2-avgift fiskeflåten», −950. A punkt 42: «ny vurdering av CO2-avgift for fiskeflåten senest i 2030».

**Regjeringen foreslo, på sida:** Fortsatt CO2-avgift for fiskeflåten, og mindre i kompensasjon.

Grunnlag: [Gul bok 2027 mot saldert budsjett 2026] Saldert budsjett 2026 → Gul bok 2027, mill. kroner: kap. 919 post 73 Tilskudd til kompensasjon for CO2-avgift: 640,4 → 475,0.

- **Sp: fikk det.** På sida: «Fjerne avgiften for fiske og fangst (595 mill. kroner).» Kilde: Kap. 5543 post 70 «Fjerne CO2-avgiften for fiske og fangst», −595 påløpt.
- **SV: ville ikke prioritere.** På sida: «Kutte CO2-kompensasjonen til trålere (332 mill. kroner).» Kilde: NFD 919 73 «Kutte CO2-kompensasjon til trålere», −332.
- **Rødt: ville ikke prioritere.** På sida: «Kutte CO2-kompensasjonen til torsketrålere (120 mill. kroner).» Kilde: Kap. 919 post 73 «Kutte i CO2-kompensasjon for torsketrålere», −120.

## 15. Toll på klær

**Avtalen på sida:** Regjeringens kutt i tollen er ikke med (675 mill. kroner). Toll eller gebyr på lavverdivarer skal utredes i revidert budsjett for 2027.

Kilde: F: FIN 5511 70 «Reversere reduksjonen i tollavgift på klær og tekstiler», 675. A punkt 37 og punkt 20 (lavverdivarer utredes til RNB 2027).

**Regjeringen foreslo, på sida:** Lavere toll på klær og tekstiler.

Grunnlag: [avtaleteksten eller partienes budsjetter] A punkt 37: «regjeringens forslag om å redusere tollen på tekstiler».

- **Sp: fikk noe.** På sida: «Ikke kutte tollen (675 mill. kroner), og innføre toll på småpakker (400 mill. kroner).» Kilde: Kap. 5511 post 70 «Ikke redusere tollavgifter på klær og tekstiller», 675. «Innføre småpakketoll på varer som importeres direkte fra utenlandsk nettbutikk», 400. Andel: 63 prosent. 675 av 675 + 400.
- **SV: fikk noe.** På sida: «Reversere kuttet og fjerne tollfritaket (1,2 mrd. kroner).» Kilde: «Fjerne tekstiltollfritaket og reversere regjeringens kutt i tekstiltollen», 1 175. Andel: 57 prosent. 675 av 1 175.
- **Rødt: fikk det.** På sida: «Reversere kuttet (675 mill. kroner).» Kilde: Kap. 5511 post 70 «Reversere foreslått kutt i tekstiltollen», 675.

## 16. Våpengebyr

**Avtalen på sida:** Inntektene fra våpengebyrene kuttes med 166 mill. kroner, til 46 mill. kroner. Det er lavere enn i 2026.

Kilde: F: JD 3440 5 «Reduserte inntekter fra våpengebyr», 165,7. Gul bok 2027 har 211,6 på kap. 3440 post 5, så 45,9 står igjen. Saldert budsjett 2026 har 136,7.

**Regjeringen foreslo, på sida:** Våpengebyrer for 212 mill. kroner, opp fra 137 mill. kroner i 2026.

Grunnlag: [Gul bok 2027 mot saldert budsjett 2026] Saldert budsjett 2026 → Gul bok 2027, mill. kroner: kap. 3440 post 5 Gebyr - våpenforvaltningen: 136,7 → 211,6.

- **Sp: fikk det.** På sida: «Ikke øke våpen- og passgebyrene (170 mill. kroner).» Kilde: Kap. 3440 «Våpengebyr og passgebyr økes ikke», 170.
- **SV: fikk det.** På sida: «Mindre økning i våpengebyrene (90 mill. kroner).» Kilde: JD 3440 5 «Redusert økning i våpengebyr», 90.
- **Rødt: ingen krav.** Søkt etter våpengebyr og kap. 3440.

## 17. Elavgift for datasentre

**Avtalen på sida:** Ingen høyere avgift nå. Regjeringen skal utrede en høyere sats og legge fram en vurdering senest i budsjettet for 2028.

Kilde: Ingen linje i F. A punkt 32: «utrede en høyere el-avgiftssats for datasentre», vurdering «senest innen statsbudsjettet for 2028».

**Regjeringen foreslo, på sida:** Høyere elavgift for datasentre var ikke med.

Grunnlag: [avtaleteksten eller partienes budsjetter] A punkt 32 ber om en utredning. Alle tre partiene har avgiften som ny inntekt i sine budsjetter.

- **Sp: fikk ikke.** På sida: «34 øre per kWh, som i Sverige (1,2 mrd. kroner).» Kilde: Kap. 5541 post 70 «Økt elavgift datasenter til 34 øre/kWh (svensk nivå)», 1 227.
- **SV: fikk ikke.** På sida: «29 øre per kWh (1,0 mrd. kroner).» Kilde: «Innføre høy elavgift på datasentre på 29 øre/kWh», 1 010.
- **Rødt: fikk ikke.** På sida: «34 øre per kWh, som i Sverige (838 mill. kroner).» Kilde: Kap. 5541 post 70 «Øke elavgift på datasentre til svensk nivå på 34 øre/kWh», 838.

## 18. Posten og lørdagsavisen

**Avtalen på sida:** 200 mill. kroner til et landsdekkende prøveprosjekt der eldre over 75 år får posten levert på døra, og 75 mill. kroner til lørdagsavis der det ikke finnes avisbud.

Kilde: F: SD 1372 70 «Tilskudd til prøveordning (Posten)», 200. SD 1370 70 «Distribusjon av aviser på lørdager til områder uten kommersielle avisbudnett», 75. A punkt 28.

**Regjeringen foreslo, på sida:** Kjøpet av posttjenester kuttes med 491 mill. kroner, og postombæringen går ned til én dag i uka.

Grunnlag: [Gul bok 2027 mot saldert budsjett 2026] Saldert budsjett 2026 → Gul bok 2027, mill. kroner: kap. 1370 post 70 Kjøp av posttjenester: 2 012,0 → 1 520,7. A punkt 28: «regjeringens forslag om å redusere postombæringen til 1 dag per uke».

- **Sp: fikk det.** På sida: «Levering på døra og lørdagsavis i distriktene (325 mill. kroner).» Kilde: Kap. 1370 post 70 «Posten AS: Dørterskeltjeneste og lørdagsaviser i distriktene», 325.
- **SV: fikk det.** På sida: «Levering på døra og lørdagsavis (250 mill. kroner).» Kilde: SD 1370 70 «Posten - Innføre dørterskeltjeneste og fortsette med lørdagsavis», 250.
- **Rødt: fikk noe.** På sida: «Reversere kuttet i Posten, prøveprosjekt med levering på døra og lørdagsavis (566 mill. kroner).» Kilde: Kap. 1370 post 70 «Reversere kuttet til Posten, sikre postombæring i hele landet og gjennomføre prøveprosjekt med en landsomfattende dørterskeltjeneste», 491. «Videreføre avisombæring på lørdager», 75. Andel: 49 prosent. 200 + 75, mot 491 + 75.

## 19. Jernbane

**Avtalen på sida:** 400 mill. kroner mer til fornying og 52 mill. kroner til kryssingsspor på Ofotbanen. Styringen av jernbanesektoren skal evalueres eksternt i 2027.

Kilde: F: SD 1352 72 «Fornying av jernbanen», 400. SD 1352 73 «Oppstart av kryssingsspor på Ofotbanen (Søsterbekk)», 52. A punkt 18 (ekstern evaluering i 2027) og punkt 64.

**Regjeringen foreslo, på sida:** Fornyingen kuttes fra 7,9 til 7,2 mrd. kroner.

Grunnlag: [Gul bok 2027 mot saldert budsjett 2026] Saldert budsjett 2026 → Gul bok 2027, mill. kroner: kap. 1352 post 72 Kjøp av infrastrukturtjenester - fornying og mindre investeringer: 7 853,6 → 7 249,3.

- **Sp: fikk lite.** På sida: «52 mill. kroner til kryssingsspor på Ofotbanen og 250 mill. kroner til ny Hamar stasjon.» Kilde: Kap. 1352 post 73 «Oppstart krysningsspor Ofotbanen (Søsterbekk)», 52. «Oppstartsbevilgning til ny Hamar stasjon», 250. Andel: 17 prosent. 52 til kryssingsspor (hele det kravet), ingenting til Hamar stasjon (250). Fornying var ikke Sps krav.
- **SV: fikk noe.** På sida: «800 mill. kroner til vedlikehold, 160 mill. kroner til Ofotbanen og 250 mill. kroner til ny Hamar stasjon.» Kilde: SD 1352 72 «Vedlikehold av jernbane (Røros- og Solørbanen, Sørlandsbanen, Gjøvikbanen, Tinnosbanen mfl)», 800. SD 1352 73 «Ofotbanen, Søsterbekk kryssningspor», 160. «Hamar Stasjon», 250. Andel: 37 prosent. 400 + 52, mot 800 + 160 + 250.
- **Rødt: fikk noe.** På sida: «600 mill. kroner til fornying og 120 mill. kroner til kryssingsspor på Ofotbanen.» Kilde: Kap. 1352 post 72 «Økt satsing på fornying av jernbanen», 600. Post 73 «Gi oppstartsbevilgning til nye kryssingsspor på Ofotbanen», 120. Andel: 63 prosent. 400 + 52, mot 600 + 120.

## 20. Hurtigbåt

**Avtalen på sida:** 125 mill. kroner til lavere billettpriser i andre halvår 2027. Målet er å halvere prisene.

Kilde: F: SD 572 60 «Tilskudd for å redusere billettprisen på Hurtigbåt fra 1. juli», 125. A punkt 49: «med mål om en halvering av prisene», prisreduksjon «i andre halvår i 2027». Sp hadde 250 i sitt budsjett, så avtalen gir halvparten.

**Regjeringen foreslo, på sida:** Tilskuddet var ikke med.

Grunnlag: [følger av forlikstabellen] Følger av forlikstabellen: beløpet er et tillegg til regjeringens forslag.

- **Sp: fikk noe.** På sida: «250 mill. kroner til lavere billettpriser, som første skritt mot halvering.» Kilde: Ny post «Tilskudd for å redusere billettprisene for hurtigbåt», 250. Tekst: «som et første skritt mot halvering av hurtigbåttakstene». Andel: 50 prosent. 125 av 250.
- **SV: ingen krav.** Bare «Hurtigbåtprogrammet - grønn skipsfart», 200, som gjelder utslipp og ikke billettpris.
- **Rødt: ingen krav.** Søkt etter hurtigbåt.

## 21. Bredbånd og nærbutikker

**Avtalen på sida:** 50 mill. kroner til bredbånd i distriktene og 50 mill. kroner til Merkur-ordningen for distriktsbutikker.

Kilde: F: DFD 1541 60 «Bredbånd i distriktene», 50. KDD 554 73 «Merkur-ordningen», 50.

**Regjeringen foreslo, på sida:** Merkur-ordningen kuttes fra 99 til 63 mill. kroner.

Grunnlag: [Gul bok 2027 mot saldert budsjett 2026] Saldert budsjett 2026 → Gul bok 2027, mill. kroner: kap. 554 post 73 Merkur: 98,6 → 62,9.

- **Sp: fikk noe.** På sida: «200 mill. kroner til bredbånd og 60 mill. kroner til Merkur og beredskapsbutikker.» Kilde: Kap. 1541 post 60 «Økt støtte til bredbåndsbygging i distriktene», 200. Kap. 554 post 73 «Styrke Merkur ordningen og satsing på beredskapsbutikker», 60. Andel: 38 prosent. 50 + 50, mot 200 + 60.
- **SV: fikk det.** På sida: «Reversere kuttet i Merkur (39 mill. kroner).» Kilde: KDD 554 73 «Reversere kutt i Merkur-programmet (støtte til dagligvarebutikker i distriktet)», 39.
- **Rødt: fikk det.** På sida: «Reversere kuttet i Merkur (39 mill. kroner).» Kilde: Kap. 554 post 73 «Reversere kutt i Merkur-ordningen», 39.

## 22. Politi

**Avtalen på sida:** 50 mill. kroner til flere ansatte i politidistriktene.

Kilde: F: JD 440 1 «Politiet - grunnbemanning», 50. A punkt 57.

**Regjeringen foreslo, på sida:** 26,1 mrd. kroner til politiet, opp fra 25,5 mrd. kroner.

Grunnlag: [Gul bok 2027 mot saldert budsjett 2026] Saldert budsjett 2026 → Gul bok 2027, mill. kroner: kap. 440 post 1 Driftsutgifter: 25 481,8 → 26 122,2.

- **Sp: fikk lite.** På sida: «200 mill. kroner til økt grunnbemanning.» Kilde: Kap. 440 post 01 «Økt grunnbemanning i politiet for å sikre lokal tilstedeværelse …», 200. Andel: 25 prosent. 50 av 200.
- **SV: ville ikke prioritere.** På sida: «Flytte 235 mill. kroner fra politiets grunnfinansiering til spisse satsinger, kriminalomsorg og domstoler.» Kilde: JD 440 1 «Omprioritere fra grunnfinansiering til spisse satsinger», −115. «Omprioritering til kriminalomsorg og domstol for å se hele straffesakskjeden i sammenheng», −120.
- **Rødt: ingen krav.** Ingen linje om grunnbemanning. Rødt flytter 300 fra Politiets utlendingsenhet til politiets drift (netto 0), og har små poster til etterforskning og Økokrim.

## 23. Barnetrygd

**Avtalen på sida:** Ingen endring.

Kilde: Ingen linje om barnetrygd i F eller A.

**Regjeringen foreslo, på sida:** Barnetrygden prisjusteres ikke.

Grunnlag: [Gul bok 2027 mot saldert budsjett 2026] Saldert budsjett 2026 → Gul bok 2027, mill. kroner: kap. 845 post 70 Tilskudd: 30 309,0 → 30 060,0. SV og Rødt har egne poster for å prisjustere.

- **Sp: ingen krav.** Bare kap. 845 post 70 «Ikke utbetale barnetrygd utenfor EØS-området», −39.
- **SV: fikk ikke.** På sida: «Prisjustere fra 1. januar (810 mill. kroner).» Kilde: Satsingstabell «Prisjustere barnetrygden fra 1. januar», 810.
- **Rødt: fikk ikke.** På sida: «Prisjustere, og mer til enslige forsørgere (1,5 mrd. kroner).» Kilde: «Prisjustering av barnetrygden», 743. «Barnetrygd for enslige forsørgere», 747.

## 24. Engangsstønad ved fødsel

**Avtalen på sida:** Regjeringens kutt er fjernet (106 mill. kroner).

Kilde: F: BFD 2350 70 «Engangsstønad», 106.

**Regjeringen foreslo, på sida:** Engangsstønaden kuttes fra 730 til 612 mill. kroner.

Grunnlag: [Gul bok 2027 mot saldert budsjett 2026] Saldert budsjett 2026 → Gul bok 2027, mill. kroner: kap. 2530 post 71 Engangsstønad ved fødsel og adopsjon: 730,0 → 612,0. SV: «Beholde engangsstønaden på dagens nivå».

- **Sp: fikk det.** På sida: «Øke engangsstønaden til 95 149 kroner (127 mill. kroner).» Kilde: Kap. 2530 post 70 «Øke engangsstøtten ved fødsel og adopsjon til kr 95 149», 127.
- **SV: fikk det.** På sida: «Beholde dagens nivå (106 mill. kroner).» Kilde: BFD 2530 70 «Beholde engangsstønaden på dagens nivå», 106.
- **Rødt: fikk det.** På sida: «Reversere kuttet (106 mill. kroner).» Kilde: Satsingstabell «Reversere kutt i engangsstønaden», 106.

## 25. Minstepensjon, uføre og AAP

**Avtalen på sida:** Ingen økning i minstesatsene, og ingen endring for unge på AAP.

Kilde: Ingen linje om minstepensjon, uføretrygd eller AAP i F eller A.

**Regjeringen foreslo, på sida:** Ingen økning utover vanlig regulering. Kuttet for unge på AAP står.

Grunnlag: [avtaleteksten eller partienes budsjetter] SV: «Reversere kuttet til unge AAP-mottakere». Rødt: «Reversere kuttet for unge mottakere av arbeidsavklaringspenger (AAP)». Satsene er ikke kontrollert mot Prop. 1 S.

- **Sp: ingen krav.** Sp har ikke krav om høyere satser. Kap. 2651 post 70 har en innsparing på 1 000 fra tettere oppfølging av AAP-mottakere.
- **SV: fikk ikke.** På sida: «10 000 kroner høyere minstesats i AAP (380 mill. kroner), og reversere kuttet for unge på AAP (680 mill. kroner).» Kilde: AID 2651 70 «Øke minstesatsen for AAP-mottakere med 10 000», 380. «Reversere kuttet til unge AAP-mottakere», 680.
- **Rødt: fikk ikke.** På sida: «15 000 kroner mer i året til minstepensjonister, uføre og folk på AAP (3,9 mrd. kroner), og reversere kuttet for unge på AAP (487 mill. kroner).» Kilde: «Minstepensjon», 1 559. «Uføretrygd minstesats», 1 737. «Arbeidsavklaringspenger (AAP) minstesats», 611. Sum 3 907. Kap. 2651 post 70 «Reversere kuttet for unge mottakere av arbeidsavklaringspenger (AAP) med tre årskull fra 1. mai», 487.

## 26. Studiestøtte

**Avtalen på sida:** Ikke med.

Kilde: Ingen linje om studiestøtte i F. A punkt 52 gjelder bare sletting av studiegjeld på Svalbard.

**Regjeringen foreslo, på sida:** Økningen partiene krevde, var ikke med.

Grunnlag: [følger av forlikstabellen] Kravene er regnet mot regjeringens forslag. Regjeringens egen regulering av studiestøtten er ikke kontrollert.

- **Sp: ingen krav.** Bare nedskriving av studielån i distriktene.
- **SV: fikk ikke.** På sida: «10 prosent høyere studiestøtte fra 1. august.» Kilde: KD 2410 90 «Studiestøtten økes med 10 %», 1 120 (lån). Tekst: «Økt studiestøtte på 10% fra 1 august».
- **Rødt: fikk ikke.** På sida: «15 000 kroner mer i året i lån og stipend fra høsten 2027.» Kilde: Kap. 2410 post 50 «Øke studielån og stipend med 15 000 kroner i året fra studiestart høsten 2027», 451. Post 90 «Øke studielån med 15 000 kr/året fra studieåret 2027/2028», 1 588.

## 27. Bostøtte

**Avtalen på sida:** Ikke med.

Kilde: Ingen linje om bostøtte i F eller A.

**Regjeringen foreslo, på sida:** 4,2 mrd. kroner til bostøtte, om lag som i 2026.

Grunnlag: [Gul bok 2027 mot saldert budsjett 2026] Saldert budsjett 2026 → Gul bok 2027, mill. kroner: kap. 581 post 70 Bostøtte: 4 280,0 → 4 210,0.

- **Sp: ingen krav.** Søkt etter bostøtte.
- **SV: fikk ikke.** På sida: «5 prosent høyere bostøtte (193 mill. kroner).» Kilde: KDD 581 70 «Øke bostøtten med 5%», 193.
- **Rødt: fikk ikke.** På sida: «Bostøtte til alle som mottar minsteytelser (500 mill. kroner).» Kilde: Kap. 581 post 70 «Heve inntektsgrensen slik at alle mottakere av minsteytelser har rett på bostøtte», 500.

## 28. Sykepenger for uføre i jobb

**Avtalen på sida:** Kuttet står (34 mill. kroner).

Kilde: Ingen linje i F som reverserer kuttet. Ordene sykepenger og uføre finnes ikke i A. Tallet 34 mill. er Gautes (stemmer med Rødts 38 minus 4 til VTA).

**Regjeringen foreslo, på sida:** Uføre i jobb mister retten til sykepenger utover de 16 dagene arbeidsgiveren betaler, og til foreldrepenger og pleiepenger.

Grunnlag: [ikke kontrollert] Beskrivelsen er Gautes. Regjeringens pressemelding fra november sier at «uføre som er i arbeid får begrenset rett til sykepenger».

- **Sp: ingen krav.** Sp har bare linja om VTA.
- **SV: fikk ikke.** På sida: «Stanse kuttet (19 mill. kroner).» Kilde: AID 2650 70 «Stanse kutt i rettigheter til sykepenger for uføre», 19.
- **Rødt: fikk ikke.** På sida: «Reversere kuttet (38 mill. kroner).» Kilde: Kap. 2650 post 70 «Reversere regjeringens forslag om kutt i sykepenger og foreldrepenger for uføre», 38.

## 29. Sykepenger for ansatte i VTA

**Avtalen på sida:** Ansatte i varig tilrettelagt arbeid beholder full rett til sykepenger (4 mill. kroner). Regjeringen varslet dette unntaket selv i november.

Kilde: F: AID 2650 70 «Fulle sjukepengerettigheter for personer med VTA», 3,8, og post 75, 0,2.

**Regjeringen foreslo, på sida:** Kuttet i sykepenger gjaldt først også dem.

Grunnlag: [regjeringen.no] Regjeringens pressemelding fra november: «Regjeringen vil samtidig gi unntak til VTA-deltakere».

- **Sp: fikk det.** På sida: «Beholde full rett (4 mill. kroner).» Kilde: Kap. 2650 post 70 «Framleis fulle sjukepengerettar for personar med VTA», 3,8, og post 75, 0,2. Sps tekst sier 20 mill. kroner, tabellen sier 4.
- **SV: ingen krav.** Søkt etter VTA og varig tilrettelagt.
- **Rødt: fikk det.** På sida: «Gi rett til sykepenger (5 mill. kroner).» Kilde: Kap. 2650 post 70 «Gi personer ansatt i VTA-bedrifter rett på sykepenger», 5,0.

## 30. Egenandeler på helse

**Avtalen på sida:** Uføre slipper egenandel på blå resept (233 mill. kroner). Egenandelene for helsetjenester og medisiner fryses (190 mill. kroner).

Kilde: F: HOD 2752 72 «Innføre egenandelsfritak for uføre (i blåresept-ordningen)», 233. «Fryse egenandeler for helsetjenester og medisiner», 190.

**Regjeringen foreslo, på sida:** Fritaket og frysen var ikke med.

Grunnlag: [følger av forlikstabellen] Følger av forlikstabellen: beløpet er et tillegg til regjeringens forslag.

- **Sp: ingen krav.** Søkt etter egenandel, frikort.
- **SV: ingen krav.** Søkt etter egenandel, frikort. Bare blå resept for kvinner i overgangsalder.
- **Rødt: fikk lite.** På sida: «Fritak for uføre (233 mill. kroner) og frikort allerede ved 2 500 kroner (1,5 mrd. kroner).» Kilde: Kap. 2752 post 72 «Innføre egenandelsfritak for uføre», 233. «Kutte prisen på medisiner og helsetjenester ved å redusere frikortgrensa til 2 500 kroner», 1 500. Satsingstabellens 1 857 er summen av disse og to andre poster. Andel: 24 prosent. 233 (uføre) + 190 (frys av egenandeler), mot 233 + 1 500. Uten frysen: 13 prosent.

## 31. Rettshjelp og rettferdsvederlag

**Avtalen på sida:** 40 mill. kroner til rettshjelptiltak og 20 mill. kroner til Stortingets rettferdsvederlagsordning. Regjeringen skal foreslå hvordan formålet med ordningen kan videreføres.

Kilde: F: JD 470 72 «Spesielle rettshjelpstiltak», 40. JD 471 73 «Stortingets rettferdsvederlagsordning», 20. A punkt 23.

**Regjeringen foreslo, på sida:** Rettshjelptiltakene kuttes fra 96 til 65 mill. kroner, og rettferdsvederlaget fra 38 til 20 mill. kroner.

Grunnlag: [Gul bok 2027 mot saldert budsjett 2026] Saldert budsjett 2026 → Gul bok 2027, mill. kroner: kap. 470 post 72 Tilskudd til spesielle rettshjelptiltak: 96,0 → 64,5; kap. 471 post 73 Stortingets rettferdsvederlagsordning: 38,3 → 19,9. SV: «Ikke avvikle rettferdsvederlagsordningen».

- **Sp: fikk det.** På sida: «20 mill. kroner mer til rettshjelptiltak.» Kilde: Kap. 470 post 72 «Rettshjelp – øke støtten til særskilte rettshjelptiltak sammenlignet med regjeringens forslag», 20.
- **SV: fikk noe.** På sida: «Beholde rettferdsvederlaget (20 mill. kroner), 40 mill. kroner til rettshjelptiltak og høyere inntektsgrense for fri rettshjelp (100 mill. kroner).» Kilde: JD 471 73 «Ikke avvikle rettferdsvederlagsordningen», 20. JD 470 72 «Øke tilskuddet til spesielle rettshjelpstiltak …», 40, pluss 7 til utlendingsfeltet. JD 470 1 «Oppjustere inntektsgrensen for fri rettshjelp», 100. Andel: 36 prosent. 20 + 40, mot 20 + 47 + 100.
- **Rødt: fikk det.** På sida: «Reversere begge kuttene (59 mill. kroner).» Kilde: Kap. 470 post 72 «Reversere kutt og øke tilskudd til spesielle rettshjelpstiltak», 40. Kap. 471 post 73 «Reversere kutt i Stortingets rettferdsvederlagsordning», 19.

## 32. Erstatning til oljepionerene og Kielland-ofrene

**Avtalen på sida:** Ingen høyere erstatning. Kielland-nettverket får 2 mill. kroner i tilskudd.

Kilde: F: ED 1800 73 «Tilskudd til Kielland-nettverket», 2,0. Ingen linje om erstatning.

**Regjeringen foreslo, på sida:** Erstatningsordning på 8 G for oljepionerene.

Grunnlag: [Gul bok 2027 mot saldert budsjett 2026] Saldert budsjett 2026 → Gul bok 2027, mill. kroner: kap. 647 post 70 Kompensasjonsutbetalinger til oljepionerene: 434,0 → 52,9. Rødt: «Stortingsflertallet har opprettet en erstatningsordning for oljepionerene på 8 G».

- **Sp: fikk ikke.** På sida: «Løse begge sakene og finansiere dem i budsjettforhandlingene (uten beløp).» Kilde: Tekst, ingen budsjettlinje: «Senterpartiet meiner desse to sakene må løysast og få si finansiering gjennom budsjettforhandlingane hausten 2026».
- **SV: ingen krav.** Søkt etter oljepioner, Kielland.
- **Rødt: fikk ikke.** På sida: «65 G til oljepionerene (908 mill. kroner) og til Kielland-ofrene (1,9 mrd. kroner), og 2 mill. kroner til Kielland-nettverket.» Kilde: Kap. 647 post 70 «Øke erstatningen til oljepionerene til 65 G», 908. «Gi 65 G i erstatning til Kielland-ofrene», 1 882. Kap. 646 post 72 «Gi driftsstøtte til Kielland-nettverket», 2,0. Andel: 0.1 prosent. 2 til Kielland-nettverket, mot 908 + 1 882 + 2. Ingenting til erstatning.

## 33. Bistand

**Avtalen på sida:** Ingen økning i budsjettet for 2027. Bistanden får 250 mill. kroner ekstra i nysalderingen av budsjettet for 2026.

Kilde: F oppsummering: «Nysaldering Bistand», 250. Ingen linje om bistand i 2027-tabellen. Ordet bistand finnes ikke i A.

**Regjeringen foreslo, på sida:** 57,6 mrd. kroner, om lag 1 mrd. mer enn i 2026.

Grunnlag: [regjeringen.no] regjeringen.no, Statsbudsjettet 2027 A til Å: «bistandsbudsjett på 57,6 milliarder kroner for 2027, en økning på cirka 1 milliard kroner». Andelen av BNI er ikke funnet. Rødt skriver at andelen går ned.

- **Sp: ville ikke prioritere.** På sida: «Kutte i regionbevilgninger og annen bistand, men gi mer til Verdens matvareprogram (250 mill. kroner) og Norfund.» Kilde: Rammeområde 4: «Netto endring -4981,9». Blant annet «Redusere regionbevilgning til Midtøsten og Nord-Afrika», −350, og «Kutt i EØS-finansieringsordningen 2021-2028», −980 (ikke bistand). Økninger: «Verdens matvareprogram», 250, og Norfund.
- **SV: fikk lite.** På sida: «1 prosent.» Kilde: Tekst: «SV bruker selvfølgelig 1 prosent av BNI til bistand». Rammeområde 4: sum 4 521. Andel: 6 prosent. 250 i nysalderingen for 2026, mot 4 521 i SVs ramme for 2027.
- **Rødt: fikk lite.** På sida: «3,9 mrd. kroner mer.» Kilde: Satsingstabell «Reversere bistandskutt og økt støtte til nødhjelp og humanitær bistand», 3 938. Andel: 6 prosent. 250 i nysalderingen for 2026, mot 3 938.

## 34. Folkehøgskole

**Avtalen på sida:** Stipendandelen for elevene beholdes på 40 prosent (98 mill. kroner).

Kilde: F: KD 2410 50 «Folkehøgskoler: 40 % omgjøring for folkehøgskoleelever», 98,1. A punkt 65.

**Regjeringen foreslo, på sida:** Stipendandelen ned til 15 prosent.

Grunnlag: [avtaleteksten eller partienes budsjetter] SV: «ikke det foreslåtte nivået på 15%».

- **Sp: fikk det.** På sida: «Beholde 40 prosent (98 mill. kroner).» Kilde: Kap. 2410 post 70 «Beholde 40% omgjøring for folkehøgskoleelever», 98,1.
- **SV: fikk det.** På sida: «Beholde 40 prosent (98 mill. kroner).» Kilde: «Reversere kutt i stipendandel for folkehøgskoleelever, slik at stipendet beholdes på 40%», 98.
- **Rødt: fikk det.** På sida: «Beholde 40 prosent (98 mill. kroner).» Kilde: Kap. 2410 post 50 «Øke stipendandelen for elever på folkehøgskoler til 40 prosent», 98.

## 35. Leksehjelp

**Avtalen på sida:** Ikke med. Kuttet står.

Kilde: Ingen linje om leksehjelp i F eller A.

**Regjeringen foreslo, på sida:** Kutt i leksehjelpen.

Grunnlag: [avtaleteksten eller partienes budsjetter] SV: «Reversere kuttet til leksehjelp».

- **Sp: ingen krav.** Søkt etter leksehjelp.
- **SV: fikk ikke.** På sida: «Reversere kuttet (654 mill. kroner).» Kilde: KDD 571 60 «Reversere kuttet til leksehjelp», 654.
- **Rødt: ingen krav.** Søkt etter leksehjelp.

## 36. Skogvern og natur

**Avtalen på sida:** 300 mill. kroner til frivillig skogvern, bevilget på 2026-budsjettet. 200 mill. kroner til naturrestaurering og 100 mill. kroner til Oslofjorden i 2027.

Kilde: F oppsummering: «Nysaldering Frivillig skogvern», 300. F: KLD 1420 31 «Naturrestaurering: Tiltak for naturrestaurering i statlig regi», 80. KLD 1420 80 «Naturrestaurering: Tilskudd til naturrestaurering», 70, og «Tilskudd til naturrestaurering i private initiativer», 50. KLD 1420 30 og 80 «Oslofjorden», 50 + 50.

**Regjeringen foreslo, på sida:** Skogvernet kuttes fra 380 til 253 mill. kroner.

Grunnlag: [Gul bok 2027 mot saldert budsjett 2026] Saldert budsjett 2026 → Gul bok 2027, mill. kroner: kap. 1420 post 32 Statlige erverv, vern av naturområder: 380,2 → 253,1; kap. 1420 post 31 Tiltak i verneområder, tiltak for villrein og naturrestaurering: 273,6 → 195,0.

- **Sp: ville ikke prioritere.** På sida: «Kutte 232 mill. kroner i frivillig skogvern.» Kilde: Kap. 1420 post 32 «Kutt i midler til frivillig skogvern», −231,6.
- **SV: fikk noe.** På sida: «900 mill. kroner til skogvern og 300 mill. kroner til naturrestaurering og Oslofjorden.» Kilde: KLD 1420 32 «Skogvern», 900. «Naturrestaurering og tiltak for Oslofjorden (100 av disse skal gå til oppkjøp av friluftsområder …)», 300. Andel: 50 prosent. 300 + 200 + 100, mot 900 + 300.
- **Rødt: fikk det.** På sida: «350 mill. kroner til skogvern og 150 mill. kroner til naturrestaurering.» Kilde: Kap. 1420 post 32 «Styrking av frivillig skogvern», 350. Post 31 «Reversere regjeringens kutt og øke støtten til naturrestaurering», 150.

## 37. Enova

**Avtalen på sida:** 1,85 mrd. kroner, bevilget på 2026-budsjettet: 1,1 mrd. kroner til å kutte utslipp fra industri og avfallsforbrenning, blant annet med karbonfangst, og 750 mill. kroner til tungtransporten.

Kilde: F oppsummering: «Nysaldering Enova - blandede og biogene utslipp», 1 100. «Nysaldering Enova - tungtransport», 750. Uttrykket blandede og biogene utslipp brukes i Enovas styringsavtale om utslipp fra industri og avfallsforbrenning (CO2-fangst).

**Regjeringen foreslo, på sida:** Overføringene til Enova går ned fra 7,9 til 4,1 mrd. kroner.

Grunnlag: [Gul bok 2027 mot saldert budsjett 2026] Saldert budsjett 2026 → Gul bok 2027, mill. kroner: kap. 1428 post 50 Overføring til Klima- og energifondet: 6 604,8 → 3 001,9; kap. 1825 post 50 Klima- og energifondet: 1 300,0 → 1 100,0. Sum 7 904,8 → 4 101,9.

- **Sp: ville ikke prioritere.** På sida: «Fjerne hele overføringen til Enova (4,1 mrd. kroner), men gi 300 mill. kroner til el- og gasslastebiler.» Kilde: Kap. 1428 post 50 «Kutt i overføringer til Klima- og energifondet», −3 002. Kap. 1825 post 50 «Kutt i overføringene til Klima- og energifondet», −1 100. Kap. 1428 post 50 «Støtteordning for kjøp av elektriske og gassdrevne lastebiler», 300.
- **SV: fikk noe.** På sida: «2 mrd. kroner til utslippskutt i industri og avfallsforbrenning og 1 mrd. kroner til elektriske lastebiler.» Kilde: KLD 1428 50 «ENOVA: Industri - kutte store klimagassutslipp i industrien og avfallsforbrenningsanlegg», 2 000. «ENOVA: Elektriske lastebiler», 1 000. Også havvind 1 500 og «Omdisponering av midler Enova», −2 500. Andel: 62 prosent. 1 100 + 750, mot 2 000 + 1 000.
- **Rødt: fikk lite.** På sida: «Flytte 1,6 mrd. kroner i Enova til strømsparing for folk med lav inntekt, industri, lastebiler og byggeplasser.» Kilde: Kap. 1428 post 50: lavinntektshusholdninger 1 000, kraftforedlende industri 200, utslippsfrie laste- og varebiler 200, byggeplasser 200, og «Omdisponering av uforpliktede midler og havvind-støtte i Klima- og energifondet», −1 600. Netto 0. Andel: 25 prosent. Industri og lastebiler: 200 + 200 av det Rødt krevde er dekket. Strømsparing (1 000) og byggeplasser (200) er ikke med.

## 38. Investeringer i landbruket

**Avtalen på sida:** 100 mill. kroner i investeringsmidler, bevilget på 2026-budsjettet.

Kilde: F oppsummering: «Nysaldering Investeringsmidler landbruket», 100.

**Regjeringen foreslo, på sida:** Økningen var ikke med.

Grunnlag: [følger av forlikstabellen] Følger av forlikstabellen: beløpet er et tillegg til regjeringens forslag.

- **Sp: fikk noe.** På sida: «200 mill. kroner til investeringer i fjøs.» Kilde: Ny post «IBU utenfor jordbruksoppgjøret, til investeringer i fjøs», 200. Andel: 50 prosent. 100 av 200.
- **SV: ingen krav.** Ingen linje om investeringsmidler.
- **Rødt: ingen krav.** Rødt har 100 til drenering og istandsetting av jord (kap. 1150 post 50), ikke investeringer i fjøs.

## 39. Skolemat

**Avtalen på sida:** Ikke med.

Kilde: Ingen linje om skolemat i F eller A.

**Regjeringen foreslo, på sida:** Gratis skolemat var ikke med.

Grunnlag: [følger av forlikstabellen] Kravene er regnet mot regjeringens forslag.

- **Sp: ingen krav.** Søkt etter skolemat, skolemåltid.
- **SV: fikk ikke.** På sida: «Gratis skolemåltid på ungdomstrinnet (415 mill. kroner).» Kilde: Satsingstabell «Innføre gratis skolemåltid for alle elever på ungdomstrinnet fra skoleåret 2026/2027», 415.
- **Rødt: fikk ikke.** På sida: «Fase inn gratis skolemat i grunnskolen (460 mill. kroner).» Kilde: Satsingstabell «Innfase gratis skolemat i grunnskolen», 460.

## 40. Kvoteflyktninger

**Avtalen på sida:** Ikke med.

Kilde: Ingen linje om kvoteflyktninger i F eller A.

**Regjeringen foreslo, på sida:** Kvoten er 100 plasser i 2026.

Grunnlag: [regjeringen.no] Justis- og beredskapsdepartementet 15.10.2025: «redusere kvoten fra 500 til 100 plasser i 2026». Forslaget for 2027 er ikke funnet.

- **Sp: ingen krav.** Søkt etter kvoteflyktning.
- **SV: fikk ikke.** På sida: «5 000 i året (965 mill. kroner).» Kilde: Satsingstabell «Ta imot 5000 kvoteflyktninger», 965.
- **Rødt: fikk ikke.** På sida: «5 000 i året, i tråd med FNs anbefaling (1,2 mrd. kroner).» Kilde: «5 000 kvoteflyktninger, herunder medisinsk evakuering fra Gaza», 1 156.
