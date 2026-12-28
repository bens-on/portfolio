import Arrow from "@/components/Arrow";
import Link from "next/link";
import ThemeToggle from "./ThemeToggle";

export default function Header() {
  return (
    <header className="masthead">
      <Link href="/" className="wordmark"><i aria-hidden>{"///"}</i>benson.engineer</Link>
      <nav aria-label="Main">
        <Link href="/#work">Work</Link>
        <Link href="/experience">Experience</Link>
        <Link href="/masters">Coursework</Link>
        <Link href="/about">About</Link>
        <Link href="/contact">Contact</Link>
        <Link href="/resume">Résumé <Arrow /></Link>
      </nav>
      <ThemeToggle />
    </header>
  );
}
