// Strukturerte data til søkemotorene (JSON-LD). Vises ikke på siden.
// Innholdet lages i src/lib/seo.ts.

export default function StrukturerteData({ data }: { data: object | object[] }) {
  const liste = Array.isArray(data) ? data : [data];
  return (
    <>
      {liste.map((d, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(d).replace(/</g, "\\u003c") }} />
      ))}
    </>
  );
}
