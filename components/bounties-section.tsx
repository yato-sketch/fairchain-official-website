"use client";

import { motion } from "motion/react";
import { Trophy, Zap, Code2, ListChecks } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const activeBounties = [
  {
    title: "Consensus breakage",
    description: "Use your skills and AI agents to break consensus in the current codebase. Report exactly what broke and how to reproduce it. Substantial mainnet bounty if you break consensus on the seed nodes.",
  },
];

const recentImpl = [
  "Opcodes & scripts for UTXO validation",
  "Wallets",
  "Stratum support / miner support",
];

const futureBounties = [
  "Website — create and share a site; receive a bounty from mainnet premine.",
  "Wallets",
  "Explorer",
  "Testnet pool",
];

export function BountiesSection() {
  return (
    <section id="bounties" className="scroll-mt-24 border-t border-border/50 bg-background py-24 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="mb-16 text-center"
        >
          <span className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary">
            <Trophy className="h-7 w-7" />
          </span>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            <span className="gradient-text">Bounties</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Active and upcoming bounties. Break consensus, build tools, get rewarded from mainnet premine.
          </p>
        </motion.div>

        <div className="space-y-12">
          {/* Active */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
          >
            <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold text-primary">
              <Zap className="h-5 w-5" />
              Active
            </h3>
            <div className="grid gap-4 sm:grid-cols-1">
              {activeBounties.map((b) => (
                <motion.div
                  key={b.title}
                  whileHover={{ y: -4, transition: { duration: 0.2 } }}
                  className="cursor-default"
                >
                  <Card className="border-primary/30 bg-card/90 shadow-sm transition-colors hover:shadow-md hover:shadow-primary/10">
                  <CardHeader>
                    <CardTitle>{b.title}</CardTitle>
                    <CardDescription>{b.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button asChild size="sm">
                      <a href="https://github.com/bams-repo/fairchain" target="_blank" rel="noopener noreferrer">
                        Clone repo & try
                      </a>
                    </Button>
                  </CardContent>
                </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Most recent implementations */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1 }}
          >
            <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold text-foreground">
              <Code2 className="h-5 w-5" />
              Most recent implementations
            </h3>
            <div className="flex flex-wrap gap-3">
              {recentImpl.map((item, i) => (
                <motion.span
                  key={item}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: i * 0.05 }}
                  whileHover={{ scale: 1.05, y: -2 }}
                  className="cursor-default rounded-lg border border-border/50 bg-card/80 px-4 py-2 text-sm text-muted-foreground transition-colors hover:border-primary/20 hover:text-foreground"
                >
                  {item}
                </motion.span>
              ))}
            </div>
          </motion.div>

          {/* Future bounties */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.15 }}
          >
            <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold text-foreground">
              <ListChecks className="h-5 w-5" />
              Future bounties
            </h3>
            <ul className="space-y-2 text-muted-foreground">
              {futureBounties.map((item, i) => (
                <motion.li
                  key={item}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: i * 0.05 }}
                  className="flex items-start gap-2"
                >
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  {item}
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
