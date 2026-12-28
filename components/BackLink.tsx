import Arrow from "@/components/Arrow";
import Link from "next/link";

const destinations = {
  "/": "Home",
  "/masters": "Coursework",
  "/experience": "Experience",
  "/#projects": "Projects",
};

export default function BackLink({ href = "/" }: { href?: keyof typeof destinations }) {
  return <Link className="section-link" href={href}><Arrow direction="left" /> {destinations[href]}</Link>;
}
