
import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/social-icons";

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="site-container py-8">

        <div className="flex flex-col items-center justify-between gap-5 sm:flex-row">

          <div>
            <Link
              href="#home"
              className="text-xl font-bold"
            >
              EngIbroz<span className="text-accent">.</span>
            </Link>

            <p className="mt-2 text-xs text-muted">
              Full-Stack Software Engineer
            </p>
          </div>

          <div className="flex items-center gap-5">
            <a
              href="https://github.com/ibrozdev"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="text-muted hover:text-accent"
            >
              <GitHubIcon width={20} height={20} />
            </a>

            <a
              href="https://www.linkedin.com/in/ibrahim-hassan23"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="text-muted hover:text-accent"
            >
              <LinkedInIcon width={20} height={20} />
            </a>

            <Link
              href="#home"
              aria-label="Back to top"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-border hover:bg-surface-secondary"
            >
              <ArrowUp size={18} />
            </Link>
          </div>

        </div>

        <div className="mt-8 border-t border-border pt-6 text-center text-xs text-muted">
          © 2026 Eng Ibroz. All rights reserved.
        </div>

      </div>
    </footer>
  );
}
