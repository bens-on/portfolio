import BackLink from "@/components/BackLink";
import ResultChart from "@/components/ResultChart";

export const metadata = { title: "Nonlinear Control Systems · Alex Benson" };

export default function NonlinearControlPage() {
  return (
    <main className="case-study">
      <BackLink href="/masters" />
      <div className="course-intro">
        <div className="eyebrow">ECE 611 · Fall 2026 · Colorado State University</div>
        <h1>Nonlinear Control Systems</h1>
        <h2>Magnetic suspension and DC motor control</h2>
        <p>I compared local linearization with feedback linearization in simulation. Varying the ball mass and rotor inertia showed where each controller’s assumptions mattered.</p>
      </div>
      <section>
        <h3>Checking the simulation against the math</h3>
        <p>In my first project I simulated five scalar equations and two systems with two states in Simulink. I varied the initial conditions and checked the trajectories against analytical solutions. In one case, a solver stopping early was evidence of a solution diverging in finite time.</p>
      </section>
      <section>
        <h3>Holding a ball in midair</h3>
        <p>In the second project, both controllers stabilized a magnetic suspension at a nominal 50 mm gap. Feedback linearization tracked a sinusoidal reference with a peak error of 0.456 mm. Changing the ball mass left a steady offset with either design.</p>
      </section>
      <ResultChart caption="Simulated DC motor settling time · 100 rad/s step" unit="s"
        rows={[["Without integral feedback", 0.631], ["With integral feedback", 0.205]]} />
      <section>
        <h3>Where the motor hit its limit</h3>
        <p>With higher feedback gain, settling time stayed within 0.01 s of the 0.5 s target as rotor inertia varied by ±50%. When I asked for a 0.1 s response, the field current hit its 0.05 A limit. The motor settled in 0.1008 s, just outside the target.</p>
      </section>
    </main>
  );
}
