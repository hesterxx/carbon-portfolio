import Link from "next/link";

const links = [
  { label: "Twitter", href: "https://twitter.com" },
  { label: "GitHub", href: "https://github.com/hesterxx" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/carbon-john-hester-f-303ba93aa/" },
  { label: "Email", href: "https://mail.google.com/mail/u/0/#inbox" }
];

export function Footer() {
  return (
    <footer className="border-t bg-background">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 md:flex-row">
        <div className="flex items-center gap-4">
          {links.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </div>
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} John Hester Ferrer Carbon. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
