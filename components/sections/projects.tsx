
import Link from "next/link";
import {
  ArrowUpRight,
  FolderCode,
} from "lucide-react";

const projects = [
  {
    number: "01",
    name: "SmartAid",
    category: "Humanitarian Technology",
    description:
      "A web-based digital voucher management system designed to improve transparency and accountability in humanitarian aid distribution in Somalia.",
    technologies: [
      "React",
      "Flutter",
      "Node.js",
      "Express",
      "PostgreSQL",
    ],
    featured: true,
  },
  {
    number: "02",
    name: "Freelance & Job Marketplace",
    category: "Marketplace Platform",
    description:
      "A platform concept connecting clients and freelancers through job listings, proposals, contracts, and structured workflows.",
    technologies: [
      "Node.js",
      "Express",
      "MongoDB",
      "JWT",
    ],
    featured: false,
  },
  {
    number: "03",
    name: "Hotel Management System",
    category: "Management Software",
    description:
      "A backend application for managing hotel users, room information, and booking operations.",
    technologies: [
      "Node.js",
      "Express",
      "MongoDB",
    ],
    featured: false,
  },
];

export function Projects() {
  return (
    <section
      id="projects"
      className="section-padding scroll-mt-20 border-y border-border bg-surface-secondary"
    >
      <div className="site-container">

        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-accent">
              Selected Work
            </p>

            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
              Featured Projects
            </h2>

            <p className="mt-4 max-w-xl leading-7 text-muted">
              A selection of software projects demonstrating
              my experience in application development and
              problem-solving.
            </p>
          </div>

          <span className="text-sm text-muted">
            03 Selected Projects
          </span>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">

          {projects.map((project) => (
            <article
              key={project.number}
              className={`group flex flex-col rounded-2xl border border-border bg-surface p-5 transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 ${
                project.featured
                  ? "lg:col-span-2 lg:grid lg:grid-cols-[minmax(0,1.65fr)_minmax(280px,.75fr)] lg:items-stretch lg:gap-8"
                  : ""
              }`}
            >
              <div
                className={`flex h-48 items-center justify-center rounded-xl bg-primary text-primary-foreground ${
                  project.featured ? "lg:h-[360px]" : ""
                }`}
              >
                <div className="max-w-sm text-center">
                  <FolderCode
                    size={44}
                    className="mx-auto text-accent"
                  />
                  <p className="mt-4 text-xs font-medium uppercase tracking-[0.18em] opacity-70">
                    {project.category}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-1 flex-col lg:mt-0">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-widest text-accent">
                    PROJECT {project.number}
                  </span>
                  {!project.featured && (
                    <ArrowUpRight
                      size={20}
                      className="text-muted transition-colors group-hover:text-accent"
                    />
                  )}
                </div>

                <h3 className={`mt-5 font-bold ${project.featured ? "text-3xl" : "text-xl"}`}>
                  {project.name}
                </h3>

                <p className="mt-4 text-sm leading-7 text-muted">
                  {project.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-border bg-surface-secondary px-3 py-1.5 text-xs font-medium text-muted"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {project.featured && (
                  <Link
                    href="/projects/smartaid"
                    className="mt-auto inline-flex w-fit items-center gap-2 border-b border-accent pb-1 pt-8 text-sm font-semibold text-accent"
                  >
                    View Case Study
                    <ArrowUpRight size={16} />
                  </Link>
                )}
              </div>
            </article>
          ))}

        </div>
      </div>
    </section>
  );
}
