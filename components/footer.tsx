"use client";

import { Link2 } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border/50 bg-card/30">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <div className="flex items-center gap-2 font-bold tracking-tight">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary">
              <Link2 className="h-4 w-4" />
            </span>
            <span className="gradient-text text-lg">Fairchain</span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
            <a
              href="https://github.com/bams-repo/fairchain"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-primary"
            >
              GitHub
            </a>
            <a
              href="https://discord.gg/zzwEK6Cy9G"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-primary"
            >
              Discord
            </a>
          </div>
        </div>
        <p className="mt-8 text-center text-xs text-muted-foreground">
          Custom GO-based blockchain. 100% deterministic consensus. Break it and earn a bounty.
        </p>
      </div>
    </footer>
  );
}
