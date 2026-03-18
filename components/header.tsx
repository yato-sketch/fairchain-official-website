"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const nav = [
  { label: "Network", href: "#network" },
  { label: "Tokenomics", href: "#tokenomics" },
  { label: "Security & Audit", href: "#security-audit" },
  { label: "Bounties", href: "#bounties" },
  { label: "Get Started", href: "#get-started" },
];

function MenuIcon({ open }: { open: boolean }) {
  return (
    <span className="relative flex h-5 w-6 flex-col items-center justify-center">
      <span
        className={cn(
          "absolute h-0.5 w-5 bg-current transition-all duration-200",
          open ? "top-1/2 -translate-y-1/2 rotate-45" : "top-1 translate-y-0"
        )}
      />
      <span
        className={cn(
          "absolute h-0.5 w-5 bg-current transition-all duration-200",
          open ? "opacity-0" : "top-1/2 -translate-y-1/2 opacity-100"
        )}
      />
      <span
        className={cn(
          "absolute h-0.5 w-5 bg-current transition-all duration-200",
          open ? "top-1/2 -translate-y-1/2 -rotate-45" : "bottom-1 translate-y-0"
        )}
      />
    </span>
  );
}

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (mobileOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const close = () => setMobileOpen(false);

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="fixed left-0 right-0 top-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-xl"
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2 font-bold tracking-tight">
          <span className="gradient-text text-xl">Fairchain</span>
        </Link>
        <nav className="hidden items-center gap-1 md:flex">
          {nav.map((item) => (
            <Link key={item.href} href={item.href}>
              <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
                {item.label}
              </Button>
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-2 md:flex">
          <Button asChild size="sm" variant="outline" className="border-primary/30 text-primary hover:bg-primary/10">
            <a href="https://github.com/bams-repo/fairchain" target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
          </Button>
          <Button asChild size="sm">
            <a href="https://discord.gg/zzwEK6Cy9G" target="_blank" rel="noopener noreferrer">
              Join Discord
            </a>
          </Button>
        </div>
        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
          className="flex h-10 w-10 items-center justify-center text-foreground md:hidden"
          onClick={() => setMobileOpen((o) => !o)}
        >
          <MenuIcon open={mobileOpen} />
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 top-16 z-40 md:hidden"
          >
            <div
              className="absolute inset-0 bg-background/95 backdrop-blur-sm"
              aria-hidden="true"
              onClick={close}
            />
            <motion.nav
              initial={{ y: -16, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -16, opacity: 0 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="relative flex flex-col gap-1 border-b border-border/50 bg-background/98 px-4 py-4 backdrop-blur-xl"
              aria-label="Mobile menu"
            >
              {nav.map((item) => (
                <Link key={item.href} href={item.href} onClick={close}>
                  <Button variant="ghost" size="lg" className="w-full justify-start text-muted-foreground hover:text-foreground">
                    {item.label}
                  </Button>
                </Link>
              ))}
              <div className="mt-4 flex flex-col gap-2 border-t border-border/50 pt-4">
                <Button asChild variant="outline" size="lg" className="w-full border-primary/30 text-primary">
                  <a href="https://github.com/bams-repo/fairchain" target="_blank" rel="noopener noreferrer" onClick={close}>
                    GitHub
                  </a>
                </Button>
                <Button asChild size="lg" className="w-full">
                  <a href="https://discord.gg/zzwEK6Cy9G" target="_blank" rel="noopener noreferrer" onClick={close}>
                    Join Discord
                  </a>
                </Button>
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
