"""Lager docs/kildetabell-mdg.md fra content/budsjettavtalen-mdg.yml og kilder_mdg.py.

Kjør fra prosjektmappa:  python3 scripts/kildetabell/lag_mdg.py [mappe med tekstfiler]
Mappa må inneholde forlik.txt, avtale.txt og mdg_r.txt (pdftotext -raw av MDGs alternative statsbudsjett).
Da kontrolleres det at hvert sitat i «…» finnes ordrett i kilden, at ordene som skal mangle faktisk
mangler, og at småpostene har samme beløp i begge dokumentene. Skriptet gir feil (exit 1) ellers.
"""
import re, sys, yaml
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent))
from kilder_mdg import K, IKKE_I_AVTALEN, IKKE_HOS_MDG, VERBALER, SMAAPOSTER, ANDEL

rot = Path(__file__).resolve().parents[2]
d = yaml.safe_load((rot / "content/budsjettavtalen-mdg.yml").read_text(encoding="utf-8"))
saker = d["saker"]["liste"]
MERKER = {"ligger i avtalen": "Ligger i avtalen", "delvis": "Ligger delvis i avtalen", "liten grad": "Ligger i liten grad i avtalen", "nytt tiltak": "Nytt tiltak i avtalen", "ikke i avtalen": "Ligger ikke i avtalen", "motsatt vei": "Avtalen går motsatt vei"}

feil = []
if {s["tittel"] for s in saker} != set(K):
    feil.append(f"Ulike saker på sida og i kildetabellen: {sorted({s['tittel'] for s in saker} ^ set(K))}")
for s in saker:
    if s.get("merke") not in MERKER:
        feil.append(f"{s['tittel']}: ukjent merke «{s.get('merke')}»")

sitater = funnet = None
if len(sys.argv) > 1:
    mappe = Path(sys.argv[1])
    def norm(t):
        return re.sub(r"\s+", " ", t.replace("​", "").replace("-\n", "").replace("­", "")).strip()
    tekst = {n: norm((mappe / f).read_text(encoding="utf-8")) for n, f in [("MDG", "mdg_r.txt"), ("F", "forlik.txt"), ("A", "avtale.txt")]}
    sitater = funnet = 0
    def sjekk(hvor, t, kilder):
        global sitater, funnet
        for sit in re.findall(r"«([^»]+)»", t):
            for bit in [x.strip() for x in sit.split("…") if len(x.strip()) > 5]:
                sitater += 1
                if any(norm(bit) in tekst[q] or norm(bit).replace("- ", "") in tekst[q].replace("- ", "") for q in kilder):
                    funnet += 1
                else:
                    feil.append(f"{hvor}: sitatet finnes ikke ordrett: «{bit[:90]}»")
    for tittel, k in K.items():
        sjekk(f"{tittel} / MDG", k["mdg"], ["MDG"])
        sjekk(f"{tittel} / avtalen", k["avtale"], ["F", "A"])
    for tema, m, a in VERBALER:
        sjekk(f"Verbal {tema} / MDG", m, ["MDG"])
        sjekk(f"Verbal {tema} / avtalen", a, ["A"])
    for ord in IKKE_I_AVTALEN:
        if ord.lower() in (tekst["F"] + " " + tekst["A"]).lower():
            feil.append(f"Ordet «{ord}» finnes i avtaledokumentene, men kildetabellen sier at det ikke gjør det")
    for ord in IKKE_HOS_MDG:
        if ord.lower() in tekst["MDG"].lower():
            feil.append(f"Ordet «{ord}» finnes i MDGs budsjett, men sida sier at det ikke gjør det")
    for m, f, belop in SMAAPOSTER:
        if norm(m) not in tekst["MDG"]:
            feil.append(f"Småpost: finner ikke «{m}» i MDGs budsjett")
        if not re.search(re.escape(norm(f)) + r"\s+" + re.escape(belop) + r"(\s|$)", tekst["F"]):
            feil.append(f"Småpost: finner ikke «{f}» med beløpet {belop} i forlikstabellen")
        tusen = int(norm(m).split(" ")[-2] + norm(m).split(" ")[-1]) if norm(m).split(" ")[-2].isdigit() and len(norm(m).split(" ")[-1]) == 3 else int(norm(m).split(" ")[-1])
        if abs(tusen / 1000 - float(belop.replace(",", "."))) > 0.05:
            feil.append(f"Småpost: ulikt beløp for «{f}»: {tusen} tusen mot {belop} mill.")

def andel(s):
    a = ANDEL.get(s["tittel"])
    if a is None:
        if s.get("merke") in ("ligger i avtalen", "delvis", "liten grad"):
            feil.append(f"{s['tittel']}: mangler andel i kilder_mdg.py")
        return ""
    faatt, krevd, tekst = a
    if faatt is None:
        return f"**Andel:** vurdering, ikke regnet i penger. {tekst}"
    pst = faatt / krevd * 100
    etter_regel = "ligger i avtalen" if pst >= 75 else "delvis" if pst > 25 else "liten grad" if pst > 5 else "ikke i avtalen"
    if s.get("merke") != etter_regel:
        feil.append(f"{s['tittel']}: {pst:.1f} prosent gir «{etter_regel}», men sida sier «{s.get('merke')}»")
    return f"**Andel:** {pst:.1f} prosent. {tekst}" if pst < 1 else f"**Andel:** {pst:.0f} prosent. {tekst}"

teller = {m: sum(1 for s in saker if s.get("merke") == m) for m in MERKER}
ut = []
for i, s in enumerate(saker, 1):
    k = K.get(s["tittel"], {"mdg": "MANGLER", "avtale": "MANGLER"})
    ut += [f"## {i}. {s['tittel']}", "", f"**Merke:** {MERKER.get(s.get('merke'), '?')}", "", andel(s), "",
           f"**MDG ville, på sida:** {s['mdg']}", "", f"Kilde: {k['mdg']}", "",
           f"**Avtalen, på sida:** {s['avtalen']}", "", f"Kilde: {k['avtale']}", ""]
ut += ["## Verbalforslag som ligner", ""]
for tema, m, a in VERBALER:
    ut += [f"- **{tema}.** MDG: {m} Avtalen: {a}"]
ut += ["", "## Småposter med samme beløp", "", "Linja i MDGs budsjett (beløp i tusen kroner) og linja i forlikstabellen (beløp i mill. kroner).", ""]
for m, f, belop in SMAAPOSTER:
    ut += [f"- MDG: «{m}». Forlikstabellen: «{f}», {belop}."]
ut += ["", "## Ord som er søkt etter uten treff", "",
       f"- I forlikstabellen og avtaleteksten: {', '.join(IKKE_I_AVTALEN)}.",
       f"- I MDGs budsjett: {', '.join(IKKE_HOS_MDG)}.", ""]

hode = f"""# Kildetabell: Hva fikk MDG gjennomslag for?

Denne fila viser hvilken linje i dokumentene hver sak på MDG-sida bygger på. Den lages automatisk av
`scripts/kildetabell/lag_mdg.py` fra `content/budsjettavtalen-mdg.yml` (teksten på sida) og
`scripts/kildetabell/kilder_mdg.py` (kildelinjene). Ikke rediger fila for hånd.

- **Saker:** {len(saker)}. Ligger i avtalen: {teller['ligger i avtalen']}. Ligger delvis: {teller['delvis']}. Ligger i liten grad: {teller['liten grad']}. Ligger ikke: {teller['ikke i avtalen']}. Avtalen går motsatt vei: {teller['motsatt vei']}.
- **Sitater i «…»:** {f'{funnet} av {sitater} funnet ordrett i dokumentene ved siste kjøring.' if sitater is not None else 'ikke kontrollert i denne kjøringen.'}
- **Småposter:** {len(SMAAPOSTER)} poster kontrollert med samme beløp i begge dokumentene.
- Beløp i MDGs budsjett står i tusen kroner. Beløp fra forlikstabellen (F) står i mill. kroner. A er avtaleteksten.

## Dokumentene

- MDGs alternative statsbudsjett 2027, «Vi har nok til alle», 80 sider (PDF lastet opp av Gaute 28. november 2026).
- Forlikstabellen («Forliksdokument 25.11») og avtaleteksten («Budsjettavtale om statsbudsjettet for 2027»): arbeiderpartiet.no/aktuelt/enighet-om-budsjett

## Slik er merket satt

- **Ligger i avtalen:** avtalen har 75 prosent eller mer av beløpet til samme formål, eller hele tiltaket.
- **Ligger delvis i avtalen:** mer enn 25 prosent, men mindre enn 75.
- **Ligger i liten grad i avtalen:** mer enn 5 prosent, til og med 25.
- **Ligger ikke i avtalen:** 5 prosent eller mindre, ingenting, eller bare en utredning.
- **Avtalen går motsatt vei:** avtalen gjør det motsatte av det MDG foreslo.

Andelen er det avtalen har til formålene MDG foreslo penger til, delt på summen MDG foreslo. Avtalen teller ikke med mer\nenn MDG foreslo til hvert formål. Skriptet gir feil hvis merket ikke følger regelen. Der det står «vurdering», er merket\nsatt på skjønn.

## Det som ikke er kontrollert

- Sida bygger på MDGs alternative budsjett. Hva MDG krevde i forhandlingene, er ikke kjent.
- Det er ikke kontrollert om de andre partiene foreslo de samme småpostene og verbalforslagene.
- Regjeringens forslag er ikke med på denne sida. Se kildetabellen for hovedsida.
- Sida er ikke gått gjennom av en uavhengig kontrollør.
- Finansinnstillingen (Innst. 2 S (2026–2027)) er ikke kommet.

"""
(rot / "docs/kildetabell-mdg.md").write_text(hode + "\n".join(ut), encoding="utf-8")
print(f"{len(saker)} saker, sitater {funnet}/{sitater}, småposter {len(SMAAPOSTER)}")
for f in feil:
    print("FEIL:", f)
sys.exit(1 if feil else 0)
