# Kildelinjer for MDG-siden (content/budsjettavtalen-mdg.yml). Beløp i MDGs budsjett står i tusen kroner,
# i forlikstabellen i mill. kroner. F = forlikstabellen, A = avtaleteksten (punkt). Alt i «…» kontrolleres
# ordrett mot dokumentene av lag_mdg.py.
K = {
"Bensin og diesel": dict(
  mdg="Avgiftstabellen: «Økt veibruksavgift på bensin med 2,50 per liter 1 590 000», «Økt veibruksavgift på diesel med 2,50 per liter 4 450 000», «Øker CO2-avgiften 3 200 000». Klimabelønningen står som egen sak.",
  avtale="F: FIN 5538 71 «Midlertidig redusere veibruksavgiften på mineralolje og biodiesel med 1 kroner per liter», −1 850. A punkt 5: «Anmodningsvedtak nr. 48 (2025-2026) ikke utkvitteres». Vedtaket fra 5. desember 2025: «sørge for at klimagassutslippene ikke skal øke som følge av endringene i veibruksavgiften»."),
"Klimabelønning": dict(
  mdg="Avgiftstabellen: «Klimabelønning - utbetaling av CO2-avgift til alle innbyggere», −15 326 000. «Vår modell gir progressivt mer til dem som bor mindre sentralt».",
  avtale="Finnes ikke i forlikstabellen eller avtaleteksten (søkt på ordet klimabelønning)."),
"CO2-avgift for fiskeflåten": dict(
  mdg="Kap. 919 post 73 «CO2-kompensasjonen for havfiskeflåten −164 000 Halvering av kompensasjonen». Kap. 1428 post 50 «nullutslipp for fiskefartøy 500 000 Ny tilskuddsordning».",
  avtale="F: FIN 5543 70 «Midlertidig fjerning av CO2-avgift fiskeflåten», −950. A punkt 42: «kartlegge og vurdere virkemidler», «foreta en ny vurdering av CO2-avgift for fiskeflåten senest i 2030»."),
"Oljeleting": dict(
  mdg="«Stanse oljeleting i Arktis, av hensyn til natur, klima og omstilling». Energidepartementet, verbal 4: «avstå fra å tildele nye utvinningstillatelser for petroleumsvirksomhet på norsk kontinentalsokkel i inneværende stortingsperiode». Verbal 3: «mål om utfasing av utvinning innen 2040». Kap. 2440 post 30 «Reduserte oljeinvesteringer fordi vi ikke godkjenner nye PUD», 2 000 000.",
  avtale="A punkt 36: «skal det ikke åpnes for petroleumsvirksomhet langs iskantsonen og i området rundt Bjørnøya», «med sikte på at ny marin verneplan er ferdig innen sommeren 2029». Ingen linje om leting, utvinningstillatelser eller utbygginger i F eller A. Avtalen 7.12.2026 har ny grense ved iskanten, se saken Iskanten."),
"Skatt og avgift på oljenæringen": dict(
  mdg="«Høyprisbidrag - skatt på oljeselskapenes superprofitt 170 000 000». «Innfører en produksjonsavgift på olje og gass 4 450 000». «Økt CO2-avgift på sokkelen 5 550 000». Om anslaget på 170 mrd.: «derfor er den heftet med stor usikkerhet».",
  avtale="F: FIN 5508 70 «Øke CO2-avgiften på sokkelen med 124 kroner i 2027 utover prisstigning til 1 251 kroner», *200 (beløpet står med stjerne i tabellen). Ingen linje om høyprisbidrag eller produksjonsavgift."),
"Iskanten": dict(
  mdg="«Stanse oljeleting i Arktis, av hensyn til natur, klima og omstilling». Kravet i forhandlingene er hentet fra E24 7.12.2026 (MDGs forslag): ingen nye oljelisenser i områder med minst 0,5 prosent isfrekvens i april, og all olje- og gassaktivitet forbudt i sonen. Står ikke i MDGs alternative budsjett.",
  avtale="Avtalen 7.12.2026, verbal 1: TFO-området skal ikke utvides til områder der det forekommer havis mer enn 0,5 prosent av dagene i april (isdata 1996-2025) i inneværende stortingsperiode, arealet skal ikke utlyses i en ordinær nummerert konsesjonsrunde i samme periode, og SVO Iskantsonen skal legges ved 0,5 prosent ved neste revisjon av forvaltningsplanene. Dagens grense på 15 prosent: NRK 7.12.2026. Dokumentet er en bilde-PDF, så ordlyden er ikke maskinkontrollert."),
"Klimainvesteringsfondet": dict(
  mdg="Kap. 165 post 71 «Klimainvesteringsfondet 2 000 000». «2 milliarder i risikokapital utløser ytterligere 18 milliarder».",
  avtale="Avtalen 7.12.2026, side 4, under Omprioritering av bistandsmidler i nysalderingsprop og forlik: 2000 millioner i økt investering Klimainvesteringsfondet, herunder 500 millioner over strek. Samme side: Nysaldering Klimainvesteringsfondet, 250."),
"Utslippene skal regnes på": dict(
  mdg="Fra forhandlingene, ikke fra MDGs alternative budsjett. Dagsavisen (rundt 29.11.2026): MDGs påstand er at budsjettavtalen vil føre til økte utslipp neste år. NRK (saken om at Ap mangler flertall, rundt 1.12.2026): MDG krever konkrete tiltak som sikrer utslippskutt i Norge i 2027.",
  avtale="Avtalen 7.12.2026, verbal 3 (teknisk beregningsutvalg for klimagassutslipp) og verbal 4 (hurtigarbeidende ekspertutvalg som skal vurdere utslippstallene som følger av statsbudsjettet for 2027, regjeringen tilbake senest i RNB 2027). Verbal 2: videreutvikle beregningsverktøyene i Grønn bok, herunder effekter av lavere kollektivpriser. Verbal 6: modell som beregner utslippskutt fra Bionova."),
"CO2-pris på sokkelen": dict(
  mdg="«Økt CO2-avgift på sokkelen 5 550 000».",
  avtale="Avtalen 7.12.2026, verbal 5: mål for opptrapping av CO2-pris på sokkelen frem til 2035 legges frem i RNB 2027. F: FIN 5508 70 «Øke CO2-avgiften på sokkelen med 124 kroner i 2027 utover prisstigning til 1 251 kroner», *200, uendret i avtalen 7.12."),
"Havvind": dict(
  mdg="«Avsetning til framtidige investeringer i havvind* 5 000 000». «*Tiltaket er foreslått finansiert med inntektene fra CO2-avgiften». Energidepartementet, verbal 11: «gir minst 6 TWh havvind i løpet av 2027».",
  avtale="Ordet havvind finnes ikke i F eller A."),
"CO2-kompensasjon til industrien": dict(
  mdg="«Avvikler CO2-kompensasjonsordningen −7 520 324». «Opprettholder delen av CO2-kompensasjonsordningen som målrettes mot klima- og energitiltak.* 3 400 000».",
  avtale="Ordet CO2-kompensasjon finnes ikke i F eller A."),
"Strøm": dict(
  mdg="Kap. 1820 post 75 «Norgespris: Kutte regjeringens ordning −3 500 000». Post 77 «Innføre flat strømbonus 3 140 000». «Innføre strømbonus på 7000 kr til alle i prissone NO1, NO2, NO5, og 3000 kr til alle i prissone NO3».",
  avtale="Ingen linje i F. Ordet Norgespris finnes ikke i A. Økningen til 45 øre ligger i regjeringens forslag, se kildetabellen for hovedsida."),
"Energisparing": dict(
  mdg="Kap. 1825 post 50 «Energieffektivisering i husholdningene 1 000 000». Post 60 «Energieffektivisering i kommunale bygg 400 000».",
  avtale="Ingen linje i F. A punkt 38: «utnytte handlingsrommet i styringsavtalen, slik at Enova i tilstrekkelig grad støtter moden teknologi som bidrar til mer effektiv energibruk». A punkt 4: «utrede krav som stimulerer til solceller eller annen lokalproduksjon av energi på nybygg»."),
"Enova: industri og tungtransport": dict(
  mdg="Kap. 1428 post 50 «Punktutslipp i industrien 2 000 000 Karbonfangst og lagring» og «Enova Landtransport - utslippsfri tungtransport 750 000».",
  avtale="Avtalen 7.12.2026, side 4: «Nysaldering Enova - blandede og biogene utslipp», 1 100. «Nysaldering Enova - tungtransport», 3 000 (750 i forlikstabellen 25.11). Verbal 7 og 8 samme sted: 3 mrd. kroner til tungtransport og anleggsmaskiner, anslått til 126 000 tonn CO2 i året, og tiltak som gir raske utslippskutt i 2027. Ordet karbonfangst står ikke i avtaledokumentene, se kildetabellen for hovedsida."),
"Avgifter på lastebiler og varebiler": dict(
  mdg="«Innføre engangsavgift for lastebil - CO2-komponent på 1 000 kr per g/km 565 000». «Øke den miljødifferensierte vektårsavgiften for lastebiler 1 625 000». «Øke CO2-komponenten i engangsavgiften for varebiler til samme nivå som for personbiler», −250 000 (MDG regner med færre solgte fossile varebiler).",
  avtale="F: FIN 5536 71 «Øke engangsavgiften for fossile varebiler med 30 000 kr», 105. FIN 5536 73 «100 % økning i den miljødifferensierte komponenten i vektårsavgiften for lastebil», 45. A punkt 70: «innføring av engangsavgift for fossile lastebiler, busser og andre tunge kjøretøy i statsbudsjettet for 2028»."),
"Elavgift for datasentre": dict(
  mdg="Kap. 5541 post 70 «Økt elavgift for datasentre 1 320 000».",
  avtale="Ingen linje i F. A punkt 32: «utrede en høyere el-avgiftssats for datasentre», vurdering «senest innen statsbudsjettet for 2028»."),
"Avgift på plast og klær": dict(
  mdg="«Innfører en avgift på plastemballasje på 15 kr per kg 2 900 000». «Innfører tekstilavgift med vektkomponent 50 kr per kg og stykk-komponent 30 kr per stk 10 200 000». «Økt tollavgift for tekstiler 675 000». «Innfører kontrollgebyr på småpakker 300 000».",
  avtale="F: FIN 5511 70 «Reversere reduksjonen i tollavgift på klær og tekstiler», 675. A punkt 13: «utrede og sende på høring en avgift på plastemballasje senest innen statsbudsjettet for 2029». A punkt 37: «vedtak 1141 om å utrede en tekstilavgift, samt vedtak 1140 om kontrollgebyr for lavverdivarer», «utredningen skal legges fram i forbindelse med revidert nasjonalbudsjett 2027»."),
"Flyavgifter": dict(
  mdg="«Innfører en flysetavgift, unntatt for kortbanenettet 10 625 000». «Avvikler dagens flypassasjeravgift −1 950 000». «Øke MVA på flyreiser til generell sats 1 550 000».",
  avtale="Ingen linje om flyavgifter i F eller A."),
"Skogvern": dict(
  mdg="Kap. 1420 post 32 «Skogvern 1 500 000». «med 1,5 milliarder til frivillig skogvern».",
  avtale="F: «Nysaldering Frivillig skogvern», 300."),
"Naturrestaurering": dict(
  mdg="Satsingstabellen: Naturrestaurering, 570 000 («bevilgningene i tabellene bakerst. 570 000»). Kap. 1420 post 31 «Naturrestaurering 350 000». Klima- og miljødepartementet, verbal 2: «opprette et eget statlig organ, Naturfondet», «etter modell av Enova».",
  avtale="F: KLD 1420 31 «Naturrestaurering: Tiltak for naturrestaurering i statlig regi», 80. KLD 1420 80 «Naturrestaurering: Tilskudd til naturrestaurering», 70, og «Tilskudd til naturrestaurering i private initiativer», 50. KLD 1420 31 «Styrke Miljødirektoratet som nasjonal fagmyndighet for naturrestaurering i Norge», 1."),
"Klima- og naturtiltak i kommunene": dict(
  mdg="Kap. 1420 post 61 «Klimasats 500 000». Post 60 «Natursats 300 000». Post 67 «Beholder klimasats og natursats som egne ordninger −132 904». Klima- og miljødepartementet, verbal 16: «omgjøre sammenslåingen av ordningene natursats, klimasats og tilskudd til klimatilpasning».",
  avtale="F: KLD 1420 67 «Tilskudd til klima og naturprogrammer (tidligere klima- og natursats)», 50. A punkt 56: «tiltak som tidligere lå under Natursats og Klimasats. Bevilgningen skal ikke benyttes til klimatilpasning»."),
"Fjordene og Oslofjorden": dict(
  mdg="«Statlig investeringsstøtte til nitrogenrensing i kommunale renseanlegg 1 000 000». Kap. 1420 post 80 «Tilskudd: Prosjektere Nitrogenfjerning i kommunale renseanlegg - hele landet 75 000». Post 30 «Reetablere tilgang til strandsonen i pressområder 50 000», «Statlige oppkjøp av eiendom for flere friluftsområder».",
  avtale="F: KLD 1420 80 «Tilskudd til kommuner for planlegging og prosjektering av nitrogenfjerning», 25. KLD 1420 30 «Oslofjorden: Bevaring av viktige friluftsområder for allmennheten», 50. KLD 1420 80 «Oslofjorden: Tilskudd for vannmiljøtiltak», 50. A punkt 25: «også kommuner i andre deler av landet kan søke på midlene»."),
"Vern av havet": dict(
  mdg="Klima- og miljødepartementet, verbal 10: «etablere en ny marin verneplan for både innenfor og utenfor 12 nautiske mil», «verne og bevare minst 30 prosent av norske havområder innen 2030». Kap. 1420 post 21 «Miljødirektoratet - Ny, helhetlig marin verneplan», 10 000.",
  avtale="A punkt 36: «utarbeide en ny marin verneplan som inkluderer områder utenfor 12 nautiske mil», «ferdig innen sommeren 2029». F: KLD «Utvikle marine verneplaner», 3."),
"Månedskort": dict(
  mdg="«Innføre nasjonalt månedskort i Norge, til 499 kr for voksne og 249 kr for barn, unge, honnør og studenter». «Innfører et nasjonalt månedskort til 499,- fra 1. april 2027 3 400 000».",
  avtale="F: SD 1330 62 «Tilskudd til redusert pris månedskort», 1 310. A punkt 27: «fra våren 2027 til 499 kroner i gjennomsnitt», «legge fram konkrete modeller for et nasjonalt reisekort»."),
"Kollektivtilbud og fylkesveier": dict(
  mdg="Kap. 572 post 60 «Innbyggertilskudd: Fylkene 2 800 000». «1,5 milliarder til fylkesveier, og 1,3 milliarder til kollektivtilbud». Kap. 1332 post 66 «Byvekstavtaler 1 200 000».",
  avtale="F: KDD 572 60 «Økte frie midler til fylkeskommunen (fordeles etter fylkesveinøkkel)», 300. A punkt 11: «kollektivtransportens langsiktige finansieringsbehov utredes som del av kunnskapsgrunnlaget for NTP 2029-2040»."),
"Jernbane": dict(
  mdg="Kap. 1352 post 71 «Jernbanevedlikehold 1 800 000». Post 73 «Bygging av Hamar stasjon 400 000» og «Krysningsspor ved Søsterbekk - Ofotbanen 120 000». Samferdselsdepartementet, verbal 5: «konseptvalgutredning med oppstart i 2027 om høyhastighetsbane Oslo–Stockholm».",
  avtale="F: SD 1352 72 «Fornying av jernbanen», 400. SD 1352 73 «Oppstart av kryssingsspor på Ofotbanen (Søsterbekk)», 52. A punkt 54: «konseptvalgutredning med oppstart i 2027 for jernbaneforbindelsen Oslo–Stockholm, den skal inkludere høyhastighetsløsninger»."),
"Hurtigbåt": dict(
  mdg="«Fullfinansierer hurtigbåtprogrammet for utslippsfrie hurtigbåter 2 000 000» (kap. 1420 post 62).",
  avtale="F: SD 572 60 «Tilskudd for å redusere billettprisen på Hurtigbåt fra 1. juli», 125. A punkt 66: «virkemidler som kan sikre nullutslippsfartøy i offentlige rederier, og komme tilbake til Stortinget senest i statsbudsjettet for 2028»."),
"Veier": dict(
  mdg="«Legger ned Nye Veier AS og overfører oppgavene til Statens Vegvesen -5 257 100» (kap. 1321 post 70, −7 257 100, og kap. 1320 post 1 «Styrke Statens vegvesen 2 000 000»). «Riksveiinvesteringer - Stanser planlagt anleggsstart E39 −1 653 700».",
  avtale="F, inndekninger: SD «Redusert vedlikehold riksvei», 67,6, og «Redusere mindre investeringer på riksvei», 32,4. F: SD 1320 30 «Oppstart E6 Langnesberga», 20. Ingen linje om Nye Veier eller E39."),
"Skatt på lønn": dict(
  mdg="Kap. 5700 post 71 «Reverserer regjeringens kutt i trygdeavgiften 4 930 000». Vedlegg III: «Redusert inntektsskatt for alle som tjener 1 million eller mindre, og øker inntektskatten for inntekter over en million. −281 000».",
  avtale="F: FIN 5700 71 «Øke trygdeavgiften i lønn/trygd og næringsinntekt med 0,1 pst.-enheter sammenliknet med regjeringens forslag», 2 470. FIN 5501 72 «Øke personfradraget med 975 kroner», −841. FIN 5501 70 «Øke satsen i trinn 4 og 5 med 0,1 %-enheter», 300."),
"Skatt på formue og eiendom": dict(
  mdg="«Redusert formueskatt −2 400 000». Vedlegg III: «Alle verdsettelsesrabatter fjernes». «Innfører en nasjonal skatt på næringseiendom 5 000 000».",
  avtale="Ingen linje om formuesskatt eller skatt på eiendom i F eller A."),
"Skatt på oppdrett": dict(
  mdg="«Økt grunnrenteskatt på havbruk til 40% effektiv skattesats 2 500 000». «Avgift på tapt fisk i oppdretten 1 450 000».",
  avtale="Ingen linje i F. A punkt 34: «sende høringsnotat om inntektsfastsettelsen i grunnrenteskatten på havbruk på høring»."),
"Moms på frukt, grønt og brukt": dict(
  mdg="«Fjerne moms på frukt og grønt −5 500 000». «Fjerner MVA på brukthandel −600 000».",
  avtale="Ingen linje om merverdiavgift i F eller A."),
"Kommunene": dict(
  mdg="Kap. 571 post 60 «Innbyggertilskudd: Kommunene 3 000 000». Kap. 575 post 60 «Ressurskrevende tjenester: Toppfinansieringsordningen 152 700».",
  avtale="F: KDD 571 62 «Økte frie midler til kommunene», 1 700. KDD 575 60 «Ressurskrevende tjenester», 152,7."),
"Barnetrygd": dict(
  mdg="Kap. 845 post 70 «Prisjustering av barnetrygden 810 000». «Fra 2028 vil vi doble og skattlegge barnetrygden».",
  avtale="Ordet barnetrygd finnes ikke i F eller A."),
"Engangsstønad ved fødsel": dict(
  mdg="Kap. 2530 post 71 «Øke engangsstønaden til 1G 390 000».",
  avtale="F: BFD 2350 70 «Engangsstønad», 106."),
"Skolemat": dict(
  mdg="Kap. 714 post 75 «Tilskuddsordning for skolemat 220 000». Post 74 «Subsidiering av skolefrukt 60 000».",
  avtale="Ordet skolemat finnes ikke i F eller A."),
"Studiestøtte og folkehøgskole": dict(
  mdg="Kap. 2410 post 50 «Øke årlig basislån for studenter til 1,4 G. 683 400» og «Beholde stipendandelen av basislånet på 40 pst. for folkehøyskoleelever 98 100».",
  avtale="F: KD 2410 50 «Folkehøgskoler: 40 % omgjøring for folkehøgskoleelever», 98,1. Ingen linje om basislån eller studiestøtte."),
"Bolig": dict(
  mdg="Kap. 581 post 76 «Gjeninnfører tilskudd til leieboliger 1 000 000». Post 70 «Bostøtte 500 000». Post 78 «Tilskudd til boligtiltak 200 000», «boligsektor/ikke-kommersielle boliger». Kap. 2412 post 90 «Økt utlånsramme i Husbanken 804 000».",
  avtale="F: KDD 581 76 «Tilskudd til utleieboliger i kommunene», 200. A punkt 30: «bevilges 100 mill. kroner til en ny tilskuddsordning for kommunale utleieboliger». F: KDD 2412 90 «Øke lånerammen til Husbanken med 5 milliarder kroner». A punkt 26: «inkluderes i et arealformål i kommunale arealplaner». Ordet bostøtte finnes ikke i F eller A."),
"Posten på døra": dict(
  mdg="Kap. 1370 post 70 «Dørterskeltjeneste - prøveordning 250 000». Samferdselsdepartementet, verbal 13: «treårig prøveprosjekt med dørterskeltjeneste i regi av Posten, som en landsdekkende tjeneste».",
  avtale="F: SD 1372 70 «Tilskudd til prøveordning (Posten)», 200. A punkt 28: «forsøket utvides til et landsomfattende prøveprosjekt på inntil 3 år», «post levert på døra, sammen med informasjon fra kommunen, til eldre over 75 år». 200 av 250 er 80 prosent."),
"Sykepenger for ansatte i VTA": dict(
  mdg="Arbeids- og inkluderingsdepartementet, verbal 8: «sikre at arbeidstakere i VTA unntas fra regelen om at personer med 100 prosent uføregrad ikke lenger skal ha rett til sykepenger».",
  avtale="F: AID 2650 70 «Fulle sjukepengerettigheter for personer med VTA», 3,8, og post 75, 0,2."),
"Rettshjelp og rettferdsvederlag": dict(
  mdg="Kap. 470 post 72 «Fri rettshjelp 65 000 Reverserer kutt». Kap. 471 post 73 «Stortingets rettferdsvederlagsordning 20 000 Reverserer avvikling». Kap. 470 post 70 «Nasjonal førstelinjetjeneste for fri rettshjelp 100 000 Ny etablering».",
  avtale="F: JD 470 72 «Spesielle rettshjelpstiltak», 40. JD 471 73 «Stortingets rettferdsvederlagsordning», 20. Ingen linje om førstelinjetjeneste."),
"Erstatning til oljepionerene og Kielland-ofrene": dict(
  mdg="Arbeids- og inkluderingsdepartementet, verbal 5: «forslag til bedre kompensasjon for oljepionerene». Verbal 6: «med kompensasjonen fastsatt til 65 G». Kap. 601 post 70 «Støtte til Kielland-nettverket 2 800».",
  avtale="F: ED 1800 73 «Tilskudd til Kielland-nettverket», 2. Ingen linje om erstatning."),
"Bistand": dict(
  mdg="«6,6 milliarder mer til bistand, og 3,5 milliarder mer til klima- og naturtiltak utenlands».",
  avtale="Avtalen 7.12.2026, side 4: Nysaldering Bistand, 600. I forlikstabellen 25.11: «Nysaldering Bistand», 250. Ingen linje om mer bistand i tabellen for 2027."),
"Ukraina": dict(
  mdg="Kap. 1750 post 79 «Støtte til Ukraina 15 000 000».",
  avtale="Ordet Ukraina finnes ikke i F eller A."),
"Kvoteflyktninger": dict(
  mdg="Kap. 490 post 1 «Øke antall kvoteflyktninger til 5000 1 000 000».",
  avtale="Ordet kvoteflyktning finnes ikke i F eller A."),
}

# Ord som ifølge kildelinjene over ikke finnes i avtaledokumentene. lag_mdg.py kontrollerer det.
IKKE_I_AVTALEN = ["klimabelønning", "havvind", "CO2-kompensasjon", "Norgespris", "barnetrygd", "skolemat", "bostøtte", "Ukraina", "kvoteflyktning",
                  "Nye Veier", "E39", "formue", "merverdiavgift", "flypassasjer", "flyset", "basislån", "studiestøtte", "høyprisbidrag", "produksjonsavgift",
                  "moms", "leting", "utvinningstillatelse", "PUD", "førstelinje", "oljepioner", "naturfond", "eiendomsskatt", "næringseiendom"]
# Ord som ifølge sida ikke finnes i MDGs budsjett («Tannlege, barnehage og SFO var ikke MDGs krav»).
IKKE_HOS_MDG = ["tann", "makspris", "foreldrebetaling", "barnehagepris", "billigere barnehage", "gratis SFO", "halvdagsplass"]

# Verbalforslag i avtalen som ligner MDGs: (tema, MDGs tekst, avtalens tekst).
VERBALER = [
 ("Økologisk kompensasjon", "Klima- og miljødepartementet, verbal 3: «stille krav om økologisk kompensasjon, eller finansiering av slik kompensasjon, ved utbygginger».", "A punkt 8: «stille krav om økologisk kompensasjon eller finansiering av slik kompensasjon ved utbygginger»."),
 ("Kollektivtransportens finansiering", "Samferdselsdepartementet, verbal 4: «utredet behov og scenarier for langsiktig økt finansiering av kollektivtransport i tråd med nullvekstmålet og målene i klimaloven».", "A punkt 11: «styrket tilbud i tråd med faglige anbefalinger for å oppfylle nullvekstmålet og målene i klimaloven»."),
 ("Jernbane Oslo–Stockholm", "Samferdselsdepartementet, verbal 5: «konseptvalgutredning med oppstart i 2027 om høyhastighetsbane Oslo–Stockholm».", "A punkt 54: «konseptvalgutredning med oppstart i 2027 for jernbaneforbindelsen Oslo–Stockholm»."),
 ("Knekkpunktet for folkehøgskolene", "Kunnskapsdepartementet, verbal 1: «ikke fjerne knekkpunktet i tilskuddsmodellen i forskrift til folkehøgskoleloven».", "A punkt 65: «beholde knekkpunktet uendret i tilskuddsmodellen i forskrift til folkehøgskoleloven»."),
 ("Utslippsfrie anleggsplasser (svakere i avtalen)", "Klima- og miljødepartementet, verbal 20: «alle statseide virksomheter og infrastrukturselskaper har utslippsfrie anleggsplasser innen 2028».", "A punkt 55: «pilotprosjekter for anleggsplasser der minimum 30 pst. av energibruken dekkes av nullutslippsmaskiner»."),
 ("Sprengstoff uten naturgass (svakere i avtalen)", "Klima- og miljødepartementet, verbal 28: «stille krav til bruk av sprengstoff som produseres uten bruk av naturgass».", "A punkt 3: «vurdere mulige tiltak for å redusere CO2-utslipp fra sprengstoffproduksjon»."),
]

# Småposter med samme beløp: (linja i MDGs budsjett med beløp i tusen, linja i forlikstabellen, beløp i mill.).
SMAAPOSTER = [
 ("1138 70 Matsentralen 10 000", "Matsentralene", "10,0"),
 ("1432 50 Kulturminnefondet 20 700", "Norsk kulturminnefond", "20,7"),
 ("322 70 Kloden teater 10 000", "Driftstilskudd til Kloden Teater", "10,0"),
 ("760 70 Stiftelsen Amathea 10 000", "Amathea", "10,0"),
 ("1420 85 Runde miljøsenter 2 500", "Runde miljøsenter", "2,5"),
 ("1400 76 Fortidsminneforeningen 5 600", "Fortidsminneforeningen – støtte til museumsdrift", "5,6"),
 ("1400 76 Hold Norge Rent 1 000", "Hold Norge rent", "1,0"),
 ("1400 76 Verdensarv 1 000", "Verdensarv", "1,0"),
 ("440 70 Rosa kompetanse justis 1 000", "Rosa kompetanse i justis", "1,0"),
 ("840 70 SEIFs voldsforebyggende tiltak 2 000", "Styrke arbeid mot vold i nære relasjoner, SEIF", "2,0"),
 ("kjernefysisk nedrustning 10 000", "Nedrustningsorganisasjoner", "10,0"),
 ("322 70 Unge Viken Teater 4 000", "Unge Viken teater", "4,0"),
 ("323 70 Turnéteatret 2 500", "Turnéteateret i Trøndelag", "2,5"),
 ("320 74 Leveld Kunstnartun 1 000", "Tilskudd til Leveld Kunstnartun", "1,0"),
 ("320 74 Feministhuset i Trondheim 1 000", "Feministhuset i Trondheim", "1,0"),
 ("326 73 Noregs mållag 1 000", "Noregs Mållag", "1,0"),
 ("315 78 Noregs Ungdomslag 1 000", "Noregs ungdomslag", "1,0"),
 ("765 21 Arbeid mot overdoser 1 000", "Arbeid mot overdoser", "1,0"),
 ("765 75 NLKMs faggruppe for overgrepsmottakene 4 000", "Nasjonalt kompetansesenter for", "4,0"),
 ("1138 70 Regenerativt Norge 1 800", "Regenerativt Norge", "1,8"),
 ("1138 70 Bondens marked 1 000", "Bondens marked", "1,0"),
 ("1138 70 Øke støtten til Økologisk Norge. 1 000", "Øke støtten til Økologisk Norge", "1,0"),
 ("1138 70 Øke støtten til Dyrevernalliansen 500", "Øke støtten til Dyrevernalliansen", "0,5"),
 ("1138 70 Dyrebeskyttelsen 500", "Dyrebeskyttelsen", "0,5"),
 ("Styrke mentorordningen for veterinærer i kommunene 1 000", "Mentorordning for veterinærer", "1,0"),
]

# ---- Delte saker og andeler (29.11.2026) ----
_pk = K.pop("Avgift på plast og klær")
K["Toll på klær"] = dict(
  mdg="«Økt tollavgift for tekstiler 675 000». «Innfører kontrollgebyr på småpakker 300 000».",
  avtale="F: FIN 5511 70 «Reversere reduksjonen i tollavgift på klær og tekstiler», 675. A punkt 37: «vedtak 1140 om kontrollgebyr for lavverdivarer», «utredningen skal legges fram i forbindelse med revidert nasjonalbudsjett 2027».")
K["Avgift på plast og tekstiler"] = dict(
  mdg="«Innfører en avgift på plastemballasje på 15 kr per kg 2 900 000». «Innfører tekstilavgift med vektkomponent 50 kr per kg og stykk-komponent 30 kr per stk 10 200 000».",
  avtale="Ingen linje i F. A punkt 13: «utrede og sende på høring en avgift på plastemballasje senest innen statsbudsjettet for 2029». A punkt 37: «vedtak 1141 om å utrede en tekstilavgift», «utredningen skal legges fram i forbindelse med revidert nasjonalbudsjett 2027».")
_sf = K.pop("Studiestøtte og folkehøgskole")
K["Studiestøtte"] = dict(
  mdg="Kap. 2410 post 50 «Øke årlig basislån for studenter til 1,4 G. 683 400».",
  avtale="Ordene basislån og studiestøtte finnes ikke i F eller A.")
K["Folkehøgskole"] = dict(
  mdg="Kap. 2410 post 50 «Beholde stipendandelen av basislånet på 40 pst. for folkehøyskoleelever 98 100».",
  avtale="F: KD 2410 50 «Folkehøgskoler: 40 % omgjøring for folkehøgskoleelever», 98,1.")

# tema: (i avtalen, MDG foreslo, regnestykke). Beløp i mill. kroner. lag_mdg.py regner ut prosenten og kontrollerer
# merket: 75 prosent eller mer = ligger i avtalen, over 25 = delvis, over 5 = liten grad, ellers ikke i avtalen.
# (None, None, begrunnelse) = forslaget kan ikke måles i penger, og merket er en vurdering.
ANDEL = {
"Oljeleting": (None, None, "MDG foreslo stans i leting i Arktis, ingen nye tillatelser, ingen nye utbygginger og en plan for utfasing. Avtalen har en midlertidig sperre for to områder, i tråd med rammene i forvaltningsplanene."),
"Skatt og avgift på oljenæringen": (200, 180000, "200 i høyere CO2-avgift, mot 170 000 + 4 450 + 5 550. Av CO2-avgiften alene: 4 prosent."),
"Enova: industri og tungtransport": (1850, 2750, "Industri: 1 100 av 2 000. Tungtransport: 750, men avtalen gir 3 000 etter 7.12.2026, og det teller ikke mer enn MDG krevde. Før MDG ble med: 1 850, som også ga 67 prosent."),
"Iskanten": (None, None, "MDG krevde forbud mot all olje- og gassvirksomhet der det er is minst 0,5 prosent av dagene i april. Avtalen stanser utvidelse av TFO-området og nummerert konsesjonsrunde der i denne stortingsperioden, og flytter iskantsonen til 0,5 prosent ved neste revisjon. Ikke noe forbud mot all virksomhet."),
"Klimainvesteringsfondet": (2000, 2000, "2 000 i økt investering mot MDGs 2 000 i risikokapital, som ifølge MDG utløser 18 mrd. kroner til i samlet kapital. Av de 2 000 er 500 over budsjettet (25 prosent), resten er omprioritert bistand."),
"Utslippene skal regnes på": (None, None, "Merket «nytt tiltak» (Gaute 7.12.2026): beregningene sto ikke i MDGs alternative budsjett, og kan ikke måles mot et forslag derfra."),
"CO2-pris på sokkelen": (None, None, "MDG foreslo 5,55 mrd. kroner i høyere avgift i 2027. Avtalen gir et mål for opptrapping fram til 2035, ingen endring i 2027."),
"Avgifter på lastebiler og varebiler": (150, 2190, "105 + 45, mot 565 + 1 625. Engangsavgift for lastebiler skal foreslås i budsjettet for 2028."),
"Toll på klær": (675, 975, "675 av 675 + 300."),
"Skogvern": (300, 1500, "300 av 1 500."),
"Naturrestaurering": (201, 570, "80 + 70 + 50 + 1, mot 570."),
"Klima- og naturtiltak i kommunene": (50, 800, "50 av 500 + 300. Mot nettobeløpet 667: 7 prosent."),
"Fjordene og Oslofjorden": (125, 1125, "25 + 50 + 50, mot 1 000 + 75 + 50."),
"Vern av havet": (None, None, "Planen er med, også utenfor 12 nautiske mil. Målet om 30 prosent innen 2030 er ikke med. 3 av 10 mill. kroner til arbeidet."),
"Månedskort": (1310, 3400, "1 310 av 3 400."),
"Kollektivtilbud og fylkesveier": (300, 4000, "300 av 2 800 + 1 200."),
"Jernbane": (452, 2320, "400 + 52, mot 1 800 + 400 + 120."),
"Skatt på lønn": (2470, 4930, "2 470 av 4 930 i trygdeavgift."),
"Kommunene": (1852.7, 3152.7, "1 700 + 152,7, mot 3 000 + 152,7."),
"Engangsstønad ved fødsel": (106, 390, "106 av 390."),
"Folkehøgskole": (98.1, 98.1, "98,1 av 98,1."),
"Bolig": (451, 2504, "251 (låneramme) + 200 (utleieboliger), mot 1 000 + 500 + 200 + 804. Avtaleteksten sa 100 til utleieboliger, men finansinnstillingen (Innst. 2 S (2026–2027)) sier 200 i både tabell og merknad."),
"Posten på døra": (200, 250, "200 av 250."),
"Rettshjelp og rettferdsvederlag": (60, 185, "40 + 20, mot 65 + 20 + 100."),
"Erstatning til oljepionerene og Kielland-ofrene": (None, None, "2 av 2,8 mill. kroner til Kielland-nettverket. Ingenting til erstatning, som er hovedforslaget og står uten beløp hos MDG. Satt likt som Rødt på hovedsida, der det samme er 0,1 prosent."),
"Bistand": (600, 6600, "600 i nysalderingen for 2026 etter 7.12.2026, mot 6 600. Før MDG ble med: 250, som ga 4 prosent."),
"Sykepenger for ansatte i VTA": (None, None, "Hele tiltaket er med."),
}
