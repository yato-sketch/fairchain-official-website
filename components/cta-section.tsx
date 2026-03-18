"use client";

import { motion } from "motion/react";
import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CtaSection() {
  return (
    <section className="border-t border-border/50 py-24 px-4 sm:px-6">
      <div className="mx-auto max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary">
            <MessageCircle className="h-7 w-7" />
          </span>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Join the discussion
          </h2>
          <p className="mt-4 text-muted-foreground">
            Discord for updates, bounties, and community. Follow along and get involved.
          </p>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.15 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-4"
          >
            <Button asChild size="lg" className="shadow-lg shadow-primary/20">
              <a href="https://discord.gg/zzwEK6Cy9G" target="_blank" rel="noopener noreferrer">
                Join Discord
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-primary/30 text-primary hover:bg-primary/10">
              <a href="https://github.com/bams-repo/fairchain" target="_blank" rel="noopener noreferrer">
                GitHub Repo
              </a>
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
