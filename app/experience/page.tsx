import Arrow from "@/components/Arrow";
import BackLink from "@/components/BackLink";
import type { Experience } from "@/components/ExperienceCard";
import Link from "next/link";

const experiences: (Experience & { href: string })[] = [
  {
    title: "Bureau of Reclamation, DOI",
    company: "Electrical Engineering Intern",
    duration: "May 2026 – Present",
    description:
      "I’m designing a frequency analyzer. In summer 2026, I worked on a digital excitation system controller for hydropower plants.",
    skills: ["QNX RTOS", "Driver Development", "HMI", "DAQ"],
    imageSrc: "/projects/BOR-main.jpeg",
    href: "/experience/bor",
    current: true,
  },
  {
    title: "Colorado State University",
    company: "Graduate Teaching Assistant",
    duration: "Aug 2026 – Present",
    description:
      "I work 25 hours a week leading three ECE 205 Analog Circuits lab sections, holding office hours and helping students troubleshoot circuits.",
    skills: ["Analog Circuits", "Lab Instruction", "Teaching"],
    imageSrc: "/projects/CSU-main.jpeg",
    href: "/experience/csu-gta",
    current: true,
  },
  {
    title: "FIRST RF",
    company: "Embedded Systems Engineering Intern",
    duration: "May 2025 – Aug 2025",
    description:
      "I designed RF boards, wrote embedded drivers and automated component testing. I signed a nondisclosure agreement (NDA), so I keep project details general.",
    skills: ["Zephyr RTOS", "Altium", "Phased Arrays", "RF Validation"],
    imageSrc: "/projects/FRF-main.jpeg",
    imageContain: true,
    href: "/experience/first-rf",
  },
  {
    title: "Bureau of Reclamation, DOI",
    company: "Electrical Engineering Intern",
    duration: "May 2024 – Feb 2025",
    description:
      "WECC/NERC governor compliance testing, field transducer design, QNX DAC drivers with Simulink injection, and STM32 SPI for ±10V 3-phase measurement.",
    skills: ["QNX RTOS", "STM32", "C/C++", "Power Systems"],
    imageSrc: "/projects/BOR-main.jpeg",
    href: "/experience/bor-2024",
  },
  {
    title: "Colorado State University",
    company: "Learning Assistant",
    duration: "Aug 2023 – May 2024",
    description:
      "Supported digital logic lab instruction, grading, and tutoring on combinational and sequential design.",
    skills: ["Digital Logic", "Tutoring", "Quartus Prime"],
    imageSrc: "/projects/CSU-main.jpeg",
    href: "/experience/csu-la",
  },
  {
    title: "Woodward",
    company: "Electrical Test Engineering Intern",
    duration: "May 2023 – Aug 2023",
    description:
      "Tested aerospace DAQ hardware, designed a response-test module for space hardware, and built a Python analysis tool that replaced NI DIAdem workflows.",
    skills: ["DAQ", "Python", "Test Engineering", "Aerospace"],
    imageSrc: "/projects/WWD-main.png",
    href: "/experience/woodward",
  },
  {
    title: "Colorado State University",
    company: "Research Assistant – ECSyD Lab",
    duration: "Dec 2022 – May 2023",
    description:
      "Researched photonic integrated circuits; Python automation reduced chip measurement times by up to 90% via selective measurement.",
    skills: ["Python", "klayout", "Photonics"],
    imageSrc: "/projects/CSU-main.jpeg",
    href: "/experience/csu-research",
  },
];

export const metadata = { title: "Experience · Alex Benson" };

export default function ExperiencePage() {
  return (
    <main className="directory">
      <BackLink />
      <h1>Experience<span>.</span></h1>
      <p className="lead">From testing aerospace hardware to writing real-time firmware for hydropower plants.</p>
      <div className="role-list">
        {experiences.map(role => (
          <Link key={role.href} href={role.href} className="role">
            <div className="eyebrow">{role.duration}</div>
            <div>
              <h2>{role.company}</h2>
              <strong>{role.title}</strong>
              <p>{role.description}</p>
            </div>
            <span aria-hidden><Arrow /></span>
          </Link>
        ))}
      </div>
    </main>
  );
}
