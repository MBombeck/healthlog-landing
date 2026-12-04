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
    <svg viewBox="0 0 16 16" fill="none" className="w-3.5 h-3.5" aria-hidden="true">
      <rect x="5" y="2" width="6" height="2" rx="0.5" stroke="currentColor" strokeWidth="1.2" />
      <rect x="3" y="4" width="10" height="10" rx="1.5" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

/* The walkthrough of docs.healthlog.dev/getting-started/self-host-in-10-minutes,
   step for step. Change both together. */
const COMMANDS = `git clone https://github.com/MBombeck/HealthLog.git
cd HealthLog
cp .env.example .env
echo "POSTGRES_PASSWORD=$(openssl rand -hex 32)"   >> .env
echo "ENCRYPTION_KEY=$(openssl rand -hex 32)"      >> .env
echo "API_TOKEN_HMAC_KEY=$(openssl rand -hex 32)"  >> .env
# Plain HTTP (LAN, NAS, Tailscale) only; omit behind HTTPS:
echo "SESSION_COOKIE_SECURE=false"                 >> .env
docker compose up -d`;

/* A small shell tokeniser for these lines only: the command, flags, quoted
   strings with the $(...) inside them, the >> redirect and comments. Static,
   so no highlighter ships to the browser; the copy button copies COMMANDS. */
const TOKEN = /("[^"]*")|(>>)|(\s)(-{1,2}[\w-]+)|(\S+)|(\s+)/g;

function Str({ text }: { text: string }) {
  return (
    <span className="sh-str">
      {text.split(/(\$\([^)]*\))/).map((part, i) =>
        part.startsWith("$(") ? (
          <span key={i} className="sh-sub">
            {part}
          </span>
        ) : (
          part
        ),
      )}
    </span>
  );
}

function Line({ line }: { line: string }) {
  if (line.startsWith("#")) return <span className="sh-comment">{line}</span>;
  let first = true;
  return (
    <>
      {[...line.matchAll(TOKEN)].map((m, i) => {
        const [, str, op, space, flag, word, gap] = m;
        if (str) return <Str key={i} text={str} />;
        if (op) return <span key={i} className="sh-op">{op}</span>;
        if (flag)
          return (
            <span key={i}>
              {space}
              <span className="sh-flag">{flag}</span>
            </span>
          );
        if (word && first) {
          first = false;
          return <span key={i} className="sh-cmd">{word}</span>;
        }
        return <span key={i}>{word ?? gap}</span>;
      })}
    </>
  );
}

/**
 * The install card: the commands with a copy button, and the guide that
 * explains them. A click on the commands copies too.
 */
export function TerminalBlock() {
  const commands = COMMANDS;
  const { copied, failed, message, copy } = useCopy();
  const state = copied === "terminal" ? "copied" : failed === "terminal" ? "failed" : "idle";

  return (
    <div
      id="self-hosted"
      className="group surface-card flex scroll-mt-20 flex-col p-4 md:p-6"
    >
      <div className="flex min-h-10 items-center justify-between gap-4">
        <h3 className="font-display text-foreground text-lg font-semibold">
          Your own server
        </h3>
        <button
          type="button"
          onClick={() => copy(commands, "terminal")}
          aria-label="Copy installation commands"
          className={`flex min-h-8 items-center gap-2 text-sm transition-opacity ${
            state === "idle"
              ? "text-muted-foreground hover:text-foreground"
              : state === "copied"
                ? "text-success"
                : "text-destructive"
          }`}
        >
          {state === "copied" ? (
            <><CopyCheckIcon /> Copied</>
          ) : state === "failed" ? (
            "Copy failed"
          ) : (
            <><ClipboardIcon /> Copy</>
          )}
        </button>
      </div>
      <p className="font-display text-foreground mt-2 text-2xl font-bold tracking-tight">
        Self-host in 10 minutes
      </p>
      <p className="text-muted-foreground mt-2 mb-4 text-sm">
        Docker and 3 GB of RAM are enough. Free for noncommercial use.
      </p>
      <p role="status" className="sr-only">
        {message}
      </p>
      <pre
        className="terminal-copyable text-foreground mb-4 overflow-x-auto font-mono text-xs leading-relaxed sm:text-sm"
        onClick={() => copy(commands, "terminal")}
      >
        <code>
          {commands.split("\n").map((line, i) => (
            <span key={i} className="block">
              <Line line={line} />
            </span>
          ))}
        </code>
      </pre>
      <a
        href="https://docs.healthlog.dev/getting-started/self-host-in-10-minutes/"
        className="cta-secondary mt-auto w-full"
        target="_blank"
        rel="noopener noreferrer"
      >
        Read the install guide
      </a>
    </div>
  );
}
