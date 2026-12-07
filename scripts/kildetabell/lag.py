"""Lager docs/kildetabell-budsjettavtalen.md fra content/budsjettavtalen.yml og kilder.py.

Kjør fra prosjektmappa:  python3 scripts/kildetabell/lag.py [mappe med tekstfiler]
Med en mappe som inneholder forlik.txt, avtale.txt, sp_r.txt, sv_r.txt og rodt_r.txt (pdftotext av
originaldokumentene, -raw for partiene) kontrolleres også at hvert sitat i «…» finnes ordrett i kilden.
"""
import re, sys, yaml
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent))
from kilder import K, REG, REG_TYPE, ANDEL, FORKLARING

rot = Path(__file__).resolve().parents[2]
d = yaml.safe_load((rot / "content/budsjettavtalen.yml").read_text(encoding="utf-8"))
saker = d["saker"]["liste"]
PARTIER = ("Sp", "SV", "Rødt", "MDG")

feil = []
if {s["tittel"] for s in saker} != set(K):
    feil.append(f"Ulike saker i tavla og kildetabellen: {sorted({s['tittel'] for s in saker} ^ set(K))}")
for s in saker:
    k = K.get(s["tittel"], {})
    har = {c["parti"] for c in s.get("krav") or []}
    for p in PARTIER:
        if p in har and p not in k:
            feil.append(f"{s['tittel']}: {p} har krav på sida, men ingen kildelinje")
        if p not in har and p in k:
            feil.append(f"{s['tittel']}: {p} har kildelinje, men ikke krav på sida")

sitater = funnet = None
if len(sys.argv) > 1:
    mappe = Path(sys.argv[1])
    def norm(t):
        return re.sub(r"\s+", " ", t.replace("-\n", "").replace("­", "")).strip()
    tekst = {n: norm((mappe / f).read_text(encoding="utf-8")) for n, f in
             [("Sp", "sp_r.txt"), ("SV", "sv_r.txt"), ("Rødt", "rodt_r.txt"), ("MDG", "mdg_r.txt"), ("F", "forlik.txt"), ("A", "avtale.txt"), ("A5", "avtale5.txt")]}
    sitater = funnet = 0
    for tittel, k in K.items():
        for felt, t in k.items():
            if felt.endswith("_ingen") or felt == "reg":
                continue
            kilder = [felt] if felt in PARTIER else ["F", "A", "A5"]
            for sit in re.findall(r"«([^»]+)»", t):
                for bit in [x.strip() for x in sit.split("…") if len(x.strip()) > 8]:
                    sitater += 1
                    if any(norm(bit) in tekst[q] or norm(bit).replace("- ", "") in tekst[q].replace("- ", "") for q in kilder):
                        funnet += 1
                    else:
                        feil.append(f"{tittel} / {felt}: sitatet finnes ikke ordrett: «{bit[:80]}»")

# Tallene i «Gul bok 2027 mot saldert budsjett 2026» kontrolleres mot datafilene hvis de finnes i mappa
# (gulbok2027.json: {"kap.post": [beløp, kapittelnavn, postnavn]}, blaabok2026.json: {"kap.post": beløp}).
talltreff = None
if len(sys.argv) > 1 and (Path(sys.argv[1]) / "gulbok2027.json").exists():
    import json
    gul = json.loads((Path(sys.argv[1]) / "gulbok2027.json").read_text(encoding="utf-8"))
    bla = json.loads((Path(sys.argv[1]) / "blaabok2026.json").read_text(encoding="utf-8"))
    fmt = lambda x: f"{x / 1e6:,.1f}".replace(",", " ").replace(".", ",")
    talltreff = 0
    for tittel, (_t, typ, g_) in REG.items():
        if typ != "T":
            continue
        for kap, post, a, b in re.findall(r"kap\. (\d+) post (\d+) [^:]+: ([\d ]+,\d) → ([\d ]+,\d)", g_):
            n = f"{kap}.{post}"
            if n in gul and n in bla and fmt(bla[n]) == a and fmt(gul[n][0]) == b:
                talltreff += 1
            else:
                feil.append(f"{tittel}: tallene for kap. {kap} post {post} stemmer ikke med datafilene")
teller = {"fikk det": 0, "fikk noe": 0, "fikk lite": 0, "fikk ikke": 0, "ville ikke prioritere": 0, "nytt tiltak": 0}

def andel(tittel, parti, utfall):
    """Teksten «Andel: …» for en celle, og kontroll av at utfallet følger regelen."""
    a = ANDEL.get((tittel, parti))
    if a is None:
        if utfall in ("fikk noe", "fikk lite"):
            feil.append(f"{tittel} / {parti}: mangler andel i kilder.py")
        return ""
    faatt, krevd, tekst = a
    if faatt is None:
        return f" Andel: vurdering, ikke regnet i penger. {tekst}"
    pst = faatt / krevd * 100
    etter_regel = "fikk det" if pst >= 75 else "fikk noe" if pst > 25 else "fikk lite" if pst > 5 else "fikk ikke"
    if utfall != etter_regel:
        feil.append(f"{tittel} / {parti}: {pst:.1f} prosent gir «{etter_regel}», men sida sier «{utfall}»")
    return f" Andel: {pst:.1f} prosent. {tekst}" if pst < 1 else f" Andel: {pst:.0f} prosent. {tekst}"
for s_ in saker:
    if s_["tittel"] in REG and s_["regjeringen"] != REG[s_["tittel"]][0]:
        feil.append(f"{s_['tittel']}: «Regjeringen foreslo» på sida er ikke lik teksten i kilder.py")
regtall = {v: sum(1 for x in REG.values() if x[1] == k) for k, v in REG_TYPE.items()}
ut = []
for i, s in enumerate(saker, 1):
    k = K[s["tittel"]]
    ut += [f"## {i}. {s['tittel']}", "",
           f"**Avtalen på sida:** {s['avtalen']}", "", f"Kilde: {k['avtale']}", "",
           f"**Regjeringen foreslo, på sida:** {s['regjeringen']}", "", f"Grunnlag: {k['reg']}", ""]
    if (s.get("forklaring") or "").strip():
        if s["tittel"] not in FORKLARING:
            feil.append(f"{s['tittel']}: «Kort forklart» står på sida uten grunnlag i kilder.py")
        ut += [f"**Kort forklart, på sida:** {s['forklaring'].strip()}", "", f"Grunnlag: {FORKLARING.get(s['tittel'], 'MANGLER')}", ""]
    krav = {c["parti"]: c for c in s.get("krav") or []}
    for p in PARTIER:
        if p in krav:
            c = krav[p]; teller[c["utfall"]] += 1
            if c.get("mer") and c["utfall"] != "fikk det":
                feil.append(f"{s['tittel']} / {p}: «mer enn kravet» bare sammen med «fikk det»")
            ut += [f"- **{p}: {c['utfall']}.** På sida: «{c['krav']}» Kilde: {k[p]}{andel(s['tittel'], p, c['utfall'])}"]
        else:
            ut += [f"- **{p}: ingen krav.** {k.get(p + '_ingen', 'Ingen linje funnet i budsjettet.')}"]
    ut.append("")

hode = f"""# Kildetabell: Budsjettavtalen, hvem fikk viljen sin?

Denne fila viser hvilken linje i dokumentene hver celle i tavla bygger på. Den lages automatisk av
`scripts/kildetabell/lag.py` fra `content/budsjettavtalen.yml` (teksten på sida) og
`scripts/kildetabell/kilder.py` (kildelinjene). Ikke rediger fila for hånd.

- **Saker:** {len(saker)}. **Celler med krav:** {sum(teller.values())} (fikk det {teller['fikk det']}, fikk noe {teller['fikk noe']}, fikk lite {teller['fikk lite']}, fikk ikke {teller['fikk ikke']}, ville ikke prioritere {teller['ville ikke prioritere']}, nytt tiltak {teller['nytt tiltak']}). **Celler uten krav:** {len(saker) * len(PARTIER) - sum(teller.values())}.
- **Sitater i «…»:** {f'{funnet} av {sitater} funnet ordrett i dokumentene ved siste kjøring.' if sitater is not None else 'ikke kontrollert i denne kjøringen.'}
- **«Regjeringen foreslo»:** {regtall['Gul bok 2027 mot saldert budsjett 2026']} saker bygger på tall fra Gul bok 2027 mot saldert budsjett 2026, {regtall['regjeringen.no']} på regjeringen.no, {regtall['avtaleteksten eller partienes budsjetter']} på avtaleteksten eller partienes budsjetter, {regtall['følger av forlikstabellen']} følger av forlikstabellen, og {regtall['ikke kontrollert']} er ikke kontrollert. Typen står i klammer under hver sak.
- **Tall fra Gul bok og Blå bok:** {f'{talltreff} tallpar kontrollert mot datafilene ved siste kjøring.' if talltreff is not None else 'ikke kontrollert i denne kjøringen.'}
- Beløp er i millioner kroner. F er forlikstabellen, A er avtaleteksten med verbalforslag.
- «Ingen krav» betyr at det ikke er funnet noen linje i partiets budsjett. Søkeordene står ved siden av.

## Dokumentene

- Forlikstabellen («Forliksdokument 25.11»), 8 sider, og avtaleteksten («Budsjettavtale om statsbudsjettet for 2027»), 11 sider: arbeiderpartiet.no/aktuelt/enighet-om-budsjett
- Senterpartiets alternative statsbudsjett 2027, 76 sider: senterpartiet.no/aktuelt/sp-varsler-hard-kamp-mot-sentralisering
- SVs alternative statsbudsjett 2027: sv.no/wp-content/uploads/2026/11/alt-statsbudsjett-2027-interaktiv.pdf
- Rødts alternative statsbudsjett 2027, 64 sider: roedt.no/budsjett2027
- MDGs alternative statsbudsjett 2027 (OCR av PDF)
- «Budsjettavtale om statsbudsjettet for 2027» av 7. desember 2026, avtalen mellom de fem partiene (bilde-PDF, OCR; ingen offentlig lenke funnet): sakene som kom inn da og de endrede tallene. Ordlyden i OCR-teksten er ikke alltid ordrett.

## Slik er utfallet satt

- **Fikk det:** avtalen gir 75 prosent eller mer av beløpet til samme formål, eller hele tiltaket.
- **Fikk noe:** mer enn 25 prosent, men mindre enn 75.
- **Fikk lite:** mer enn 5 prosent, til og med 25.
- **Fikk ikke:** 5 prosent eller mindre, ingenting, eller bare en utredning.
- **Nytt tiltak:** kom inn i forhandlingene 7. desember og sto ikke i noe alternativt budsjett (gjelder bare MDG).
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

"""
(rot / "docs/kildetabell-budsjettavtalen.md").write_text(hode + "\n".join(ut), encoding="utf-8")
print(f"{len(saker)} saker, {sum(teller.values())} krav, sitater {funnet}/{sitater}")
for f in feil:
    print("FEIL:", f)
sys.exit(1 if feil else 0)
