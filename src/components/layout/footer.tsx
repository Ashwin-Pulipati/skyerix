import Link from "next/link";
import { GithubIcon, LinkedinIcon } from "@/components/brand-icons";
import { IconAction } from "@/components/icon-action";

const SOCIAL_LINKS = [
  {
    label: "Ashwin's GitHub",
    href: "https://github.com/Ashwin-Pulipati/skyerix",
    icon: GithubIcon,
  },
  {
    label: "Ashwin's LinkedIn",
    href: "https://www.linkedin.com/in/ashwinpulipati/",
    icon: LinkedinIcon,
  },
];

export function Footer() {
  return (
    <footer className="flex flex-col items-center justify-between gap-4 border-t bg-background/80 px-4 py-3 md:flex-row md:pr-22">
      <Link
        href="/"
        className="rounded-md bg-brand-gradient bg-clip-text font-display text-2xl font-bold text-transparent focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
      >
        SKYERIX
      </Link>

      <p className="text-sm text-muted-foreground">
        &copy; {new Date().getFullYear()} Made with{" "}
        <span role="img" aria-label="love">
          💕
        </span>{" "}
        by Ashwin Pulipati
      </p>

      <ul className="flex items-center gap-4">
        {SOCIAL_LINKS.map(({ label, href, icon: Icon }) => (
          <li key={href}>
            <IconAction asChild label={label} side="top" variant="default">
              <a href={href} target="_blank" rel="noopener noreferrer">
                <Icon className="size-5" />
              </a>
            </IconAction>
          </li>
        ))}
      </ul>
    </footer>
  );
}
