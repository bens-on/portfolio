import Arrow from "@/components/Arrow";
import BackLink from "@/components/BackLink";

export const metadata = { title: "Résumé · Alex Benson" };

export default function ResumePage() {
  return (
    <main className="directory">
      <BackLink />
      <h1>Résumé<span>.</span></h1>
      <div className="resume-actions">
        <p>Alex Benson · Electrical engineer · M.S. expected May 2027</p>
        <a className="action" href="/resume.pdf" download="Alex-Benson-Resume.pdf">Download PDF <Arrow direction="down" /></a>
        <a href="/resume.pdf" target="_blank" rel="noopener noreferrer">Open PDF <Arrow /></a>
      </div>
      <iframe src="/resume.pdf#view=FitH" className="mt-8 w-full h-[82vh] rounded-xl" title="Alex Benson résumé" />
    </main>
  );
}
