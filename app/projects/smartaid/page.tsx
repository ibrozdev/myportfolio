
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Layers3,
} from "lucide-react";

const technologies = [
  "React",
  "Vite",
  "Flutter",
  "Node.js",
  "Express.js",
  "PostgreSQL",
  "JWT",
  "WaafiPay / EVC Plus",
];

const features = [
  {
    title: "Digital Voucher Management",
    description:
      "Manage humanitarian assistance through digital vouchers and beneficiary balances.",
  },
  {
    title: "Beneficiary Registration",
    description:
      "Register beneficiaries with identifying information, phone numbers, and profile photos.",
  },
  {
    title: "Voucher Redemption",
    description:
      "Allow shop managers to find beneficiaries using a registered phone number or QR code and process voucher redemption.",
  },
  {
    title: "Role-Based Access",
    description:
      "Provide different access levels for administrators, NGO officers, donors, and shop managers.",
  },
  {
    title: "Transaction Records",
    description:
      "Maintain digital records of voucher transactions to support traceability and accountability.",
  },
];

export default function SmartAidPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">

      {/* PROJECT NAVIGATION */}

      <div className="site-container py-8">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-accent"
        >
          <ArrowLeft size={16} />
          Back to Projects
        </Link>
      </div>

      {/* HERO */}

      <section className="site-container pb-16">

        <div className="mb-5 flex flex-wrap gap-2">
          <span className="rounded-full bg-accent/10 px-3 py-1.5 text-xs font-semibold text-accent">
            Graduation Project
          </span>

          <span className="rounded-full border border-border px-3 py-1.5 text-xs font-medium text-muted">
            Humanitarian Technology
          </span>
        </div>

        <h1 className="max-w-4xl text-4xl font-bold tracking-tight sm:text-6xl">
          SmartAid
          <span className="text-accent">.</span>
        </h1>

        <p className="mt-5 max-w-3xl text-xl leading-9 text-muted">
          A Web-Based Digital Voucher Management System
          for Humanitarian Aid Distribution in Somalia.
        </p>

        <p className="mt-6 max-w-2xl leading-8 text-muted">
          SmartAid is designed to support transparent and
          accountable humanitarian assistance by digitizing
          voucher distribution and redemption workflows.
        </p>

        <div className="mt-8 flex flex-wrap gap-4">
          <Link
            href="#overview"
            className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-white hover:bg-accent-hover"
          >
            Explore Case Study
          </Link>

          <Link
            href="#architecture"
            className="inline-flex items-center gap-2 rounded-xl border border-border px-5 py-3 text-sm font-semibold hover:bg-surface-secondary"
          >
            System Architecture
            <ArrowUpRight size={16} />
          </Link>
        </div>

      </section>

      {/* PROJECT OVERVIEW */}

      <section
        id="overview"
        className="border-y border-border bg-surface-secondary py-16"
      >
        <div className="site-container">

          <h2 className="text-2xl font-bold sm:text-3xl">
            Project Overview
          </h2>

          <div className="mt-8 grid gap-8 md:grid-cols-2">

            <div>
              <h3 className="font-semibold">
                The Challenge
              </h3>

              <p className="mt-4 leading-8 text-muted">
                Humanitarian aid distribution can face
                challenges involving transaction tracking,
                beneficiary verification, and accountability,
                particularly where small shops have limited
                digital infrastructure.
              </p>
            </div>

            <div>
              <h3 className="font-semibold">
                The Solution
              </h3>

              <p className="mt-4 leading-8 text-muted">
                SmartAid provides a digital workflow for
                managing beneficiaries, distributing vouchers,
                and recording redemption transactions through
                web and mobile applications.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* FEATURES */}

      <section className="site-container section-padding">

        <h2 className="text-2xl font-bold sm:text-3xl">
          Key Features
        </h2>

        <div className="mt-10 grid gap-5 md:grid-cols-2">

          {features.map((feature) => (
            <article
              key={feature.title}
              className="rounded-card border border-border bg-surface p-6"
            >
              <CheckCircle2
                size={22}
                className="text-accent"
              />

              <h3 className="mt-4 font-semibold">
                {feature.title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-muted">
                {feature.description}
              </p>
            </article>
          ))}

        </div>
      </section>

      {/* ARCHITECTURE */}

      <section
        id="architecture"
        className="border-y border-border bg-surface-secondary py-16"
      >
        <div className="site-container">

          <h2 className="text-2xl font-bold sm:text-3xl">
            System Architecture
          </h2>

          <p className="mt-4 max-w-2xl leading-8 text-muted">
            SmartAid follows a client-server architecture
            with web and mobile applications communicating
            with a REST API backend.
          </p>

          <div className="mt-10 rounded-2xl border border-border bg-surface p-6">

            <div className="grid gap-4 text-center sm:grid-cols-3">

              <div className="rounded-xl border border-border p-5">
                <Layers3 className="mx-auto text-accent" />

                <h3 className="mt-3 font-semibold">
                  Client Applications
                </h3>

                <p className="mt-2 text-sm text-muted">
                  React Web
                  <br />
                  Flutter Mobile
                </p>
              </div>

              <div className="rounded-xl border border-border p-5">
                <Layers3 className="mx-auto text-accent" />

                <h3 className="mt-3 font-semibold">
                  Backend API
                </h3>

                <p className="mt-2 text-sm text-muted">
                  Node.js
                  <br />
                  Express.js
                </p>
              </div>

              <div className="rounded-xl border border-border p-5">
                <Layers3 className="mx-auto text-accent" />

                <h3 className="mt-3 font-semibold">
                  Data Layer
                </h3>

                <p className="mt-2 text-sm text-muted">
                  PostgreSQL
                  <br />
                  Relational Database
                </p>
              </div>

            </div>

            <p className="mt-6 text-center text-xs text-muted">
              Web and mobile clients communicate with the
              backend through HTTPS and JSON-based REST APIs.
            </p>

          </div>
        </div>
      </section>

      {/* TECHNOLOGIES */}

      <section className="site-container section-padding">

        <h2 className="text-2xl font-bold sm:text-3xl">
          Technology Stack
        </h2>

        <div className="mt-8 flex flex-wrap gap-3">
          {technologies.map((technology) => (
            <span
              key={technology}
              className="rounded-lg border border-border bg-surface-secondary px-4 py-2.5 text-sm font-medium"
            >
              {technology}
            </span>
          ))}
        </div>

      </section>

      {/* NEXT PROJECT */}

      <section className="site-container pb-20">

        <div className="rounded-2xl bg-primary p-8 text-primary-foreground sm:p-12">

          <h2 className="text-2xl font-bold">
            Interested in My Work?
          </h2>

          <p className="mt-4 max-w-xl leading-7 opacity-70">
            Explore more projects or get in touch to discuss
            a software development opportunity.
          </p>

          <div className="mt-7 flex flex-wrap gap-4">
            <Link
              href="/#projects"
              className="rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-white hover:bg-accent-hover"
            >
              More Projects
            </Link>

            <Link
              href="/#contact"
              className="rounded-xl border border-white/20 px-5 py-3 text-sm font-semibold hover:bg-white/10"
            >
              Contact Me
            </Link>
          </div>

        </div>

      </section>

    </main>
  );
}
