import Arrow from "@/components/Arrow";
import BackLink from "@/components/BackLink";
import Link from "next/link";

export const metadata = { title: "Contact · Alex Benson" };

export default function ContactPage() {
  return (
    <main className="directory">
      <BackLink />
      <h1>Get in touch<span>.</span></h1>
      <div className="contact-columns">
        <section>
          <div className="eyebrow">Open to work · Chicago, IL</div>
          <h2>Open to relocation worldwide</h2>
          <p>I’m looking for electrical engineering roles in embedded systems, controls or RF. I love leading technical teams and working directly with clients.</p>
          <p>I’m finishing my M.S. in Electrical Engineering at Colorado State University and expect to graduate in May 2027. I speak English and French, and I’m learning Chinese.</p>
          <a className="action" href="mailto:alexander.benson@me.com">Email me <Arrow /></a>
        </section>
        <section>
          <div className="eyebrow">Contact &amp; profiles</div>
          <div className="directory-links">
            <a href="mailto:alexander.benson@me.com">alexander.benson@me.com <Arrow /></a>
            <a href="mailto:asbenson@colostate.edu">asbenson@colostate.edu <Arrow /></a>
            <a href="https://www.linkedin.com/in/alex-benson-c2226">LinkedIn <Arrow /></a>
            <a href="https://github.com/bens-on">GitHub <Arrow /></a>
            <Link href="/resume">Résumé <Arrow /></Link>
          </div>
        </section>
      </div>
    </main>
  );
}
