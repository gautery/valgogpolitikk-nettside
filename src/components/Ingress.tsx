// Ingress som kan ha flere avsnitt. Hvert linjeskift i Pages CMS (Enter én eller to ganger) gir et nytt avsnitt.
// Uten dette ble hele ingressen ett avsnitt, fordi nettlesere slår sammen linjeskift i vanlig tekst.
export default function Ingress({ tekst, klasse }: { tekst?: string; klasse: string }) {
  const deler = (tekst ?? "")
    .split(/\n+/)
    .map((a) => a.replace(/\s+/g, " ").trim())
    .filter(Boolean);
  if (deler.length === 0) return null;
  if (deler.length === 1) return <p className={klasse}>{deler[0]}</p>;
  return (
    <div className={`${klasse} space-y-4`}>
      {deler.map((a, i) => (
        <p key={i}>{a}</p>
      ))}
    </div>
  );
}
