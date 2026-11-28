import Link from "next/link";
import Image from "next/image";
import { ArrowDown, ArrowRight, Download, Mail } from "lucide-react";

import { GitHubIcon, LinkedInIcon } from "@/components/ui/social-icons";

const skills = ["React.js", "Node.js", "PostgreSQL", "Tailwind CSS", "Docker"];

export function Hero() {
  return (
    <section
      id="home"
      className="section-padding relative scroll-mt-20 overflow-hidden"
    >
      {/* Background grid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-70
        [background-image:linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)]
        [background-size:64px_64px]
        [mask-image:linear-gradient(to_bottom,black,transparent_92%)]"
      />

      {/* Background glow */}
      <div className="absolute left-[6%] top-24 h-24 w-24 rounded-full bg-accent/10 blur-3xl" />
      <div className="absolute right-[8%] top-32 h-32 w-32 rounded-full bg-accent/10 blur-3xl" />

      <div className="site-container relative">
        {/* TWO COLUMN LAYOUT */}
        <div className="grid items-center gap-19 lg:grid-cols-2">
          {/* ================================= */}
          {/* DIV 1 — LEFT: HERO INTRODUCTION   */}
          {/* ================================= */}

          <div className="relative z-10 text-center lg:text-left">
            {/* Welcome badge */}
            <div
              className="inline-flex items-center gap-2
              rounded-full border border-border
              bg-surface px-4 py-2 text-sm shadow-sm"
            >
              <span className="h-2.5 w-2.5 rounded-full bg-accent" />

              <span className="text-muted">Welcome to my portfolio</span>
            </div>

            {/* Name */}
            <div className="relative mt-8">
              <p
                className="relative inline-block
                whitespace-nowrap text-[clamp(2.5rem,6vw,5.5rem)]
                font-black leading-none
                tracking-[0.04em]"
              >
                <span className="text-foreground">IBRA</span>{" "}
                <span className="relative text-accent">
                  HASSAN
                  {/* Blueprint hatch texture */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0
                    opacity-30
                    [background-image:repeating-linear-gradient(125deg,transparent_0px,transparent_3px,var(--foreground)_3.5px,transparent_4px)]
                    [background-clip:text]
                    [-webkit-background-clip:text]
                    [-webkit-text-fill-color:transparent]"
                  >
                    HASSAN
                  </span>
                </span>
              </p>

              {/* Construction line */}
              <div
                aria-hidden="true"
                className="absolute left-0 right-0 top-1/2
                -z-10 hidden h-px bg-accent/20 lg:block"
              />
            </div>

            {/* Professional title */}
            <h1
              className="mt-6 text-3xl font-bold
              tracking-tight sm:text-4xl xl:text-5xl"
            >
              Full-Stack Software
              <span className="text-accent"> Engineer</span>
            </h1>

            {/* Description */}
            <p
              className="mx-auto mt-5 max-w-2xl
              text-base leading-8 text-muted
              sm:text-lg lg:mx-0"
            >
              I build modern web applications with clean code, great user
              experience, and scalable solutions.
            </p>

            {/* Action buttons */}
            <div
              className="mt-7 flex flex-wrap
              justify-center gap-4 lg:justify-start"
            >
              <Link
                href="#projects"
                className="group inline-flex items-center gap-2
                rounded-xl bg-accent px-6 py-3.5
                text-sm font-semibold text-primary-foreground
                transition-all hover:-translate-y-1
                hover:bg-accent-hover"
              >
                View Projects
                <ArrowRight
                  size={17}
                  className="transition-transform
                  group-hover:translate-x-1"
                />
              </Link>

              <Link
                href="#contact"
                className="inline-flex items-center gap-2
                rounded-xl border border-border
                bg-surface px-6 py-3.5
                text-sm font-semibold
                transition-colors
                hover:bg-surface-secondary"
              >
                Contact Me
                <Mail size={17} />
              </Link>
            </div>

            {/* Social links + CV */}
            <div
              className="mt-6 flex items-center
              justify-center gap-5 lg:justify-start"
            >
              <a
                href="https://github.com/ibrozdev"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="text-muted transition-colors
                hover:text-accent"
              >
                <GitHubIcon width={21} height={21} />
              </a>

              <a
                href="https://www.linkedin.com/in/ibrahim-hassan23"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="text-muted transition-colors
                hover:text-accent"
              >
                <LinkedInIcon width={21} height={21} />
              </a>

              <span className="h-5 w-px bg-border" />

              <a
                href="/resume/cv.pdf"
                download="Ibrahim_Hassan_Ahmed_CV.pdf"
                className="inline-flex items-center gap-2
                text-sm font-medium text-muted
                transition-colors hover:text-accent"
              >
                <Download size={17} />
                Download CV
              </a>
            </div>
          </div>

          {/* ================================= */}
          {/* DIV 2 — RIGHT: THREE VISUAL CARDS */}
          {/* ================================= */}

          <div
            className=" relative mx-auto mt-10 flex h-[390px] w-full max-w-2xl
            h-[390px] w-full max-w-2xl
            sm:h-[440px] lg:mt-0"
          >
            {/* Card 1 — Profile */}
            <div
              className="absolute bottom-0 left-0 z-20
              w-[38%] -rotate-6 overflow-hidden
              rounded-3xl border border-accent/50
              bg-surface shadow-2xl
              transition-transform duration-500
              hover:-rotate-2"
            >
              <div className="relative h-44 sm:h-56">
                <Image
                  src="/ibra-profile.jpg"
                  alt="Ibra Loyza"
                  fill
                  sizes="(max-width: 640px) 38vw, 300px"
                  className="object-cover object-center"
                  priority
                />
              </div>

              <div
                className="flex items-center gap-2
                border-t border-border px-3 py-3
                sm:gap-3 sm:px-4 sm:py-4"
              >
                <span
                  className="flex h-9 w-9 shrink-0
                  items-center justify-center
                  rounded-full bg-accent
                  text-sm font-bold
                  text-primary-foreground sm:h-11 sm:w-11"
                >
                  {"</>"}
                </span>

                <div className="min-w-0 text-left">
                  <p className="truncate text-sm font-semibold sm:text-base">
                    Ibra Loyza
                  </p>

                  <p className="text-[10px] text-muted sm:text-xs">
                    Full-Stack Developer
                  </p>
                </div>
              </div>
            </div>

            {/* Card 2 — Code editor */}
            <div
              className="absolute bottom-12 left-[28%] z-30
              w-[60%] overflow-hidden rounded-3xl
              border border-accent/40
              bg-[#111827] shadow-2xl
              transition-transform duration-500
              hover:-translate-y-1"
            >
              {/* Editor header */}
              <div
                className="flex items-center gap-1.5
                border-b border-white/10 px-3 py-3 sm:px-4"
              >
                <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />

                <span className="ml-2 text-[11px] text-slate-400">
                  server.ts
                </span>
              </div>

              {/* Code */}
              <pre
                className="overflow-x-auto p-3
                text-[10px] leading-6 text-slate-300
                sm:p-4 sm:text-xs lg:text-sm"
              >
                <code>
                  <span className="text-[#c792ea]">import</span>{" "}
                  <span className="text-slate-100">{"{ app }"}</span>{" "}
                  <span className="text-[#c792ea]">from</span>{" "}
                  <span className="text-[#c3e88d]">&quot;express&quot;</span>
                  {"\n"}
                  <span className="text-slate-100">app</span>.
                  <span className="text-[#82aaff]">get</span>
                  <span className="text-slate-100">(</span>
                  <span className="text-[#c3e88d]">
                    &quot;/api/skills&quot;
                  </span>
                  <span className="text-slate-100">
                    , (req, res) =&gt; {"{"}
                  </span>
                  {"\n"}
                  {"  "}
                  <span className="text-slate-100">res</span>.
                  <span className="text-[#82aaff]">json</span>
                  <span className="text-slate-100">({"{"} role: </span>
                  <span className="text-[#c3e88d]">&quot;Full-Stack&quot;</span>
                  <span className="text-slate-100">{"})"}</span>
                  {"\n"}
                  <span className="text-slate-100">{"})"}</span>
                </code>
              </pre>
            </div>

            {/* Card 3 — Expertise */}
            <div
              className="absolute bottom-8 right-0 z-40
              w-[27%] rotate-3 rounded-3xl
              border border-accent/50
              bg-surface p-3 shadow-2xl
              transition-transform duration-500
              hover:rotate-1 sm:p-5"
            >
              <h2 className="mb-4 text-sm font-bold sm:text-lg">
                My Expertise
              </h2>

              <div className="space-y-3 text-[10px] sm:text-xs">
                {skills.map((skill) => (
                  <div key={skill} className="flex items-center gap-2">
                    <span
                      className="h-2 w-2 shrink-0
                      rounded-full bg-accent"
                    />

                    <span className="truncate">{skill}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="mt-10 flex justify-center">
          <a
            href="#about"
            aria-label="Scroll to about section"
            className="text-muted transition-colors
            hover:text-accent"
          >
            <ArrowDown size={22} />
          </a>
        </div>
      </div>
    </section>
  );
}
