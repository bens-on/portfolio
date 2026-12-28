import Image from "next/image";
import Link from "next/link";
import Arrow from "@/components/Arrow";
import TravelMap from "./TravelMap";
import styles from "./about.module.css";

export const metadata = {
  title: "About · Alex Benson",
  description: "Meet Alex Benson through music, travel, languages and the engineering teams he loves working with.",
};

export default function AboutPage() {
  return (
    <main className={styles.about}>
      <div className="eyebrow">About me · Alex Benson</div>
      <h1>Outside the <span>lab.</span></h1>
      <section className={styles.music}>
        <div>
          <p>My main instruments are piano and saxophone. I also play flute, trumpet, clarinet and guitar.</p>
          <p>One thing I love about playing with other people is how much of it comes down to listening. Sometimes you get the melody. Other times, the best thing you can do is give someone else room to play.</p>
        </div>
        <figure className={styles.portrait}>
          <Image src="/about/saxophone.webp" alt="Alex holding his saxophone" width={1280}
            height={1600} sizes="(max-width: 760px) 78vw, 34vw" priority />
          <div className={styles.keys} aria-hidden="true">
            {Array.from({ length: 14 }, (_, i) => (
              <i key={i} style={{ animationDelay: (i * 0.28) + "s" }} />
            ))}
          </div>
        </figure>
      </section>
      <section className={styles.team}>
        <div>
          <div className="eyebrow">Why I lead</div>
          <h2>I like the moment the pieces come together.</h2>
          <Image className={styles.teamPhoto} src="/projects/payload_team.jpg"
            alt="The nine members of Colorado State’s NASA Student Launch payload team"
            width={5184} height={3456} sizes="(max-width: 760px) 88vw, 42vw" />
        </div>
        <div>
          <p>On our NASA Student Launch team, nine of us worked on a payload that had to collect soil and measure its pH. A change to the drill could affect the power budget, the electronics and the sequence our firmware had to run.</p>
          <p>That’s why I like leading technical teams. I get to bring people with different expertise into the same conversation. My favorite part is hearing someone catch a problem I’d have missed, then figuring out together what we should test next.</p>
          <Link href="/projects/usli">Explore the payload project <Arrow /></Link>
        </div>
      </section>
      <TravelMap />
      <section className={styles.team}>
        <div>
          <div className="eyebrow">Languages</div>
          <h2>English, <span lang="fr">français</span> <br />and <span lang="zh">中文</span>.</h2>
          <figure className={styles.paris}>
            <Image src="/about/notre-dame.webp" width={960} height={1280}
              sizes="(max-width: 760px) 44vw, 21vw" alt="Notre-Dame Cathedral seen from Square Jean XXIII" />
            <Image src="/about/eiffel-tower.webp" width={960} height={1280}
              sizes="(max-width: 760px) 44vw, 21vw" alt="Looking up at the illuminated Eiffel Tower at night" />
            <figcaption className="eyebrow">Paris · June 2016</figcaption>
          </figure>
        </div>
        <div>
          <p>I started learning French before high school. Getting to use it in France was one of my favorite parts of the trip.</p>
          <p>I’m learning Chinese now. I love Chinese food and culture, and I want to get to know people in the language they speak. I’d love to be able to ask someone about a favorite dish and follow the conversation wherever it goes.</p>
          <Link href="/contact">Get in touch <Arrow /></Link>
        </div>
      </section>
    </main>
  );
}
