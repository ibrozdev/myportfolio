
import {
  Code2,
  Server,
  Database,
  Layers3,
  ArrowUpRight,
} from "lucide-react";

const services = [
  {
    number: "01",
    title: "Web Application Development",
    description:
      "Building responsive, modern web applications with clear user interfaces and maintainable code.",
    icon: Code2,
  },
  {
    number: "02",
    title: "Backend & API Development",
    description:
      "Developing REST APIs, application logic, authentication, and integrations for web applications.",
    icon: Server,
  },
  {
    number: "03",
    title: "Database Design",
    description:
      "Structuring and managing application data using relational and document-based databases.",
    icon: Database,
  },
  {
    number: "04",
    title: "Full-Stack Development",
    description:
      "Connecting frontend interfaces, backend services, and databases into complete software solutions.",
    icon: Layers3,
  },
];

export function Services() {
  return (
    <section
      id="services"
      className="site-container section-padding scroll-mt-20"
    >
      <div className="max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-widest text-accent">
          What I Do
        </p>

        <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
          Software Development Services
        </h2>

        <p className="mt-5 leading-8 text-muted">
          I help turn ideas and business requirements into
          practical digital solutions through thoughtful
          software engineering and full-stack development.
        </p>
      </div>

      <div className="mt-12 grid gap-5 sm:grid-cols-2">
        {services.map((service) => {
          const Icon = service.icon;

          return (
            <article
              key={service.number}
              className="group rounded-2xl border border-border bg-surface p-7 transition-all hover:-translate-y-1 hover:border-accent/50"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-accent">
                  {service.number}
                </span>

                <Icon
                  size={24}
                  className="text-accent"
                />
              </div>

              <h3 className="mt-6 text-xl font-semibold">
                {service.title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-muted">
                {service.description}
              </p>

              <a
                href="#contact"
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-accent"
              >
                Discuss a project
                <ArrowUpRight size={16} />
              </a>
            </article>
          );
        })}
      </div>
    </section>
  );
}
