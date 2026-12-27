import BackLink from "@/components/BackLink";
import ResultChart from "@/components/ResultChart";

export const metadata = { title: "Applied AI for Power and Energy · Alex Benson" };

export default function PowerEnergyPage() {
  return (
    <main className="case-study">
      <BackLink href="/masters" />
      <div className="course-intro">
        <div className="eyebrow">ECE 480A9 · Fall 2026 · Colorado State University</div>
        <h1>Applied AI for Power and Energy</h1>
        <h2>How much solar energy does voltage control cost?</h2>
        <p>I tested whether learned controllers could keep a neighborhood feeder within its voltage and transformer limits while giving up less solar generation.</p>
      </div>
      <section>
        <h3>Twelve homes on one transformer</h3>
        <p>I adapted an OpenDSS feeder model to monitor line-to-line voltage. Each house had an 8.4 kVA solar inverter. I tested a voltage band of 0.95–1.05 per unit and a transformer rating of 75 kVA.</p>
        <p>I generated 24 synthetic days at half-hour intervals. I trained three policies with different random seeds, used validation data to select controller settings and held back eight days for the final comparison.</p>
      </section>
      <ResultChart caption="Solar energy curtailed · 192 simulated test hours" unit="kWh"
        rows={[["Tuned local control", 99.75], ["Learned control · seed 470", 228.12]]} />
      <section>
        <h3>The cost of meeting both limits</h3>
        <p>All three learned policies prevented voltage violations. Only one also avoided transformer overloads. It curtailed 128.37 kWh more than the tuned local controller, which exceeded the voltage limit for 1.5 hours by at most 0.0002465 per unit.</p>
        <p>That tradeoff gave me no clear reason to prefer learned control across the board. I tested one feeder with synthetic profiles, and the model omitted inverter dynamics and transformer aging.</p>
      </section>
    </main>
  );
}
