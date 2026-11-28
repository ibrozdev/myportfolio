
import { Code2, Lightbulb, Layers3 } from "lucide-react";

const strengths = [
  {
    icon: Code2,
    title: "Software Development",
    description:
      "Building responsive applications and maintainable software using modern development technologies.",
  },
  {
    icon: Layers3,
    title: "System Architecture",
    description:
      "Designing structured applications, REST APIs, databases, and secure application workflows.",
  },
  {
    icon: Lightbulb,
    title: "Problem Solving",
    description:
      "Understanding real-world challenges and translating them into practical digital solutions.",
  },
];

export function About() {
  return (
    <section
      id="about"
      className="section-padding scroll-mt-20 border-y border-border bg-surface-secondary"
    >
      <div className="site-container">

        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-accent">
            About Me
          </p>

          <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
            More Than Writing Code.
            <span className="text-accent"> Building Solutions.</span>
          </h2>

          <p className="mt-6 leading-8 text-muted">
            I&apos;m a Full-Stack Software Engineer with an
            Information Technology background and a passion
            for building useful digital products.
          </p>

          <p className="mt-4 leading-8 text-muted">
            My work involves frontend development, backend
            engineering, database management, and application
            architecture. I enjoy taking ideas from concept
            to implementation and creating solutions that
            address real business and social challenges.
          </p>

          <p className="mt-4 leading-8 text-muted">
            One of my major projects is SmartAid, a web-based
            digital voucher management system designed to
            improve transparency and accountability in
            humanitarian aid distribution in Somalia.
          </p>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {strengths.map((item) => {
            const Icon = item.icon;

            return (
              <article
                key={item.title}
                className="rounded-card border border-border bg-surface p-6"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent">
                  <Icon size={23} />
                </div>

                <h3 className="mt-5 text-lg font-semibold">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-muted">
                  {item.description}
                </p>
              </article>
            );
          })}
        </div>

      </div>
    </section>
  );
}
