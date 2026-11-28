
import {
  Monitor,
  Server,
  Database,
  Wrench,
} from "lucide-react";

const skillGroups = [
  {
    title: "Frontend Development",
    icon: Monitor,
    skills: [
      "React",
      "Next.js",
      "JavaScript",
      "TypeScript",
      "Tailwind CSS",
      "HTML & CSS",
    ],
  },
  {
    title: "Backend Development",
    icon: Server,
    skills: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "JWT Authentication",
      "RBAC",
    ],
  },
  {
    title: "Database Management",
    icon: Database,
    skills: [
      "PostgreSQL",
      "MongoDB",
      "Prisma",
      "Mongoose",
    ],
  },
  {
    title: "Tools & Development",
    icon: Wrench,
    skills: [
      "Git & GitHub",
      "Postman",
      "Docker",
      "VS Code",
      "Figma",
    ],
  },
];

export function Skills() {
  return (
    <section
      id="skills"
      className="site-container section-padding scroll-mt-20"
    >
      <div className="max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-widest text-accent">
          Technical Expertise
        </p>

        <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
          Technologies I Work With
        </h2>

        <p className="mt-5 leading-8 text-muted">
          My technical toolkit covers the different layers
          involved in designing, developing, and maintaining
          modern software applications.
        </p>
      </div>

      <div className="mt-12 grid gap-5 sm:grid-cols-2">
        {skillGroups.map((group) => {
          const Icon = group.icon;

          return (
            <article
              key={group.title}
              className="rounded-card border border-border bg-surface p-6"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 text-accent">
                  <Icon size={22} />
                </div>

                <h3 className="font-semibold">
                  {group.title}
                </h3>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border border-border bg-surface-secondary px-3 py-2 text-xs font-medium text-muted"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
