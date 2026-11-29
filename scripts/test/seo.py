# Kontrollerer det søkemotorer og delingskort leser på hver side: tittel, beskrivelse, canonical,
# delingsbilde, robots og strukturerte data. Går gjennom alle sidene i nettstedskartet og noen utkast.
#
#   Lokalt:  npx next build && npx next start -p 3112
#            python3 scripts/test/seo.py http://localhost:3112 --noproxy localhost
#   Ute:     python3 scripts/test/seo.py https://www.valgogpolitikk.no
#
# «FEIL: 0» nederst betyr at alle sidene har egen delingstittel, lik beskrivelse, riktig canonical og bilde.
import re,sys,subprocess,html,json
base=sys.argv[1]; proxy=sys.argv[2:] 
sm=subprocess.run(["curl","-sS","-m","30",*proxy,base+"/sitemap.xml"],capture_output=True,text=True).stdout
urls=[re.sub(r'^https://www\.valgogpolitikk\.no',base,u) for u in re.findall(r'<loc>(.*?)</loc>',sm)]
kart={re.sub(r'^https://www\.valgogpolitikk\.no',base,m[0]):m[1] for m in re.findall(r'<loc>(.*?)</loc>(?:\s*<lastmod>(.*?)</lastmod>)?',sm)}
print("sitemap:",len(urls),"fullfort i kartet:",any("fullfort" in u for u in urls))
feil=0
for u in urls+[base+"/grunnkurset-fullfort",base+"/trappa",base+"/statsbudsjett/partiene/avtalen/mdg",base+"/statsbudsjett/partiene",base+"/statsbudsjett/partiene/budsjettomat",base+"/statsbudsjett/partiene/lonnsmottaker",base+"/statsbudsjett/partiene/sv",base+"/statsbudsjett",base+"/kilder",base+"/tema/skatt"]:
    h=subprocess.run(["curl","-sS","-m","30",*proxy,u],capture_output=True,text=True).stdout
    g=lambda p:html.unescape((re.search(p,h,re.S) or [None,''])[1] or '')
    title=g(r'<title>(.*?)</title>'); ogt=g(r'<meta property="og:title" content="(.*?)"'); ogd=g(r'<meta property="og:description" content="(.*?)"')
    desc=g(r'<meta name="description" content="(.*?)"'); can=g(r'<link rel="canonical" href="(.*?)"'); ogu=g(r'<meta property="og:url" content="(.*?)"')
    img=g(r'<meta property="og:image" content="(.*?)"'); typ=g(r'<meta property="og:type" content="(.*?)"'); tw=g(r'<meta name="twitter:title" content="(.*?)"')
    rob=g(r'<meta name="robots" content="(.*?)"'); pub=g(r'<meta property="article:published_time" content="(.*?)"')
    ld=[json.loads(x) for x in re.findall(r'<script type="application/ld\+json">(.*?)</script>',h,re.S)]
    sti=u[len(base):] or "/"
    ok = title.startswith(ogt) and ogt and (ogd==desc) and can.rstrip('/')==("https://www.valgogpolitikk.no"+(sti if sti!="/" else "")).rstrip('/') and img and tw==ogt
    if sti=="/": ok = bool(can and img)
    if not ok: feil+=1
    print("\n",("OK  " if ok else "FEIL"),sti,"| robots:",rob or "-")
    print("   og:title:",ogt,"| type:",typ,pub)
    print("   canonical:",can,"| og:url:",ogu,"| img:",img[:70])
    print("   ld:",[d.get("@type") for d in ld], [ [e["name"] for e in d["itemListElement"]] for d in ld if d.get("@type")=="BreadcrumbList"], [d.get("datePublished") for d in ld if d.get("@type")=="Article"])
    synlig=re.findall(r'(Sist oppdatert\s*(?:<!-- -->)?\s*<time dateTime="([^"]*)">(.*?)</time>)',h)
    endret=[d.get("dateModified") for d in ld if d.get("@type")=="Article"]
    # Datoen som står synlig på siden, skal være den samme som i de strukturerte dataene og i nettstedskartet.
    if synlig and (endret!=[synlig[0][1]] or kart.get(u)!=synlig[0][1]): feil+=1; print("   FEIL: datoene er ulike")
    print("   sist oppdatert:",[s[2] for s in synlig],"| dateModified:",endret,"| nettstedskartet:",kart.get(u))
    print("   time:",re.findall(r'<time[^>]*>.*?</time>',h)[:1])
print("\nFEIL:",feil)
