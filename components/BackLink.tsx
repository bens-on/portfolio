import Link from "next/link";

const destinations = {
  "/": "Home",
  "/masters": "Coursework",
  "/experience": "Experience",
  "/#projects": "Projects",
};

export default function BackLink({ href = "/" }: { href?: keyof typeof destinations }) {
  return <Link className="section-link" href={href}>← {destinations[href]}</Link>;
}
