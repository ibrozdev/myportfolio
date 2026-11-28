
import {
  GraduationCap,
  Code2,
  BookOpen,
  CheckCircle2,
} from "lucide-react";

const experienceItems = [
  {
    period: "Graduation Project",
    title: "SmartAid — Full-Stack Development",
    organization: "Academic Software Engineering Project",
    description:
      "Designed and developed a digital voucher management system to support humanitarian aid distribution in Somalia.",
    details: [
      "Worked across web, mobile, backend, and database components.",
      "Implemented role-based application workflows.",
      "Designed a relational database and REST API architecture.",
      "Focused on traceability and accountability in voucher redemption.",
    ],
    icon: Code2,
  },
  {
    period: "Software Development",
    title: "Full-Stack Application Development",
    organization: "Independent & Practice Projects",
    description:
      "Developed and explored application concepts involving frontend interfaces, backend services, authentication, and database operations.",
    details: [
      "Built backend APIs using Node.js and Express.",
      "Worked with MongoDB and PostgreSQL.",
      "Practiced authentication and role-based access control.",
      "Developed project workflows for marketplace and hotel systems.",
    ],
    icon: BookOpen,
  },
];

export function Experience() {
  return (
    <section
      id="experience"
      className="section-padding scroll-mt-20 border-y border-border bg-surface-secondary"
    >
      <div className="site-container">

        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-accent">
            Background
          </p>

          <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
            Education & Engineering Experience
          </h2>

          <p className="mt-5 leading-8 text-muted">
            My background combines academic study with
            practical software development projects.
            I focus on building applications that solve
            real problems and developing my engineering
            skills through implementation.
          </p>
        </div>

        {/* EDUCATION */}

        <article className="mt-12 rounded-2xl border border-border bg-surface p-7 sm:p-9">

          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
              <GraduationCap size={24} />
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-accent">
                Education
              </p>

              <h3 className="mt-2 text-xl font-bold">
                Information Technology
              </h3>

              <p className="mt-2 text-sm text-muted">
                University Education
              </p>

              <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-success/10 px-3 py-1.5 text-xs font-medium text-success">
                <CheckCircle2 size={14} />
                B.SC . in Computer  Application
              </div>

            </div>
          </div>

        </article>

        {/* EXPERIENCE TIMELINE */}

        <div className="mt-12">
          <h3 className="text-xl font-bold">
            Selected Engineering Experience
          </h3>

          <div className="mt-8 space-y-6">

            {experienceItems.map((item) => {
              const Icon = item.icon;

              return (
                <article
                  key={item.title}
                  className="rounded-2xl border border-border bg-surface p-7 sm:p-9"
                >
                  <div className="flex flex-col gap-5 sm:flex-row">

                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
                      <Icon size={23} />
                    </div>

                    <div className="flex-1">

                      <p className="text-xs font-semibold uppercase tracking-widest text-accent">
                        {item.period}
                      </p>

                      <h4 className="mt-2 text-xl font-bold">
                        {item.title}
                      </h4>

                      <p className="mt-2 text-sm text-muted">
                        {item.organization}
                      </p>

                      <p className="mt-4 leading-7 text-muted">
                        {item.description}
                      </p>

                      <ul className="mt-5 space-y-3">
                        {item.details.map((detail) => (
                          <li
                            key={detail}
                            className="flex items-start gap-3 text-sm leading-6 text-muted"
                          >
                            <CheckCircle2
                              size={16}
                              className="mt-1 shrink-0 text-accent"
                            />
                            {detail}
                          </li>
                        ))}
                      </ul>

                    </div>
                  </div>
                </article>
              );
            })}

          </div>
        </div>

      </div>
    </section>
  );
}
