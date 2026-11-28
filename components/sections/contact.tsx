
import { ContactForm } from "@/components/sections/contact-form";

export function Contact() {
  return (
    <section
      id="contact"
      className="site-container section-padding scroll-mt-20"
    >
      <div className="overflow-hidden rounded-3xl bg-primary px-7 py-16 text-center text-primary-foreground sm:px-14">

        <p className="text-sm font-semibold uppercase tracking-widest text-accent">
          Get In Touch
        </p>

        <h2 className="mx-auto mt-5 max-w-2xl text-3xl font-bold tracking-tight sm:text-5xl">
          Have a Project in Mind?
          Let&apos;s Build Something Meaningful.
        </h2>

        <p className="mx-auto mt-6 max-w-xl leading-8 opacity-70">
          I&apos;m interested in connecting with technology
          companies, founders, and clients who need reliable
          digital solutions.
        </p>

        <ContactForm />

      </div>
    </section>
  );
}
