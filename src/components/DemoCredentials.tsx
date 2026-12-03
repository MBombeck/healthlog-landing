"use client";

import { useCopy } from "@/components/useCopy";

function CopyCheckIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" className="w-3.5 h-3.5 flex-shrink-0" aria-hidden="true">
      <path d="M3 8.5L6.5 12L13 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ClipboardIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" className="w-3.5 h-3.5 flex-shrink-0" aria-hidden="true">
      <rect x="5" y="2" width="6" height="2" rx="0.5" stroke="currentColor" strokeWidth="1.2" />
      <rect x="3" y="4" width="10" height="10" rx="1.5" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

function PlayIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.5" />
      <polygon points="10,8 16,12 10,16" fill="currentColor" />
    </svg>
  );
}

/* What a visitor types into the demo, and into the iPhone app. */
const FIELDS = [
  { id: "server", label: "Server", value: "demo.healthlog.dev" },
  { id: "user", label: "User", value: "demo" },
  { id: "password", label: "Password", value: "demo123demo123" },
] as const;

/**
 * The demo card: the three values of the sign-in as rows, each copied by a
 * click, and the demo itself at the foot.
 */
export function DemoCredentials() {
  const { copied, failed, message, copy } = useCopy();

  return (
    <div className="reveal surface-card flex flex-col p-4 md:p-6">
      <h3 className="font-display text-foreground flex min-h-10 items-center text-lg font-semibold">
        Live demo
      </h3>
      <p className="text-muted-foreground mt-2 mb-4 text-sm">
        Made-up data, read-only. Works in the iPhone app too.
      </p>

      <div className="mb-4 divide-y divide-border border-y border-border">
        {FIELDS.map((f) => (
          <button
            key={f.id}
            type="button"
            className="credential-field flex min-h-14 w-full items-center justify-between gap-4 py-2 text-left"
            onClick={() => copy(f.value, f.id)}
            aria-label={`Copy ${f.label.toLowerCase()}: ${f.value}`}
          >
            <span className="text-foreground text-sm font-medium">{f.label}</span>
            {failed === f.id ? (
              <span className="text-destructive text-sm">Copy failed</span>
            ) : copied === f.id ? (
              <span className="text-success flex items-center gap-2 text-sm">
                <CopyCheckIcon /> Copied
              </span>
            ) : (
              <span className="text-foreground flex items-center gap-2 font-mono text-sm">
                {f.value}
                <span className="text-muted-foreground">
                  <ClipboardIcon />
                </span>
              </span>
            )}
          </button>
        ))}
      </div>

      <p role="status" className="sr-only">
        {message}
      </p>

      <a
        href="https://demo.healthlog.dev"
        className="cta-button mt-auto w-full"
        target="_blank"
        rel="noopener noreferrer"
      >
        <PlayIcon className="h-4 w-4" />
        <span>Open the demo</span>
      </a>
    </div>
  );
}
