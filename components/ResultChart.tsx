type Measurement = [label: string, value: number];

export default function ResultChart({ caption, unit, rows }: {
  caption: string;
  unit: string;
  rows: Measurement[];
}) {
  const maximum = Math.max(...rows.map(([, value]) => value));
  return (
    <figure className="results">
      <figcaption className="eyebrow">{caption}</figcaption>
      {rows.map(([label, value]) => (
        <div key={label}>
          <div className="flex justify-between gap-4">
            <span>{label}</span>
            <strong className="tabular-nums whitespace-nowrap">{value} {unit}</strong>
          </div>
          <div className="result-track" aria-hidden>
            <div style={{ width: (100 * value / maximum) + "%" }} />
          </div>
        </div>
      ))}
    </figure>
  );
}
