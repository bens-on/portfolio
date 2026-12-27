import BackLink from "@/components/BackLink";
import ExperienceCard from "@/components/ExperienceCard";
import ScrollAnimations from "@/components/ScrollAnimations";
import { coursesBySemester, spring2027 } from "@/data/masters";

export const metadata = { title: "Graduate coursework · Alex Benson" };

export default function MastersPage() {
  const semesters = coursesBySemester();

  return (
    <main className="directory">
      <BackLink />
      <h1>Graduate coursework<span>.</span></h1>
      <p className="lead">M.S. in Electrical Engineering · Colorado State University · Expected May 2027</p>
      <div className="space-y-10 sm:space-y-12">
        <section>
          <h2 className="font-header text-2xl font-semibold mb-4">Spring 2027</h2>
          <ul className="divide-y divide-[var(--glass-border)]">
            {spring2027.map(course => (
              <li key={course.code} className="py-3 sm:flex">
                <strong className="block w-36 shrink-0 font-mono text-[var(--accent-primary)]">{course.code}</strong>
                {course.title}
              </li>
            ))}
          </ul>
        </section>
        {semesters.map((semester) => (
          <section key={semester.term}>
            <h2 className="font-header text-xl sm:text-2xl font-semibold tracking-tight text-[var(--foreground)] mb-4 sm:mb-6">
              {semester.term}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {semester.courses.map((course, index) => (
                <ScrollAnimations key={course.title} delay={index * 80}>
                  <ExperienceCard {...course} />
                </ScrollAnimations>
              ))}
            </div>
          </section>
        ))}
      </div>

    </main>
  );
}
