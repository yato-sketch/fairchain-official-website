"use client";

import { motion } from "motion/react";
import { ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useMousePosition } from "@/hooks/use-mouse-position";

export function Hero() {
  const sectionRef = useMousePosition<HTMLElement>();

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[90vh] flex-col items-center justify-center overflow-hidden px-4 pt-24 pb-16 sm:px-6"
      style={
        {
          "--mouse-x": 0.5,
          "--mouse-y": 0.5,
          "--grid-offset-x": "0px",
          "--grid-offset-y": "0px",
        } as React.CSSProperties
      }
    >
      {/* Grid with cursor parallax */}
      <div className="bg-grid-hero absolute inset-0" />
      {/* Cursor spotlight */}
      <div
        className="pointer-events-none absolute inset-0 opacity-100"
        aria-hidden
        style={{
          background: `radial-gradient(
            600px circle at calc(var(--mouse-x) * 100%) calc(var(--mouse-y) * 100%),
            rgba(245, 158, 11, 0.06),
            transparent 40%
          )`,
        }}
      />
      {/* Secondary softer glow */}
      <div
        className="pointer-events-none absolute inset-0 opacity-100"
        aria-hidden
        style={{
          background: `radial-gradient(
            1000px circle at calc(var(--mouse-x) * 100%) calc(var(--mouse-y) * 100%),
            rgba(245, 158, 11, 0.03),
            transparent 35%
          )`,
        }}
      />
      <div className="absolute inset-0 bg-linear-to-b from-primary/5 via-transparent to-transparent" />

      {/* Content with subtle 3D tilt */}
      <div
        className="relative mx-auto max-w-4xl text-center will-change-transform"
        style={{
          transform: `perspective(1200px) rotateX(calc((var(--mouse-y) - 0.5) * -4deg)) rotateY(calc((var(--mouse-x) - 0.5) * 4deg))`,
          transformStyle: "preserve-3d",
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-4 flex justify-center"
        >
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
            <ShieldCheck className="h-6 w-6" />
          </span>
        </motion.div>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-4 text-sm font-medium uppercase tracking-widest text-primary"
        >
          Custom GO-Based Blockchain
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl md:text-6xl"
        >
          <span className="gradient-text">100% Deterministic.</span>
          <br />
          <span className="text-foreground">Consensus cannot be broken.</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground"
        >
          We dare you to break it. Clone the repo, build your own miners, run AI agents—if you break consensus on the seed nodes, you win a substantial mainnet bounty.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.35 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <Button asChild size="lg" className="shadow-lg shadow-primary/20">
            <a href="https://github.com/bams-repo/fairchain/releases" target="_blank" rel="noopener noreferrer">
              Download Release
            </a>
          </Button>
          <Button asChild size="lg" variant="outline" className="border-primary/30 text-primary hover:bg-primary/10">
            <a href="#get-started">Get Started</a>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
