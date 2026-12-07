# Kildelinjer for hver celle. Beløp i mill. kroner. F = forlikstabellen, A = avtaleteksten (punkt).
K = {
"Strøm": dict(avtale="Ingen linje i F. Ordet Norgespris finnes ikke i A.",
  reg="Økningen til 45 øre er omtalt i Rødts budsjett («regjeringens økning i Norgesprisen til 45 øre»).",
  Sp="Kap. 1820 post 77 «Norgespris på strøm til 41 øre/kWh», 1 000.",
  SV="ED 1820 77 «Reversere økningen utover prisjustering i Norgespris samt senke taket til 4500 kWh», 600.",
  Rødt="Satsingstabell «Fryse Norgesprisen på strøm», 1 200. Tekst: «budsjetterer med å fryse Norgesprisen på 40 øre»."),
"Tannlege": dict(avtale="F: HOD 572 60 «Tannhelsereform: 75 prosent kostnadsdekning for personer over 75 år … Knyttet til rettigheter fom. 1. juli», 1 925. F inndekning: HOD 2711 72 «Redusert refusjon folketrygden, Tannhelsereform», 265. A punkt 29 (alle omfattes i løpet av 2033) og punkt 31 (tannregulering t.o.m. 18 år fra 2028, 15 mill. til forberedelser).",
  reg="A punkt 29 og 31 viser at dette ikke lå i regjeringens forslag.",
  SV="KDD 572 60 «Gjøre nødvendig tannregulering gratis for alle barn», 500. «Gi 75 % rabatt på tannhelse for 29 og 30-åringer fra 1. juli», 152. «Styrke den offentlige tannhelsetjenesten …», 500. Sum 1 152.",
  Rødt="Kap. 2711 post 72 «Innfase egenandelstak på 2 500 kroner med 40 % refusjon over dette beløpet for tannhelsetjenester», 3 000. «Nødvendig tannregulering for alle opp til 18 år», 400. Sum 3 400.",
  Sp_ingen="Søkt etter tannhelse, tannlege, tannregulering."),
"Månedskort": dict(avtale="F: SD 1330 62 «Tilskudd til redusert pris månedskort», 1 310. A punkt 27: «fra våren 2027 til 499 kroner i gjennomsnitt, og minst til utgangen av 2027».",
  reg="A punkt 27: prisreduksjonen fra 2026 «vil vare noe tid ut i 2027», og bevilgningen kommer «når gjeldende rabatter utløper».",
  Sp="Kap. 1330 post 62 «Tilskudd til redusert pris på periodebilletter i fylkeskommunen», −200 (står under innsparinger).",
  SV="Satsingstabell «Øke tilskuddsordningen for billigere månedskort, stoppe den foreslåtte prisøkningen på 160 kroner», 620. I tillegg SD 1352 70 «Redusere prisen for månedskort på tog med 200 kr», 90.",
  Rødt="Satsingstabell «Opprettholde rimelige månedskort og reversere regjeringens prisøkning», 1 000."),
"Barnehagepris": dict(avtale="F: KD 571 60 «Billigere barnehage - redusere prisen med 200 kr fra 1. august», 242.",
  reg="Ikke kontrollert mot statsbudsjettet. 1 200 kroner er dagens makspris.",
  SV="KDD 571 60 «Halvere barnehageprisen med 600 kr fra 1. august», 1 078.",
  Sp_ingen="Søkt etter barnehagepris, makspris, foreldrebetaling. Treffet på «maksimalprisforskriften» gjelder drosjer.",
  Rødt_ingen="Søkt etter barnehagepris, makspris, foreldrebetaling."),
"Ansatte i barnehagene": dict(avtale="F: KD 231 60 «Tilskudd til toppet bemanning i barnehagene», 500.",
  reg="Ikke kontrollert mot statsbudsjettet.",
  Sp="Kap. 231 post 60 «Kutt i tilskudd til toppa bemanning (ses i sammenheng med økt kommuneramme)», −400.",
  SV="Satsingstabell «Øke bemanningen i alle barnehager gjennom et kraftig løft for toppet bemanning», 1 500.",
  Rødt="Kap. 231 post 60 «Toppe bemanningen ved å ansette ett ekstra årsverk til alle 2 500 barnehager med mer enn 50 barn fra høsten 2027», 800."),
"SFO": dict(avtale="F: KD 571 60 «SFO: 12 timers gratis SFO 4-trinn i sentralitetsone 4, 5 og 6 fra 1. august», 328,3. Ingen linje om bemanning i SFO.",
  reg="Ikke kontrollert mot statsbudsjettet.",
  SV="KDD 571 60 «Gratis halvdagsplass i SFO for 4. trinn fra 1. august, fullfinansiering», 1 072. Satsingstabell «Opprette ny ordning med tilskudd til bemanning i SFO for barn med særskilte behov», 500.",
  Rødt="Satsingstabell «Ansette 700 ekstra årsverk i SFO for å følge opp barn med vedtak om sosial støtte», 517.",
  Sp_ingen="Bare kap. 480 post 50 «Svalbard: Gratis SFO 1. til 3. trinn», 1,0."),
"Kommunene": dict(avtale="F: KDD 571 62 «Økte frie midler til kommunene (øke grunnskoletilskuddet til 1 million, øvrig bevilgning per innbygger)», 1 700. KDD 572 60 «Økte frie midler til fylkeskommunen (fordeles etter fylkesveinøkkel)», 300. KDD 575 60 «Ressurskrevende tjenester», 152,7. HOD 760 62 «Halv reversering av vertskommunetilskudd», 109,4.",
  reg="Ikke kontrollert mot statsbudsjettet.",
  Sp="Kap. 571 post 60 «Øke de frie inntektene til kommunene (2 mrd. til start omsorgsløft)», 3 793,5, hvorav 790 er innlemming av øremerkede tilskudd. Kap. 572 post 60 «Øke de frie inntektene til fylkeskommunene (Styrke fylkesvegene)», 1 000. Tekst: «1 mrd. kr. til å øke grunnskoletilskuddet til 1 mill. kr per» grunnskole. Kap. 575 post 60 «Ressurskrevende tjenester», 152,7. Kap. 760 post 62 «Vertskommunetilskuddet», 218,8.",
  SV="KDD 571 60 «Økt overføring til kommunene, frie midler», 4 000. KDD 572 60 «Økt overføring til fylkene, frie midler», 500. Satsingstabell «særlig ressurskrevende tjenester», 152,7.",
  Rødt="«Øke kommunenes frie inntekter», 4 096. «Øke fylkeskommunenes frie inntekter», 1 000. Kap. 760 post 62 «Reversere kutt i vertskommunetilskudd (HVPU-reformen)», 219."),
"Sykehusene": dict(avtale="F: HOD 732 72-75 «Sykehusramma», 1 000. A punkt 62: bør «blant annet benyttes til midlertidig inntektsstøtte til helseforetak i en særlig utfordrende økonomisk situasjon».",
  reg="Ikke kontrollert mot statsbudsjettet.",
  Sp="Kap. 732 post 72-75 «Kutte rentekostnadene til helseforetakene og styrke tjenestetilbudet», 2 140.",
  SV="HOD 732 72-75 «Styrket sykehusøkonomi og økt grunnbemanning», 1 500.",
  Rødt="Kap. 732 post 72-75 «Styrke sykehusøkonomien og bedre bemanningen», 1 000. Satsingstabell «Styrke sykehusøkonomien: Øke bemanninga og redusere rentekostnader», 1 260."),
"Bolig": dict(avtale="F: KDD 2412 90 «Øke lånerammen til Husbanken med 5 milliarder kroner», *251. KDD 581 76 «Tilskudd til utleieboliger i kommunene», 200. A punkt 30: «bevilges 100 mill. kroner til en ny tilskuddsordning for kommunale utleieboliger» (avviker fra tabellen). A punkt 60: «vil kunne utløse 1100 boliger». A punkt 12: korttidsutleie, «innen september 2027».",
  reg="A punkt 30: tilskuddsordningen ble avviklet i statsbudsjettet for 2024.",
  Sp="Kap. 2412 post 90 «Øke rammen til Husbanken med 10 mrd., blant annet til en satsing på trygghetsboliger», 502.",
  SV="«Øke låneramma til Husbanken med 20 milliarder», 1 005. «Tilskudd til å bygge flere utleieboliger i kommunene», 200.",
  Rødt="Kap. 2412 post 90 «Øke lånerammen for Husbanken med 10 mrd. kroner», 502. Kap. 581 post 78 «Gi tilskudd til bygging av 200 kommunale utleieboliger», 92."),
"Skatt på formue, utbytte og oppdrett": dict(avtale="Ingen linje i F om formuesskatt, utbytteskatt eller grunnrente. A punkt 34 ber bare om høring om inntektsfastsettelsen i grunnrenteskatten på havbruk.",
  reg="Ingen endring i F.",
  SV="Skattetabell: formuesskatt samlet 16 056. «Øke grunnrenteskatten på oppdrett til 35 prosent og fjerne bunnfradraget», 3 500. «Utbytteskatten økes (oppjusteringsfaktoren økes til 1,91 …)».",
  Rødt="Kap. 5501 post 70 «Gjøre formuesskatten mer progressiv», 16 420. «Øke utbytteskatten», 8 630.",
  Sp_ingen="Søkt etter formuesskatt, utbytteskatt, grunnrente."),
"Skatt på lønn": dict(avtale="F: FIN 5700 71 «Øke trygdeavgiften i lønn/trygd og næringsinntekt med 0,1 pst.-enheter sammenliknet med regjeringens forslag», 2 470. FIN 5501 72 «Øke personfradraget med 975 kroner … (fra 120 180 til 121 155)», −841. FIN 5501 70 «Øke satsen i trinn 4 og 5 med 0,1 %-enheter», 300. Netto 1 929.",
  reg="Satsene 7,6 og 7,4 prosent er fra en tidligere gjennomgang, ikke kontrollert på nytt mot Prop. 1 LS.",
  Sp="Kap. 5501 post 70 «Øke personfradraget med kr 4900», −4 110. «Økt skatt på høye inntekter», 4 652. Kap. 5701 post 70 «Minre reduksjon i trygdeavgiften ifht. regjeringens forslag», 1 232,5.",
  SV="Skattetabell: «Trinnskatt, trinn 1 fjernes», «trinn 2: innslagspunktet økes til 415 300 kr», «trinn 4: satsen økes til 18,2 pst og innslagspunktet reduseres» (800 000 kr), «trinn 5: satsen økes til 19 pst». Ingen linje om trygdeavgift eller personfradrag.",
  Rødt="Kap. 5501 post 70 «Innføre mer progressiv trinnskatt og endringer», 8 618. Tabell 1: personfradrag fra 120 180 til 123 180. Ingen linje om trygdeavgift."),
"Moms på mat": dict(avtale="Ingen linje i F eller A.", reg="Ingen endring i F.",
  Rødt="Kap. 5521 post 70 «Redusere merverdiavgift på mat fra 15 til 10 % fra 1. juli», −10 600 påløpt, −3 550 bokført.",
  Sp_ingen="Søkt etter matmoms, moms.", SV_ingen="Søkt etter matmoms, moms. Bare momsfritak på reparasjoner og nyhetstjenester."),
"Bensin og diesel": dict(avtale="F: FIN 5538 71 «Midlertidig redusere veibruksavgiften på mineralolje og biodiesel med 1 kroner per liter», −1 850. Ingen linje om bensin.",
  reg="Ikke kontrollert mot Prop. 1 LS. SV omtaler «kuttet i veibruksavgiften» i regjeringens forslag.",
  Sp="Kap. 5538 post 70 «Fjerne veibruksavgift på bensin frem til 1. juli 2027», −1 235. Post 71 «… autodiesel …», −1 900. Kap. 5543 post 70 «Ikke trappe opp CO2-avgiften», −2 460.",
  SV="«Reversere kuttet i veibruksavgiften på diesel (mineralolje) (0,5 kr)», 800. «… på bensin (0,5 kr)», 250.",
  Rødt="Kap. 5538 post 70 «Kutte i veibruksavgift for bensin - om lag 1,7 krone lavere pumpepris enn regjeringa», −1 300. Post 71 «… diesel og biodiesel …», −3 460."),
"CO2-avgift for fiskeflåten": dict(avtale="F: FIN 5543 70 «Midlertidig fjerning av CO2-avgift fiskeflåten», −950. A punkt 42: «ny vurdering av CO2-avgift for fiskeflåten senest i 2030».",
  reg="Ikke kontrollert mot Prop. 1 LS.",
  Sp="Kap. 5543 post 70 «Fjerne CO2-avgiften for fiske og fangst», −595 påløpt.",
  SV="NFD 919 73 «Kutte CO2-kompensasjon til trålere», −332.",
  Rødt="Kap. 919 post 73 «Kutte i CO2-kompensasjon for torsketrålere», −120."),
"Toll på klær": dict(avtale="F: FIN 5511 70 «Reversere reduksjonen i tollavgift på klær og tekstiler», 675. A punkt 37 og punkt 20 (lavverdivarer utredes til RNB 2027).",
  reg="A punkt 37: «regjeringens forslag om å redusere tollen på tekstiler».",
  Sp="Kap. 5511 post 70 «Ikke redusere tollavgifter på klær og tekstiller», 675. «Innføre småpakketoll på varer som importeres direkte fra utenlandsk nettbutikk», 400.",
  SV="«Fjerne tekstiltollfritaket og reversere regjeringens kutt i tekstiltollen», 1 175.",
  Rødt="Kap. 5511 post 70 «Reversere foreslått kutt i tekstiltollen», 675."),
"Våpengebyr": dict(avtale="F: JD 3440 5 «Reduserte inntekter fra våpengebyr», 165,7. Gul bok 2027 har 211,6 på kap. 3440 post 5, så 45,9 står igjen. Saldert budsjett 2026 har 136,7.",
  reg="Sp skriver «kraftig økning i våpengebyrene» om regjeringens forslag.",
  Sp="Kap. 3440 «Våpengebyr og passgebyr økes ikke», 170.",
  SV="JD 3440 5 «Redusert økning i våpengebyr», 90.",
  Rødt_ingen="Søkt etter våpengebyr og kap. 3440."),
"Posten og lørdagsavisen": dict(avtale="F: SD 1372 70 «Tilskudd til prøveordning (Posten)», 200. SD 1370 70 «Distribusjon av aviser på lørdager til områder uten kommersielle avisbudnett», 75. A punkt 28.",
  reg="A punkt 28: «regjeringens forslag om å redusere postombæringen til 1 dag per uke».",
  Sp="Kap. 1370 post 70 «Posten AS: Dørterskeltjeneste og lørdagsaviser i distriktene», 325.",
  SV="SD 1370 70 «Posten - Innføre dørterskeltjeneste og fortsette med lørdagsavis», 250.",
  Rødt="Kap. 1370 post 70 «Reversere kuttet til Posten, sikre postombæring i hele landet og gjennomføre prøveprosjekt med en landsomfattende dørterskeltjeneste», 491. «Videreføre avisombæring på lørdager», 75."),
"Jernbane": dict(avtale="F: SD 1352 72 «Fornying av jernbanen», 400. SD 1352 73 «Oppstart av kryssingsspor på Ofotbanen (Søsterbekk)», 52. A punkt 18 (ekstern evaluering i 2027) og punkt 64.",
  reg="Ikke kontrollert mot statsbudsjettet. Rødt skriver at regjeringen kutter i fornyingen.",
  Sp="Kap. 1352 post 73 «Oppstart krysningsspor Ofotbanen (Søsterbekk)», 52. «Oppstartsbevilgning til ny Hamar stasjon», 250.",
  SV="SD 1352 72 «Vedlikehold av jernbane (Røros- og Solørbanen, Sørlandsbanen, Gjøvikbanen, Tinnosbanen mfl)», 800. SD 1352 73 «Ofotbanen, Søsterbekk kryssningspor», 160.",
  Rødt="Kap. 1352 post 72 «Økt satsing på fornying av jernbanen», 600. Post 73 «Gi oppstartsbevilgning til nye kryssingsspor på Ofotbanen», 120."),
"Hurtigbåt": dict(avtale="F: SD 572 60 «Tilskudd for å redusere billettprisen på Hurtigbåt fra 1. juli», 125. A punkt 49: «med mål om en halvering av prisene», prisreduksjon «i andre halvår i 2027».",
  reg="Ikke kontrollert mot statsbudsjettet.",
  Sp="Ny post «Tilskudd for å redusere billettprisene for hurtigbåt», 250. Tekst: «som et første skritt mot halvering av hurtigbåttakstene».",
  SV_ingen="Bare «Hurtigbåtprogrammet - grønn skipsfart», 200, som gjelder utslipp og ikke billettpris.",
  Rødt_ingen="Søkt etter hurtigbåt."),
"Bredbånd og nærbutikker": dict(avtale="F: DFD 1541 60 «Bredbånd i distriktene», 50. KDD 554 73 «Merkur-ordningen», 50.",
  reg="SV og Rødt skriver «reversere kutt i Merkur».",
  Sp="Kap. 1541 post 60 «Økt støtte til bredbåndsbygging i distriktene», 200. Kap. 554 post 73 «Styrke Merkur ordningen og satsing på beredskapsbutikker», 60.",
  SV="KDD 554 73 «Reversere kutt i Merkur-programmet (støtte til dagligvarebutikker i distriktet)», 39.",
  Rødt="Kap. 554 post 73 «Reversere kutt i Merkur-ordningen», 39."),
"Politi": dict(avtale="F: JD 440 1 «Politiet - grunnbemanning», 50. A punkt 57.",
  reg="Ikke kontrollert mot statsbudsjettet.",
  Sp="Kap. 440 post 01 «Økt grunnbemanning i politiet for å sikre lokal tilstedeværelse …», 200.",
  SV_ingen="Ingen linje om grunnbemanning. SV omprioriterer innen kap. 440.",
  Rødt_ingen="Ingen linje om grunnbemanning. Rødt flytter 300 fra Politiets utlendingsenhet til drift (netto 0)."),
"Barnetrygd": dict(avtale="Ingen linje om barnetrygd i F eller A.", reg="Ikke kontrollert mot statsbudsjettet.",
  SV="Satsingstabell «Prisjustere barnetrygden fra 1. januar», 810.",
  Rødt="«Prisjustering av barnetrygden», 743. «Barnetrygd for enslige forsørgere», 747.",
  Sp_ingen="Bare kap. 845 post 70 «Ikke utbetale barnetrygd utenfor EØS-området», −39."),
"Engangsstønad ved fødsel": dict(avtale="F: BFD 2350 70 «Engangsstønad», 106.",
  reg="SV: «Beholde engangsstønaden på dagens nivå». Rødt: «regjeringens usosiale kutt i engangsstønaden».",
  Sp="Kap. 2530 post 70 «Øke engangsstøtten ved fødsel og adopsjon til kr 95 149», 127.",
  SV="BFD 2530 70 «Beholde engangsstønaden på dagens nivå», 106.",
  Rødt="Satsingstabell «Reversere kutt i engangsstønaden», 106."),
"Minstepensjon, uføre og AAP": dict(avtale="Ingen linje om minstepensjon, uføretrygd eller AAP i F eller A.",
  reg="Ikke kontrollert mot statsbudsjettet. SV: unge under 25 skal «likebehandles».",
  SV="AID 2651 70 «Øke minstesatsen for AAP-mottakere med 10 000», 380. «Reversere kuttet til unge AAP-mottakere», 680.",
  Rødt="«Minstepensjon», 1 559. «Uføretrygd minstesats», 1 737. «Arbeidsavklaringspenger (AAP) minstesats», 611. Sum 3 907. Kap. 2651 post 70 «Reversere kuttet for unge mottakere av arbeidsavklaringspenger (AAP) med tre årskull fra 1. mai», 487.",
  Sp_ingen="Sp har bare innsparinger på AAP (kap. 2651 post 70, −1 000)."),
"Studiestøtte": dict(avtale="Ingen linje om studiestøtte i F. A punkt 52 gjelder bare sletting av studiegjeld på Svalbard.",
  reg="Ikke kontrollert mot statsbudsjettet.",
  SV="KD 2410 90 «Studiestøtten økes med 10 %», 1 120 (lån). Tekst: «Økt studiestøtte på 10% fra 1 august».",
  Rødt="Kap. 2410 post 50 «Øke studielån og stipend med 15 000 kroner i året fra studiestart høsten 2027», 451. Post 90 «Øke studielån med 15 000 kr/året fra studieåret 2027/2028», 1 588.",
  Sp_ingen="Bare nedskriving av studielån i distriktene."),
"Bostøtte": dict(avtale="Ingen linje om bostøtte i F eller A.", reg="Ikke kontrollert mot statsbudsjettet.",
  SV="KDD 581 70 «Øke bostøtten med 5%», 193.",
  Rødt="Kap. 581 post 70 «Heve inntektsgrensen slik at alle mottakere av minsteytelser har rett på bostøtte», 500.",
  Sp_ingen="Søkt etter bostøtte."),
"Sykepenger for uføre i jobb": dict(avtale="Ingen linje i F som reverserer kuttet. Ordene sykepenger og uføre finnes ikke i A. Tallet 34 mill. er Gautes (stemmer med Rødts 38 minus 4 til VTA).",
  reg="Beskrivelsen er Gautes. Regjeringens pressemelding: «uføre som er i arbeid får begrenset rett til sykepenger».",
  SV="AID 2650 70 «Stanse kutt i rettigheter til sykepenger for uføre», 19.",
  Rødt="Kap. 2650 post 70 «Reversere regjeringens forslag om kutt i sykepenger og foreldrepenger for uføre», 38.",
  Sp_ingen="Sp har bare linja om VTA."),
"Sykepenger for ansatte i VTA": dict(avtale="F: AID 2650 70 «Fulle sjukepengerettigheter for personer med VTA», 3,8, og post 75, 0,2.",
  reg="Regjeringens pressemelding fra november: «Regjeringen vil samtidig gi unntak til VTA-deltakere».",
  Sp="Kap. 2650 post 70 «Framleis fulle sjukepengerettar for personar med VTA», 3,8, og post 75, 0,2.",
  Rødt="Kap. 2650 post 70 «Gi personer ansatt i VTA-bedrifter rett på sykepenger», 5,0.",
  SV_ingen="Søkt etter VTA og varig tilrettelagt."),
"Egenandeler på helse": dict(avtale="F: HOD 2752 72 «Innføre egenandelsfritak for uføre (i blåresept-ordningen)», 233. «Fryse egenandeler for helsetjenester og medisiner», 190.",
  reg="Ikke kontrollert mot statsbudsjettet.",
  Rødt="Kap. 2752 post 72 «Innføre egenandelsfritak for uføre», 233. Satsingstabell «Redusere frikortgrensen til 2 500 kroner og redusere andre egenandeler», 1 857.",
  Sp_ingen="Søkt etter egenandel, frikort.", SV_ingen="Søkt etter egenandel, frikort. Bare blå resept for kvinner i overgangsalder."),
"Rettshjelp og rettferdsvederlag": dict(avtale="F: JD 470 72 «Spesielle rettshjelpstiltak», 40. JD 471 73 «Stortingets rettferdsvederlagsordning», 20. A punkt 23.",
  reg="SV: «Ikke avvikle rettferdsvederlagsordningen». Rødt: «Reversere kutt».",
  Sp="Kap. 470 post 72 «Rettshjelp – øke støtten til særskilte rettshjelptiltak sammenlignet med regjeringens forslag», 20.",
  SV="JD 471 73 «Ikke avvikle rettferdsvederlagsordningen», 20. JD 470 72 «Øke tilskuddet til spesielle rettshjelpstiltak …», 40, pluss 7 til utlendingsfeltet. JD 470 1 «Oppjustere inntektsgrensen for fri rettshjelp», 100.",
  Rødt="Kap. 470 post 72 «Reversere kutt og øke tilskudd til spesielle rettshjelpstiltak», 40. Kap. 471 post 73 «Reversere kutt i Stortingets rettferdsvederlagsordning», 19."),
"Erstatning til oljepionerene og Kielland-ofrene": dict(avtale="F: ED 1800 73 «Tilskudd til Kielland-nettverket», 2,0. Ingen linje om erstatning.",
  reg="Rødt: «Stortingsflertallet har opprettet en erstatningsordning for oljepionerene på 8 G».",
  Rødt="Kap. 647 post 70 «Øke erstatningen til oljepionerene til 65 G», 908. «Gi 65 G i erstatning til Kielland-ofrene», 1 882.",
  Sp_ingen="Sp omtaler saken i tekst («finne ei betre løysing for oljepionerane»), men har ingen budsjettlinje.",
  SV_ingen="Søkt etter oljepioner, Kielland."),
"Bistand": dict(avtale="F oppsummering: «Nysaldering Bistand», 250. Ingen linje om bistand i 2027-tabellen. Ordet bistand finnes ikke i A.",
  reg="0,93 prosent er fra en tidligere gjennomgang, ikke kontrollert på nytt.",
  SV="Tekst: «SV bruker selvfølgelig 1 prosent av BNI til bistand». Rammeområde 4: sum 4 521.",
  Rødt="Satsingstabell «Reversere bistandskutt og økt støtte til nødhjelp og humanitær bistand», 3 938.",
  Sp_ingen="Sp omfordeler innen utenriksbudsjettet (netto −4 982, blant annet kutt i EØS-midler og regionbevilgninger, mer til Verdens matvareprogram og Norfund). Ikke et krav om høyere bistand."),
"Folkehøgskole": dict(avtale="F: KD 2410 50 «Folkehøgskoler: 40 % omgjøring for folkehøgskoleelever», 98,1. A punkt 65.",
  reg="SV: «ikke det foreslåtte nivået på 15%».",
  Sp="Kap. 2410 post 70 «Beholde 40% omgjøring for folkehøgskoleelever», 98,1.",
  SV="«Reversere kutt i stipendandel for folkehøgskoleelever, slik at stipendet beholdes på 40%», 98.",
  Rødt="Kap. 2410 post 50 «Øke stipendandelen for elever på folkehøgskoler til 40 prosent», 98."),
"Leksehjelp": dict(avtale="Ingen linje om leksehjelp i F eller A.", reg="SV: «Reversere kuttet til leksehjelp».",
  SV="KDD 571 60 «Reversere kuttet til leksehjelp», 654.",
  Sp_ingen="Søkt etter leksehjelp.", Rødt_ingen="Søkt etter leksehjelp."),
"Skogvern og natur": dict(avtale="F oppsummering: «Nysaldering Frivillig skogvern», 300. F: KLD 1420 31 «Naturrestaurering: Tiltak for naturrestaurering i statlig regi», 80. KLD 1420 80 «Naturrestaurering: Tilskudd til naturrestaurering», 70, og «Tilskudd til naturrestaurering i private initiativer», 50. KLD 1420 30 og 80 «Oslofjorden», 50 + 50.",
  reg="Ikke kontrollert mot statsbudsjettet. Rødt skriver «Reversere regjeringens kutt» om naturrestaurering.",
  Sp="Kap. 1420 post 32 «Kutt i midler til frivillig skogvern», −231,6.",
  SV="KLD 1420 32 «Skogvern», 900. «Naturrestaurering og tiltak for Oslofjorden (100 av disse skal gå til oppkjøp av friluftsområder …)», 300.",
  Rødt="Kap. 1420 post 32 «Styrking av frivillig skogvern», 350. Post 31 «Reversere regjeringens kutt og øke støtten til naturrestaurering», 150."),
"Enova": dict(avtale="F oppsummering: «Nysaldering Enova - blandede og biogene utslipp», 1 100. «Nysaldering Enova - tungtransport», 750. Uttrykket blandede og biogene utslipp brukes i Enovas styringsavtale om utslipp fra industri og avfallsforbrenning (CO2-fangst).",
  reg="Ikke kontrollert mot statsbudsjettet.",
  Sp="Kap. 1428 post 50 «Kutt i overføringer til Klima- og energifondet», −3 002. Kap. 1825 post 50 «Kutt i overføringene til Klima- og energifondet», −1 100. Kap. 1428 post 50 «Støtteordning for kjøp av elektriske og gassdrevne lastebiler», 300.",
  SV="KLD 1428 50 «ENOVA: Industri - kutte store klimagassutslipp i industrien og avfallsforbrenningsanlegg», 2 000. «ENOVA: Elektriske lastebiler», 1 000. Også havvind 1 500 og «Omdisponering av midler Enova», −2 500.",
  Rødt="Kap. 1428 post 50: lavinntektshusholdninger 1 000, kraftforedlende industri 200, utslippsfrie laste- og varebiler 200, byggeplasser 200, og «Omdisponering av uforpliktede midler og havvind-støtte i Klima- og energifondet», −1 600. Netto 0."),
"Investeringer i landbruket": dict(avtale="F oppsummering: «Nysaldering Investeringsmidler landbruket», 100.",
  reg="Ikke kontrollert mot statsbudsjettet.",
  Sp="Ny post «IBU utenfor jordbruksoppgjøret, til investeringer i fjøs», 200.",
  SV_ingen="Ingen linje om investeringsmidler.", Rødt_ingen="Rødt har 100 til drenering og istandsetting av jord (kap. 1150 post 50), ikke investeringer i fjøs."),
"Skolemat": dict(avtale="Ingen linje om skolemat i F eller A.", reg="Ikke kontrollert mot statsbudsjettet.",
  SV="Satsingstabell «Innføre gratis skolemåltid for alle elever på ungdomstrinnet fra skoleåret 2026/2027», 415.",
  Rødt="Satsingstabell «Innfase gratis skolemat i grunnskolen», 460.",
  Sp_ingen="Søkt etter skolemat, skolemåltid."),
"Kvoteflyktninger": dict(avtale="Ingen linje om kvoteflyktninger i F eller A.", reg="Ikke kontrollert mot statsbudsjettet.",
  SV="Satsingstabell «Ta imot 5000 kvoteflyktninger», 965.",
  Rødt="«5 000 kvoteflyktninger, herunder medisinsk evakuering fra Gaza», 1 156.",
  Sp_ingen="Søkt etter kvoteflyktning."),
}

# «Regjeringen foreslo»: tekst på sida, type grunnlag og grunnlaget.
# Typer: R = regjeringen.no (utdrag hentet via nettsøk 28.11.2026, ikke ordrett kontrollert lokalt),
#        D = avtaleteksten eller partienes budsjetter, F = følger av forlikstabellen (tillegget er regnet
#        mot regjeringens forslag), U = ikke kontrollert.
STD = "Følger av forlikstabellen: beløpet er et tillegg til regjeringens forslag."
REG = {
"Strøm": ("Norgespris opp fra 40 til 45 øre.", "R", "Gul bok kap. 1: «Norgespris fastsettes til 45 øre per kWh ekskl. avgifter i 2027». 40 øre: Rødts budsjett."),
"Tannlege": ("Rabatten for de over 75 år var ikke med.", "F", STD),
"Månedskort": ("Rabatten fra 2026 løper ut i 2027.", "D", "A punkt 27: prisreduksjonen «vil vare noe tid ut i 2027», og pengene kommer «når gjeldende rabatter utløper»."),
"Barnehagepris": ("1 200 kroner i måneden, som i 2026.", "R", "regjeringen.no, Statsbudsjettet 2027 A til Å: «videreføre maksimalprisen i barnehage nominelt på 1 200 kroner per måned i 2027»."),
"Ansatte i barnehagene": ("Økningen var ikke med.", "F", STD),
"SFO": ("Gratis halvdagsplass bare for 1.–3. klasse.", "F", "Følger av forlikstabellen, der 4. trinn er nytt. Ordningen for 1.–3. trinn er ikke kontrollert mot Prop. 1 S."),
"Kommunene": ("3,2 mrd. kroner i vekst i frie inntekter: 2,6 mrd. til kommunene og 0,6 mrd. til fylkene.", "R", "Kommunal- og distriktsdepartementet 7.10.2026: «realvekst i kommunesektoren sin frie inntekter på 3,2 milliardar kroner». Fordelingen 2,6 og 0,6 er fra statsforvalternes omtale."),
"Sykehusene": ("3,1 mrd. kroner mer enn lønns- og prisvekst.", "R", "Helse- og omsorgsdepartementet 7.10.2026: «bevilgningsøkning på 3,1 milliarder utover det som følger av blant annet lønns- og prisvekst»."),
"Bolig": ("Uendret låneramme i Husbanken, og ikke tilskudd til kommunale utleieboliger.", "D", "A punkt 30: tilskuddsordningen ble avviklet i statsbudsjettet for 2024. Lånerammen: Teknisk Ukeblad («forblir lånerammen for Husbanken på stedet hvil»), ikke regjeringen.no."),
"Skatt på formue, utbytte og oppdrett": ("Ingen endring i skatten på formue og utbytte.", "R", "Prop. 1 LS kap. 1: «Innenfor kapitalbeskatningen ønsker regjeringen å avvente Stortingets behandling av den kommende meldingen om skattereform»."),
"Skatt på lønn": ("Trygdeavgiften ned fra 7,6 til 7,4 prosent, og personfradraget opp til 120 180 kroner.", "R", "Prop. 1 LS punkt 3.1.1: «personfradraget økes med 4,9 pst. til 120 180 kroner». Trygdeavgiften 7,6 til 7,4: EYs gjennomgang av budsjettet, og forlikstabellen («sammenliknet med regjeringens forslag»)."),
"Moms på mat": ("15 prosent, som i dag.", "U", "Ingen endring i forlikstabellen. Ikke kontrollert mot Prop. 1 LS."),
"Bensin og diesel": ("Lavere veibruksavgift og høyere CO2-avgift.", "R", "Prop. 1 LS kap. 1: «Det generelle nivået på klimaavgiftene foreslås økt til 1 900 kroner per tonn CO2 i 2027». Veibruksavgiften: SV skriver «Reversere kuttet i veibruksavgiften på diesel»."),
"CO2-avgift for fiskeflåten": ("Fortsatt CO2-avgift for fiskeflåten.", "F", "Følger av forlikstabellen («Midlertidig fjerning») og av Sps krav om å fjerne avgiften."),
"Toll på klær": ("Lavere toll på klær og tekstiler.", "D", "A punkt 37: «regjeringens forslag om å redusere tollen på tekstiler»."),
"Våpengebyr": ("Høyere våpengebyrer.", "D", "SV: «Redusert økning i våpengebyr». Sp: «Våpengebyr og passgebyr økes ikke»."),
"Posten og lørdagsavisen": ("Postombæring én dag i uka, og ingen penger til lørdagsavisen.", "D", "A punkt 28: «regjeringens forslag om å redusere postombæringen til 1 dag per uke». Lørdagsavisen: Rødt skriver at den «forsvinner for folk der det ikke finnes avisbud»."),
"Jernbane": ("Økningen var ikke med.", "F", STD + " Rødt skriver at regjeringen kutter i fornyingen. Ikke kontrollert."),
"Hurtigbåt": ("Tilskuddet var ikke med.", "F", STD),
"Bredbånd og nærbutikker": ("Kutt i Merkur-ordningen.", "D", "SV: «Reversere kutt i Merkur-programmet». Rødt: «Reversere kutt i Merkur-ordningen»."),
"Politi": ("Økningen var ikke med.", "F", STD),
"Barnetrygd": ("Barnetrygden prisjusteres ikke.", "D", "SV og Rødt har egne poster for å prisjustere barnetrygden. Ikke kontrollert mot Prop. 1 S."),
"Engangsstønad ved fødsel": ("Kutt i engangsstønaden.", "D", "SV: «Beholde engangsstønaden på dagens nivå». Rødt: «Reversere kutt i engangsstønaden»."),
"Minstepensjon, uføre og AAP": ("Ingen økning utover vanlig regulering.", "U", "Ikke kontrollert mot Prop. 1 S. SV skriver at unge under 25 på AAP skal «likebehandles»."),
"Studiestøtte": ("Økningen partiene krevde, var ikke med.", "F", "Kravene er regnet mot regjeringens forslag. Regjeringens egen regulering av studiestøtten er ikke kontrollert."),
"Bostøtte": ("Økningen partiene krevde, var ikke med.", "F", "Kravene er regnet mot regjeringens forslag. Ikke kontrollert mot Prop. 1 S."),
"Sykepenger for uføre i jobb": ("Uføre i jobb mister retten til sykepenger utover de 16 dagene arbeidsgiveren betaler, og til foreldrepenger og pleiepenger.", "U", "Beskrivelsen er Gautes. Regjeringens pressemelding fra november sier at «uføre som er i arbeid får begrenset rett til sykepenger»."),
"Sykepenger for ansatte i VTA": ("Kuttet i sykepenger gjaldt først også dem.", "R", "Regjeringens pressemelding fra november: «Regjeringen vil samtidig gi unntak til VTA-deltakere»."),
"Egenandeler på helse": ("Fritaket og frysen var ikke med.", "F", STD),
"Rettshjelp og rettferdsvederlag": ("Kutt i rettshjelptiltakene og avvikling av rettferdsvederlagsordningen.", "D", "SV: «Ikke avvikle rettferdsvederlagsordningen». Rødt: «Reversere kutt og øke tilskudd til spesielle rettshjelpstiltak»."),
"Erstatning til oljepionerene og Kielland-ofrene": ("Erstatningsordning på 8 G for oljepionerene.", "D", "Rødt: «Stortingsflertallet har opprettet en erstatningsordning for oljepionerene på 8 G»."),
"Bistand": ("57,6 mrd. kroner, om lag 1 mrd. mer enn i 2026.", "R", "regjeringen.no, Statsbudsjettet 2027 A til Å: «bistandsbudsjett på 57,6 milliarder kroner for 2027, en økning på cirka 1 milliard kroner». Andelen av BNI er ikke funnet. Rødt skriver at andelen går ned."),
"Folkehøgskole": ("Stipendandelen ned til 15 prosent.", "D", "SV: «ikke det foreslåtte nivået på 15%»."),
"Leksehjelp": ("Kutt i leksehjelpen.", "D", "SV: «Reversere kuttet til leksehjelp»."),
"Skogvern og natur": ("Økningen var ikke med.", "F", STD + " Rødt skriver «Reversere regjeringens kutt» om naturrestaurering."),
"Enova": ("Økningen var ikke med.", "F", STD),
"Investeringer i landbruket": ("Økningen var ikke med.", "F", STD),
"Skolemat": ("Gratis skolemat var ikke med.", "F", "Kravene er regnet mot regjeringens forslag."),
"Kvoteflyktninger": ("Kvoten er 100 plasser i 2026.", "R", "Justis- og beredskapsdepartementet 15.10.2025: «redusere kvoten fra 500 til 100 plasser i 2026». Forslaget for 2027 er ikke funnet."),
}

# Tall: Gul bok 2027 (regjeringens regneark) mot saldert budsjett 2026 (Blå bok, Stortinget).
REG.update({
"Månedskort": ("620 mill. kroner i tilskudd, som i saldert budsjett for 2026. Den ekstra rabatten fra revidert budsjett løper ut.", "T", "Saldert budsjett 2026 → Gul bok 2027, mill. kroner: kap. 1330 post 62 Tilskudd til kollektivtransport: 620,0 → 620,0. A punkt 27: RNB 2026 ga 495 mill. til 160 kroner lavere pris, og rabatten «vil vare noe tid ut i 2027»."),
"Ansatte i barnehagene": ("800 mill. kroner til toppet bemanning, som i 2026.", "T", "Saldert budsjett 2026 → Gul bok 2027, mill. kroner: kap. 231 post 60 Toppet bemanning i barnehagene: 800,0 → 800,0."),
"Posten og lørdagsavisen": ("Kjøpet av posttjenester kuttes med 491 mill. kroner, og postombæringen går ned til én dag i uka.", "T", "Saldert budsjett 2026 → Gul bok 2027, mill. kroner: kap. 1370 post 70 Kjøp av posttjenester: 2 012,0 → 1 520,7. A punkt 28: «regjeringens forslag om å redusere postombæringen til 1 dag per uke»."),
"Jernbane": ("Fornyingen kuttes fra 7,9 til 7,2 mrd. kroner.", "T", "Saldert budsjett 2026 → Gul bok 2027, mill. kroner: kap. 1352 post 72 Kjøp av infrastrukturtjenester - fornying og mindre investeringer: 7 853,6 → 7 249,3."),
"Våpengebyr": ("Våpengebyrer for 212 mill. kroner, opp fra 137 mill. kroner i 2026.", "T", "Saldert budsjett 2026 → Gul bok 2027, mill. kroner: kap. 3440 post 5 Gebyr - våpenforvaltningen: 136,7 → 211,6."),
"Bredbånd og nærbutikker": ("Merkur-ordningen kuttes fra 99 til 63 mill. kroner.", "T", "Saldert budsjett 2026 → Gul bok 2027, mill. kroner: kap. 554 post 73 Merkur: 98,6 → 62,9."),
"Engangsstønad ved fødsel": ("Engangsstønaden kuttes fra 730 til 612 mill. kroner.", "T", "Saldert budsjett 2026 → Gul bok 2027, mill. kroner: kap. 2530 post 71 Engangsstønad ved fødsel og adopsjon: 730,0 → 612,0. SV: «Beholde engangsstønaden på dagens nivå»."),
"Rettshjelp og rettferdsvederlag": ("Rettshjelptiltakene kuttes fra 96 til 65 mill. kroner, og rettferdsvederlaget fra 38 til 20 mill. kroner.", "T", "Saldert budsjett 2026 → Gul bok 2027, mill. kroner: kap. 470 post 72 Tilskudd til spesielle rettshjelptiltak: 96,0 → 64,5; kap. 471 post 73 Stortingets rettferdsvederlagsordning: 38,3 → 19,9. SV: «Ikke avvikle rettferdsvederlagsordningen»."),
"Skogvern og natur": ("Skogvernet kuttes fra 380 til 253 mill. kroner.", "T", "Saldert budsjett 2026 → Gul bok 2027, mill. kroner: kap. 1420 post 32 Statlige erverv, vern av naturområder: 380,2 → 253,1; kap. 1420 post 31 Tiltak i verneområder, tiltak for villrein og naturrestaurering: 273,6 → 195,0."),
"Enova": ("Overføringen til Enova går ned fra 6,6 til 3,0 mrd. kroner.", "T", "Saldert budsjett 2026 → Gul bok 2027, mill. kroner: kap. 1428 post 50 Overføring til Klima- og energifondet: 6 604,8 → 3 001,9; kap. 1825 post 50 Klima- og energifondet: 1 300,0 → 1 100,0."),
"Bostøtte": ("4,2 mrd. kroner til bostøtte, om lag som i 2026.", "T", "Saldert budsjett 2026 → Gul bok 2027, mill. kroner: kap. 581 post 70 Bostøtte: 4 280,0 → 4 210,0."),
"Politi": ("26,1 mrd. kroner til politiet, opp fra 25,5 mrd. kroner.", "T", "Saldert budsjett 2026 → Gul bok 2027, mill. kroner: kap. 440 post 1 Driftsutgifter: 25 481,8 → 26 122,2."),
"Bensin og diesel": ("Lavere veibruksavgift og høyere CO2-avgift.", "T", "Saldert budsjett 2026 → Gul bok 2027, mill. kroner: kap. 5538 post 70 Veibruksavgift på bensin: 2 770,0 → 2 470,0; kap. 5538 post 71 Veibruksavgift på autodiesel: 5 220,0 → 3 800,0; kap. 5543 post 70 CO2-avgift: 19 532,0 → 21 126,0. Tallene er inntekter."),
"CO2-avgift for fiskeflåten": ("Fortsatt CO2-avgift for fiskeflåten, og mindre i kompensasjon.", "T", "Saldert budsjett 2026 → Gul bok 2027, mill. kroner: kap. 919 post 73 Tilskudd til kompensasjon for CO2-avgift: 640,4 → 475,0."),
"Barnetrygd": ("Barnetrygden prisjusteres ikke.", "T", "Saldert budsjett 2026 → Gul bok 2027, mill. kroner: kap. 845 post 70 Tilskudd: 30 309,0 → 30 060,0. SV og Rødt har egne poster for å prisjustere."),
"Erstatning til oljepionerene og Kielland-ofrene": ("Erstatningsordning på 8 G for oljepionerene.", "T", "Saldert budsjett 2026 → Gul bok 2027, mill. kroner: kap. 647 post 70 Kompensasjonsutbetalinger til oljepionerene: 434,0 → 52,9. Rødt: «Stortingsflertallet har opprettet en erstatningsordning for oljepionerene på 8 G»."),
})
REG_TYPE = {"T": "Gul bok 2027 mot saldert budsjett 2026", "R": "regjeringen.no", "D": "avtaleteksten eller partienes budsjetter", "F": "følger av forlikstabellen", "U": "ikke kontrollert"}
for _t, (_tekst, _typ, _g) in REG.items():
    K[_t]["reg"] = f"[{REG_TYPE[_typ]}] {_g}"

# ---- Rettelser etter uavhengig kontroll 28.11.2026 ----
K["Egenandeler på helse"]["Rødt"] = "Kap. 2752 post 72 «Innføre egenandelsfritak for uføre», 233. «Kutte prisen på medisiner og helsetjenester ved å redusere frikortgrensa til 2 500 kroner», 1 500. Satsingstabellens 1 857 er summen av disse og to andre poster."
K["Kommunene"]["Rødt"] = "«Øke kommunenes frie inntekter», 4 096. Kap. 572 post 60 «Øke fylkeskommunenes frie inntekter», 1 000. «Videreføre ekstraordinært tilskudd til vedlikehold av fylkesveier», 1 000. Kap. 575 post 60 «Reversere regjeringens kutt til ressurskrevende tjenester i kommunene», 153. Kap. 760 post 62 «Reversere kutt i vertskommunetilskudd (HVPU-reformen)», 219."
K["Bensin og diesel"]["Sp"] = "Kap. 5538 post 70 «Fjerne veibruksavgift på bensin frem til 1. juli 2027», −1 235. Post 71 «Fjerne veibruksavgift på autodiesel frem til 1. juli 2027», −1 900. Kap. 5543 post 70 «Ikke trappe opp CO2-avgiften», −2 460, og «Midlertidig reduskjon i CO2-avgiften frem til 1. juli 2027», −2 600."
K["Jernbane"]["SV"] = "SD 1352 72 «Vedlikehold av jernbane (Røros- og Solørbanen, Sørlandsbanen, Gjøvikbanen, Tinnosbanen mfl)», 800. SD 1352 73 «Ofotbanen, Søsterbekk kryssningspor», 160. «Hamar Stasjon», 250."
K["Hurtigbåt"]["avtale"] = "F: SD 572 60 «Tilskudd for å redusere billettprisen på Hurtigbåt fra 1. juli», 125. A punkt 49: «med mål om en halvering av prisene», prisreduksjon «i andre halvår i 2027». Sp hadde 250 i sitt budsjett, så avtalen gir halvparten."
K["Tannlege"]["SV"] = "KDD 572 60 «Gjøre nødvendig tannregulering gratis for alle barn», 500. «Gi 75 % rabatt på tannhelse for 29 og 30-åringer fra 1. juli», 152. «Styrke den offentlige tannhelsetjenesten og sørge for at de med store tannhelsebehov skal kunne få gratis tannhelse fra 1. juli», 500. Sum 1 152."
K["Strøm"]["SV"] = "ED 1820 77 «Reversere økningen utover prisjustering i Norgespris samt senke taket til 4500 kWh», 600. «Fjerne norgespris for hytter», −660."
K["Skatt på formue, utbytte og oppdrett"]["avtale"] = "Ingen linje i F om formuesskatt, utbytteskatt eller grunnrente. A punkt 34: «sende høringsnotat om inntektsfastsettelsen i grunnrenteskatten på havbruk på høring»."
K["SFO"]["avtale"] = "F: KD 571 60 «SFO: 12 timers gratis SFO 4-trinn i sentralitetsone 4, 5 og 6 fra 1. august», 328,3. Sentralitet har seks soner, der 6 er minst sentral. Ingen linje om bemanning i SFO."
K["Erstatning til oljepionerene og Kielland-ofrene"]["Rødt"] = "Kap. 647 post 70 «Øke erstatningen til oljepionerene til 65 G», 908. «Gi 65 G i erstatning til Kielland-ofrene», 1 882. Kap. 646 post 72 «Gi driftsstøtte til Kielland-nettverket», 2,0."
K["Erstatning til oljepionerene og Kielland-ofrene"].pop("Sp_ingen", None)
K["Erstatning til oljepionerene og Kielland-ofrene"]["Sp"] = "Tekst, ingen budsjettlinje: «Senterpartiet meiner desse to sakene må løysast og få si finansiering gjennom budsjettforhandlingane hausten 2026»."
K["Bistand"].pop("Sp_ingen", None)
K["Bistand"]["Sp"] = "Rammeområde 4: «Netto endring -4981,9». Blant annet «Redusere regionbevilgning til Midtøsten og Nord-Afrika», −350, og «Kutt i EØS-finansieringsordningen 2021-2028», −980 (ikke bistand). Økninger: «Verdens matvareprogram», 250, og Norfund."
K["Politi"].pop("SV_ingen", None)
K["Politi"]["SV"] = "JD 440 1 «Omprioritere fra grunnfinansiering til spisse satsinger», −115. «Omprioritering til kriminalomsorg og domstol for å se hele straffesakskjeden i sammenheng», −120."
K["Toll på klær"]["Sp"] = "Kap. 5511 post 70 «Ikke redusere tollavgifter på klær og tekstiller», 675. «Innføre småpakketoll på varer som importeres direkte fra utenlandsk nettbutikk», 400."
K["Sykepenger for ansatte i VTA"]["Sp"] = "Kap. 2650 post 70 «Framleis fulle sjukepengerettar for personar med VTA», 3,8, og post 75, 0,2. Sps tekst sier 20 mill. kroner, tabellen sier 4."
K["Minstepensjon, uføre og AAP"]["Sp_ingen"] = "Sp har ikke krav om høyere satser. Kap. 2651 post 70 har en innsparing på 1 000 fra tettere oppfølging av AAP-mottakere."
K["Politi"]["Rødt_ingen"] = "Ingen linje om grunnbemanning. Rødt flytter 300 fra Politiets utlendingsenhet til politiets drift (netto 0), og har små poster til etterforskning og Økokrim."
K["Elavgift for datasentre"] = dict(
  avtale="Ingen linje i F. A punkt 32: «utrede en høyere el-avgiftssats for datasentre», vurdering «senest innen statsbudsjettet for 2028».",
  Sp="Kap. 5541 post 70 «Økt elavgift datasenter til 34 øre/kWh (svensk nivå)», 1 227.",
  SV="«Innføre høy elavgift på datasentre på 29 øre/kWh», 1 010.",
  Rødt="Kap. 5541 post 70 «Øke elavgift på datasentre til svensk nivå på 34 øre/kWh», 838.")
REG["Elavgift for datasentre"] = ("Høyere elavgift for datasentre var ikke med.", "D", "A punkt 32 ber om en utredning. Alle tre partiene har avgiften som ny inntekt i sine budsjetter.")
REG["Enova"] = ("Overføringene til Enova går ned fra 7,9 til 4,1 mrd. kroner.", "T", "Saldert budsjett 2026 → Gul bok 2027, mill. kroner: kap. 1428 post 50 Overføring til Klima- og energifondet: 6 604,8 → 3 001,9; kap. 1825 post 50 Klima- og energifondet: 1 300,0 → 1 100,0. Sum 7 904,8 → 4 101,9.")
REG["Minstepensjon, uføre og AAP"] = ("Ingen økning utover vanlig regulering. Kuttet for unge på AAP står.", "D", "SV: «Reversere kuttet til unge AAP-mottakere». Rødt: «Reversere kuttet for unge mottakere av arbeidsavklaringspenger (AAP)». Satsene er ikke kontrollert mot Prop. 1 S.")
for _t, (_tekst, _typ, _g) in REG.items():
    K[_t]["reg"] = f"[{REG_TYPE[_typ]}] {_g}"

# ---- Andel av kravet som ligger i avtalen (29.11.2026) ----
# (tema, parti): (fått, krevd, regnestykke). Beløp i mill. kroner. lag.py regner ut prosenten og kontrollerer
# at utfallet følger regelen: 75 prosent eller mer = fikk det, over 25 = fikk noe, over 5 = fikk lite, ellers fikk ikke.
# (None, None, begrunnelse) = kravet kan ikke måles i penger, og utfallet er en vurdering.
ANDEL = {
("Tannlege", "Rødt"): (1925, 3400, "1 925 til rabatt for dem over 75 år, mot 3 000 til egenandelstak og 400 til tannregulering. Samme formål, annen innretning."),
("Tannlege", "SV"): (None, None, "Avtalens penger går til en annen gruppe (over 75 år) enn SV foreslo (barn, 29- og 30-åringer og dem med store behov). Ingen av SVs tre poster er med, men regjeringen skal foreslå gratis tannregulering fra 2028."),
("Barnehagepris", "SV"): (200, 600, "200 av 600 kroner i måneden. Regnet i penger: 242 av 1 078, som er 22 prosent."),
("Ansatte i barnehagene", "SV"): (500, 1500, "500 av 1 500."),
("Ansatte i barnehagene", "Rødt"): (500, 800, "500 av 800."),
("SFO", "SV"): (328.3, 1572, "328,3 til gratis halvdagsplass, mot 1 072 til gratis plass og 500 til bemanning."),
("Kommunene", "Sp"): (2262.1, 4374.7, "1 700 + 300 + 152,7 + 109,4 = 2 262,1. Krevd: 3 003,5 i nye frie midler (3 793,5 minus 790 som flyttes) + 1 000 + 152,7 + 218,5."),
("Kommunene", "SV"): (2152.7, 4652.7, "1 700 + 300 + 152,7, mot 4 000 + 500 + 152,7."),
("Kommunene", "Rødt"): (2262.1, 6468, "1 700 + 300 + 152,7 + 109,4, mot 4 096 + 1 000 + 1 000 + 153 + 219."),
("Sykehusene", "Sp"): (1000, 2140, "1 000 av 2 140."),
("Sykehusene", "SV"): (1000, 1500, "1 000 av 1 500."),
("Bolig", "Sp"): (5, 10, "5 av 10 mrd. kroner i høyere låneramme."),
("Bolig", "SV"): (451, 1205, "Virkning på budsjettet: 251 (låneramme) + 200 (utleieboliger), mot 1 005 + 200. Avtaleteksten sa 100 til utleieboliger, men finansinnstillingen (Innst. 2 S (2026–2027)) sier 200 i både tabell og merknad."),
("Bolig", "Rødt"): (343, 594, "251 (låneramme) + 92 (utleieboliger, ikke mer enn Rødt krevde), mot 502 + 92."),
("Skatt på lønn", "Sp"): (None, None, "Trygdeavgiften: avtalen gir 2 470, Sp foreslo 1 232,5. Personfradraget: 975 av 4 900 kroner. Skatt på høye inntekter: 300 av 4 652."),
("Skatt på lønn", "SV"): (None, None, "SV foreslo å fjerne trinn 1, flytte trinn 2 og øke trinn 4 og 5. Avtalen øker trinn 4 og 5 med 0,1 prosentenhet (300). Resten av SVs opplegg er ikke med, og SV hadde ingen linje om trygdeavgift eller personfradrag."),
("Skatt på lønn", "Rødt"): (None, None, "Personfradraget: 975 av 3 000 kroner. Trinn 4 og 5 øker med 0,1 prosentenhet (300), mot 8 618 i Rødts trinnskatt. Trinn 1 fjernes ikke."),
("Bensin og diesel", "Sp"): (1850, 8195, "1 850 i lavere dieselavgift, mot 1 235 + 1 900 i veibruksavgift og 2 460 + 2 600 i CO2-avgift. Av veibruksavgiften alene: 59 prosent. Gaute har bestemt at dette er én sak."),
("Bensin og diesel", "Rødt"): (1850, 4760, "1 850, mot 1 300 + 3 460."),
("Toll på klær", "Sp"): (675, 1075, "675 av 675 + 400."),
("Toll på klær", "SV"): (675, 1175, "675 av 1 175."),
("Posten og lørdagsavisen", "Rødt"): (275, 566, "200 + 75, mot 491 + 75."),
("Jernbane", "Sp"): (52, 302, "52 til kryssingsspor (hele det kravet), ingenting til Hamar stasjon (250). Fornying var ikke Sps krav."),
("Jernbane", "SV"): (452, 1210, "400 + 52, mot 800 + 160 + 250."),
("Jernbane", "Rødt"): (452, 720, "400 + 52, mot 600 + 120."),
("Hurtigbåt", "Sp"): (125, 250, "125 av 250."),
("Bredbånd og nærbutikker", "Sp"): (100, 260, "50 + 50, mot 200 + 60."),
("Politi", "Sp"): (50, 200, "50 av 200."),
("Egenandeler på helse", "Rødt"): (423, 1733, "233 (uføre) + 190 (frys av egenandeler), mot 233 + 1 500. Uten frysen: 13 prosent."),
("Rettshjelp og rettferdsvederlag", "SV"): (60, 167, "20 + 40, mot 20 + 47 + 100."),
("Bistand", "SV"): (250, 4521, "250 i nysalderingen for 2026, mot 4 521 i SVs ramme for 2027."),
("Bistand", "Rødt"): (250, 3938, "250 i nysalderingen for 2026, mot 3 938."),
("Skogvern og natur", "SV"): (600, 1200, "300 + 200 + 100, mot 900 + 300."),
("Enova", "SV"): (1850, 3000, "1 100 + 750, mot 2 000 + 1 000."),
("Enova", "Rødt"): (400, 1600, "Industri og lastebiler: 200 + 200 av det Rødt krevde er dekket. Strømsparing (1 000) og byggeplasser (200) er ikke med."),
("Investeringer i landbruket", "Sp"): (100, 200, "100 av 200."),
("Erstatning til oljepionerene og Kielland-ofrene", "Rødt"): (2, 2792, "2 til Kielland-nettverket, mot 908 + 1 882 + 2. Ingenting til erstatning."),
}

# ---- «Kort forklart» på sida: regnestykket bak (29.11.2026) ----
# tema: grunnlaget for forklaringen. lag.py gir feil hvis en sak har «Kort forklart» på sida uten grunnlag her.
FORKLARING = {
"Skatt på lønn": "Regnet mot regjeringens forslag. Trygdeavgiften blir 0,1 prosentenhet høyere: 0,001 × lønna. Personfradraget øker med 975 kroner, og skatten på alminnelig inntekt er 22 prosent: 975 × 0,22 = 214,50 kroner lavere skatt for alle. Netto: 0,001 × lønna − 214,50. Ved 600 000 kroner: 600 − 214,50 = 385,50 kroner mer i skatt. Null ved 214 500 kroner i lønn. Trinn 4 og 5 kommer i tillegg for de høyeste lønningene. Samlet: 2 470 + 300 − 841 = 1 929 mill. kroner. Regjeringens kutt i trygdeavgiften (7,6 til 7,4 prosent) er 0,2 prosent av lønna og gir derfor mest i kroner til dem med høyest lønn. Regjeringens forslag hadde også 4,9 prosent høyere personfradrag. Det er ikke med i regnestykket, fordi avtalen ikke endrer det.",
}


# ---- 7. desember 2026: MDG i avtalen, nye saker og endrede tall ----
# MDGs kildelinjer hentes fra kilder_mdg.py (samme linjer som på MDG-sida), slik at sidene ikke sier ulikt.
import kilder_mdg as _m
_M = _m.K
_MA = _m.ANDEL
MDG_KOBLING = {
    "Strøm": "Strøm", "Månedskort": "Månedskort", "Skatt på lønn": "Skatt på lønn", "Bensin og diesel": "Bensin og diesel",
    "CO2-avgift for fiskeflåten": "CO2-avgift for fiskeflåten", "Toll på klær": "Toll på klær",
    "Elavgift for datasentre": "Elavgift for datasentre", "Jernbane": "Jernbane", "Hurtigbåt": "Hurtigbåt", "Kommunene": "Kommunene",
    "Barnetrygd": "Barnetrygd", "Engangsstønad ved fødsel": "Engangsstønad ved fødsel", "Studiestøtte": "Studiestøtte",
    "Sykepenger for ansatte i VTA": "Sykepenger for ansatte i VTA", "Rettshjelp og rettferdsvederlag": "Rettshjelp og rettferdsvederlag",
    "Erstatning til oljepionerene og Kielland-ofrene": "Erstatning til oljepionerene og Kielland-ofrene", "Bistand": "Bistand",
    "Folkehøgskole": "Folkehøgskole", "Skolemat": "Skolemat", "Kvoteflyktninger": "Kvoteflyktninger", "Bolig": "Bolig",
    "Posten og lørdagsavisen": "Posten på døra", "Moms på mat": "Moms på frukt, grønt og brukt",
}
for _t, _s in MDG_KOBLING.items():
    K[_t]["MDG"] = _M[_s]["mdg"]
    if _s in _MA:
        ANDEL[(_t, "MDG")] = _MA[_s]
K["Bostøtte"]["MDG"] = "Boligtabellen i MDGs budsjett: post 70 «Bostøtte 500 000»."
K["Skatt på formue, utbytte og oppdrett"]["MDG"] = _M["Skatt på formue og eiendom"]["mdg"] + " " + _M["Skatt på oppdrett"]["mdg"]
K["Skogvern og natur"]["MDG"] = _M["Skogvern"]["mdg"] + " " + _M["Naturrestaurering"]["mdg"]
ANDEL[("Skogvern og natur", "MDG")] = (501, 2070, "Skogvern: 300 av 1 500. Naturrestaurering: 201 av 570. Fjordene og Oslofjorden står ikke med her: MDGs krav der gjelder nitrogenrensing og er et annet tiltak.")
ANDEL[("Bolig", "MDG")] = (451, 2004, "251 (låneramme) + 200 (utleieboliger), mot 1 000 + 200 + 804. Bostøtten (500) står som egen sak. Avtaleteksten sa 100 til utleieboliger, men finansinnstillingen (Innst. 2 S (2026–2027)) sier 200 i både tabell og merknad.")
K["Enova"]["MDG"] = _M["Enova: industri og tungtransport"]["mdg"]
ANDEL[("Enova", "MDG")] = (1850, 2750, "Industri: 1 100 av 2 000. Tungtransport: 750, men avtalen gir 3 000 og det teller ikke mer enn MDG krevde. Før MDG ble med: 1 850, som også ga 67 prosent.")
for _t in ("Tannlege", "Barnehagepris", "Ansatte i barnehagene", "SFO", "Sykehusene", "Sykepenger for uføre i jobb", "Politi", "Leksehjelp",
           "Minstepensjon, uføre og AAP", "Egenandeler på helse", "Våpengebyr", "Bredbånd og nærbutikker"):
    K[_t]["MDG_ingen"] = "Søkt i MDGs alternative budsjett etter saken. Ingen linje funnet."
K["Ansatte i barnehagene"]["MDG_ingen"] = "MDG har 115 mill. kroner til pedagogtetthet og grunnbemanning i barnehager i levekårsutsatte områder, et annet tiltak enn tilskuddet til toppet bemanning. Ingen krav om selve tilskuddet."
K["SFO"]["MDG_ingen"] = "Søkt etter gratis SFO, foreldrebetaling. MDG har 50 mill. kroner til lesestoff, utstyr og leker på SFO, et annet tiltak."
del K["Sykehusene"]["MDG_ingen"]
K["Sykehusene"]["MDG"] = "Helse og omsorg: tekst «sykehus er ikke butikk». Post 732 70 «Polikliniske tjenester på lokalsykehus» 75 000. Samlet 500 000 til polikliniske tjenester, genterapi, bemanning på føde- og barselsinstitusjoner og døgnplasser i psykisk helsevern. Ingen krav om selve sykehusrammen."
ANDEL[("Sykehusene", "MDG")] = (500, 500, "Vurdering av formål: avtalen har 1 700 til sykehusene, mer enn MDGs 500, men pengene er ikke øremerket til MDGs formål.")
K["Sykepenger for uføre i jobb"]["MDG_ingen"] = "MDGs krav gjelder bare ansatte i varig tilrettelagt arbeid og står som egen sak («Sykepenger for ansatte i VTA»)."
K["Tannlege"]["MDG_ingen"] = "Søkt etter tannhelse, tannlege. Ingen treff."
K["Barnehagepris"]["MDG_ingen"] = "Søkt etter barnehagepris, makspris, foreldrebetaling. Ingen treff."

# Endrede tall etter avtalen 7. desember 2026 (avtale5.txt er OCR av bilde-PDF-en).
K["Enova"]["avtale"] = ("F oppsummering 25.11.2026: «Nysaldering Enova - blandede og biogene utslipp», 1 100. «Nysaldering Enova - tungtransport», 750. "
    "Avtalen 7.12.2026: «Nysaldering Enova - tungtransport», 3 000. Uttrykket blandede og biogene utslipp brukes i Enovas styringsavtale om utslipp fra industri og avfallsforbrenning (CO2-fangst).")
K["Bistand"]["avtale"] = ("F oppsummering 25.11.2026: «Nysaldering Bistand», 250. Avtalen 7.12.2026: «Nysaldering Bistand (obs fordeling under)», 600, og «2000 millioner» til Klimainvesteringsfondet omprioritert fra bistandsmidler. "
    "Ingen linje om bistand i 2027-tabellen. Ordet bistand finnes ikke i A.")
K["Investeringer i landbruket"]["avtale"] = "F oppsummering 25.11.2026: «Nysaldering Investeringsmidler landbruket», 100. Avtalen 7.12.2026: «Nysaldering Investeringsmidler landbruket», 300."
K["Sykehusene"]["avtale"] += " Avtalen 7.12.2026: «Sykehusramme», 700 (engangsbevilgning, ikke i 2027-tabellen)."
K["Kommunene"]["avtale"] += " Avtalen 7.12.2026 (bilde-PDF, ordlyden ikke maskinkontrollert): økte frie midler til fylkeskommunen, 300, og «Rassikring fylkeskommuner», 190."
ANDEL[("Kommunene", "Sp")] = (2562.1, 4374.7, "1 700 + 300 + 152,7 + 109,4 + 300 (7.12.) = 2 562,1. Krevd: 3 003,5 i nye frie midler (3 793,5 minus 790 som flyttes) + 1 000 + 152,7 + 218,5.")
ANDEL[("Kommunene", "SV")] = (2452.7, 4652.7, "1 700 + 300 + 152,7 + 300 (7.12.), mot 4 000 + 500 + 152,7.")
ANDEL[("Kommunene", "Rødt")] = (2562.1, 6468, "1 700 + 300 + 152,7 + 109,4 + 300 (7.12.), mot 4 096 + 1 000 + 1 000 + 153 + 219.")
ANDEL[("Sykehusene", "Sp")] = (1700, 2140, "1 000 + 700 (7.12.) av 2 140.")
ANDEL[("Sykehusene", "SV")] = (1500, 1500, "1 000 + 700 (7.12.), men ikke mer enn de 1 500 SV krevde.")
ANDEL[("Bistand", "SV")] = (600, 4521, "600 i nysalderingen for 2026 (250 før 7.12.), mot 4 521 i SVs ramme for 2027.")
ANDEL[("Bistand", "Rødt")] = (600, 3938, "600 i nysalderingen for 2026 (250 før 7.12.), mot 3 938.")
ANDEL[("Enova", "SV")] = (2100, 3000, "Industri: 1 100 av 2 000. Lastebiler: avtalen gir 3 000 til tungtransport og anleggsmaskiner, men det teller ikke mer enn de 1 000 SV krevde. Før 7.12.: 1 850, 62 prosent.")
ANDEL[("Enova", "Rødt")] = (600, 1600, "Industri 200, lastebiler 200 og byggeplasser (anleggsmaskiner) 200 av det Rødt krevde er dekket. Strømsparing (1 000) er ikke med. Før 7.12.: 400 av 1 600, 25 prosent.")
ANDEL[("Investeringer i landbruket", "Sp")] = (200, 200, "Avtalen har 300 (100 før 7.12.), men det teller ikke mer enn de 200 Sp krevde.")

# Nye saker 7. desember 2026
K["Iskanten"] = dict(avtale=_M["Iskanten"]["avtale"], reg="Dagens grense på 15 prosent er fra NRK 7.12.2026. Ikke kontrollert mot forvaltningsplanene.",
    SV="Alternativt budsjett, tekst: «SV sier nei til nye olje og gassprosjekter i Arktis». Ingen budsjettlinje.",
    MDG=_M["Iskanten"]["mdg"],
    Sp_ingen="Søkt etter Arktis, iskant, leting, utvinningstillatelse.", Rødt_ingen="Søkt etter Arktis, iskant, leting, utvinningstillatelse, konsesjonsrunde.")
K["CO2-pris på sokkelen"] = dict(avtale=_M["CO2-pris på sokkelen"]["avtale"], reg="Økningen på 124 kroner per tonn kom med avtalen 25. november, se forlikstabellen.",
    SV="Tabellen «Skatter og avgifter på sokkelen»: «Øke CO2 avgiften på sokkelen til 1900 kroner tonnet», påløpt 1 235, bokført 1 130.",
    Rødt="Kap. 5508 post 70 «Øke CO2-avgiften på sokkelen med 50 % fra 2026-nivå», 900. Pengene går til Oljefondet og påvirker ikke balansen i statsbudsjettet.",
    MDG=_M["CO2-pris på sokkelen"]["mdg"], Sp_ingen="Søkt etter CO2-avgift, sokkel. Ingen treff.")
K["Utslippene skal regnes på"] = dict(avtale=_M["Utslippene skal regnes på"]["avtale"], reg="Ikke kontrollert mot Prop. 1 S.",
    MDG=_M["Utslippene skal regnes på"]["mdg"],
    Sp_ingen="Søkt etter Grønn bok, beregningsutvalg, ekspertutvalg, utslippsregnskap.", SV_ingen="Søkt etter Grønn bok, beregningsutvalg, ekspertutvalg, utslippsregnskap. SVs «klimabudsjett» er en tiltaksliste.",
    Rødt_ingen="Søkt etter Grønn bok, beregningsutvalg, ekspertutvalg, utslippsregnskap.")
K["Klimainvesteringsfondet"] = dict(avtale=_M["Klimainvesteringsfondet"]["avtale"], reg="Ikke kontrollert mot statsbudsjettet.",
    Sp="Kap. 165 post 71 og 91, Klimainvesteringsfondet i Norfund, risikokapital 400 og kapitalpåfylling 1 200. Tekst: «øke bevilgning til Klimainvesteringsfondet med 1,6 mrd. kr. utover regjeringens forslag».",
    MDG=_M["Klimainvesteringsfondet"]["mdg"],
    SV_ingen="SV flytter 417 mill. kroner innen Norfund-posten (netto 0) og skriver at fondet «bør ut av bistandsbudsjettet». Ingen krav om mer penger.",
    Rødt_ingen="Rødt flytter 208 mill. kroner innen Norfund-posten (netto 0) og kritiserer kapitalinnsprøytninger til Norfund. Ingen krav om mer penger.")
REG["Iskanten"] = ("Ingen endring: iskantsonen går ved 15 prosent.", "U", K["Iskanten"]["reg"])
REG["CO2-pris på sokkelen"] = ("Økningen var ikke med.", "F", STD)
REG["Utslippene skal regnes på"] = ("Ikke med.", "U", K["Utslippene skal regnes på"]["reg"])
REG["Klimainvesteringsfondet"] = ("Ikke økt investering i fondet.", "U", K["Klimainvesteringsfondet"]["reg"])
ANDEL[("Iskanten", "SV")] = (None, None, "Kravet kan ikke måles i penger. Avtalen stanser bare utvidelse av TFO-området mot is og utlysing i nummerert runde i denne stortingsperioden. Tillatelser som allerede er gitt, og nye prosjekter i resten av Arktis, er ikke stoppet.")
ANDEL[("Iskanten", "MDG")] = _MA["Iskanten"]
ANDEL[("CO2-pris på sokkelen", "SV")] = (200, 1130, "200 mot 1 130 (bokført).")
ANDEL[("CO2-pris på sokkelen", "Rødt")] = (200, 900, "200 mot 900.")
ANDEL[("CO2-pris på sokkelen", "MDG")] = _MA["CO2-pris på sokkelen"]
ANDEL[("Klimainvesteringsfondet", "Sp")] = (1600, 1600, "Avtalen har 2 000 i økt investering, men det teller ikke mer enn de 1 600 Sp krevde. Av de 2 000 er 500 over budsjettet, resten er omprioritert bistand.")
ANDEL[("Klimainvesteringsfondet", "MDG")] = _MA["Klimainvesteringsfondet"]
