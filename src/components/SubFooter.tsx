import Link from "next/link";

import { AnalyticsSettingsButton } from "@/components/analytics";

const LINK = "text-link";

/**
 * The foot of a page below the home page: where else to go, the licence, and
 * the analytics switch, as one row of links.
 */
export function SubFooter({
  links,
  note,
}: {
  links: { href: string; label: string }[];
  note?: string;
}) {
  return (
    <footer className="text-muted-foreground border-t border-border pt-6 text-xs">
      <p className="flex flex-wrap gap-x-6 gap-y-2">
        {links.map((l) => (
          <Link key={l.href} href={l.href} className={LINK}>
            {l.label}
          </Link>
        ))}
        <a
          href="https://polyformproject.org/licenses/noncommercial/1.0.0/"
          target="_blank"
          rel="noopener noreferrer"
          className={LINK}
        >
          PolyForm Noncommercial 1.0.0
        </a>
        <AnalyticsSettingsButton className={`${LINK} cursor-pointer`} />
        {note && <span>{note}</span>}
      </p>
    </footer>
  );
}
