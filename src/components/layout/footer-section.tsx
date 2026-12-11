import { Mail, MapPin } from "lucide-react";
import { site } from "@/lib/data/site";
import { GitHubIcon, LinkedInIcon } from "@/assets/icons/globals";

export function Footer() {
  return (
    <footer className="relative border-t border-line">
      <div className="container-x flex flex-col gap-8 py-12 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-display text-xl font-semibold">{site.name}</p>
          <p className="mt-1.5 flex items-center gap-1.5 font-mono text-xs text-muted">
            <MapPin className="size-3" /> {site.location}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={`mailto:${site.email}`}
            aria-label="Email"
            className="grid size-10 place-items-center rounded-full border border-line bg-surface text-muted transition-colors duration-300 hover:border-accent hover:text-accent"
          >
            <Mail className="size-4" />
          </a>
          <a
            href={site.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="grid size-10 place-items-center rounded-full border border-line bg-surface text-muted transition-colors duration-300 hover:border-accent hover:text-accent"
          >
            <GitHubIcon className="size-4" />
          </a>
          <a
            href={site.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="grid size-10 place-items-center rounded-full border border-line bg-surface text-muted transition-colors duration-300 hover:border-accent hover:text-accent"
          >
            <LinkedInIcon className="size-4" />
          </a>
        </div>
      </div>

      <div className="container-x flex flex-col gap-2 border-t border-line py-6 font-mono text-[11px] tracking-wide text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {site.name}. Software Engineer
        </p>
        <p>Python · Django · React · AI Agents & Automations</p>
      </div>
    </footer>
  );
}
