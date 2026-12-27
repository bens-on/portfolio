import BackLink from "@/components/BackLink";
import ResultChart from "@/components/ResultChart";

export const metadata = { title: "Digital System Design · Alex Benson" };

export default function DigitalSystemDesignPage() {
  return (
    <main className="case-study">
      <BackLink href="/masters" />
      <div className="course-intro">
        <div className="eyebrow">ECE 451 / 450 · Fall 2026 · Colorado State University</div>
        <h1>Digital System Design</h1>
        <h2>A two-stage multiply-accumulate circuit in 180 nm CMOS</h2>
        <p>My first simulation showed a clean input clock, but every register read zero. I traced the clock through the distribution network and found that its amplitude dropped under load.</p>
      </div>
      <section>
        <h3>Following the data through the pipeline</h3>
        <p>I designed an 8-bit signed multiplier and a 16-bit accumulator in Cadence. I probed both clock phases before and after buffering, then checked each registered input against the combinational and registered products. That separated capture failures from arithmetic errors.</p>
        <p>I applied five operand pairs on consecutive cycles and timed the inputs in clock periods so I could repeat the test at nine frequencies. At 250 MHz the final product was −216. One cycle later the accumulator moved from −650 to −866, matching the expected hexadecimal value of 0xFC9E.</p>
      </section>
      <ResultChart caption="Simulated average supply power · 1.8 V" unit="mW"
        rows={[["150 MHz", 3.576], ["175 MHz", 4.168], ["200 MHz", 4.759], ["225 MHz", 5.359], ["250 MHz", 5.938]]} />
      <section>
        <h3>What the higher clock rate bought</h3>
        <p>Throughput rose 66.7% while average power rose 66.1% over the same five inputs. The faster design did more operations per second at nearly the same energy per cycle.</p>
      </section>
    </main>
  );
}
