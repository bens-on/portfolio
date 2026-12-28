import Arrow from "@/components/Arrow";
import Link from "next/link";
import ProjectDeck from "@/components/ProjectDeck";
import { spring2027 } from "@/data/masters";

export default function Home() {
  return (
    <main className="portfolio">
      <div className="intro">
        <div>
          <div className="tag">● Open to work &nbsp; / &nbsp; Chicago, IL</div>
          <h1>Alex<br /><span>Benson</span></h1>
          <h2>Electrical engineer</h2>
          <p>I design measurement systems, write firmware for hydropower controls and build flight hardware. I’m finishing my M.S. in Electrical Engineering at Colorado State University and expect to graduate in May 2027.</p>
          <p>I love leading technical teams. I especially enjoy working directly with clients to figure out what they need and what we should build together.</p>
          <div className="row">
            <span><em aria-hidden>EN</em> English</span>
            <span><em aria-hidden>FR</em> French</span>
            <span><em aria-hidden>中文</em> Chinese (learning)</span>
            <span>Open to relocation worldwide</span>
          </div>
          <div className="row">
            <a className="cta" href="mailto:alexander.benson@me.com">Get in touch <Arrow /></a>
            <a href="/resume.pdf">View résumé <Arrow /></a>
          </div>
        </div>
        <ProjectDeck />
      </div>
      <div className="overview">
        <section id="experience">
          <small className="tag">Current work</small>
          <h2>Engineering &amp; teaching</h2>
          <p>I’m designing a frequency analyzer at the U.S. Bureau of Reclamation. At Colorado State, I work 25 hours a week as a graduate teaching assistant, leading three analog circuits labs.</p>
          <Link href="/experience">All experience <Arrow /></Link>
        </section>
        <section id="masters">
          <small className="tag">Spring 2027</small>
          <h2>Graduate coursework</h2>
          <ul>
            {spring2027.filter(course => course.code !== "GRAD 570").map(course => (
              <li key={course.code}>{course.code} · {course.title}</li>
            ))}
          </ul>
          <Link href="/masters">All courses and semesters <Arrow /></Link>
        </section>
        <section id="projects">
          <small className="tag">Project archive</small>
          <h2>Flight &amp; automation</h2>
          <ul>
            <li><Link href="/projects/usli">NASA Student Launch payload <Arrow /></Link></li>
            <li><Link href="/projects/l1-certification">Level 1 high-power rocket <Arrow /></Link></li>
            <li><Link href="/projects/automated-greenhouse">Automated greenhouse <Arrow /></Link></li>
            <li><Link href="/projects/arduino-ecosystem">Arduino monitored ecosystem <Arrow /></Link></li>
          </ul>
        </section>
        <section>
          <small className="tag">Working together</small>
          <h2>From design to flight</h2>
          <p>Leading Colorado State’s nine-person payload team meant getting the electronics, software and mechanical systems to work together. I wrote my honors thesis on how we integrated and tested them.</p>
          <Link href="/projects/usli">See how we tested the payload <Arrow /></Link>
        </section>
      </div>
    </main>
  );
}
