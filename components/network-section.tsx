"use client";

import { motion } from "motion/react";
import { Network, Lock, Trophy, Cpu } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const highlights = [
  {
    title: "Deterministic consensus",
    description: "The network is 100% deterministic. Run the same rules, get the same chain. No ambiguity.",
    icon: Lock,
  },
  {
    title: "Break it & get paid",
    description: "Break consensus on the seed nodes, report exactly what broke and how to reproduce—earn a substantial mainnet bounty.",
    icon: Trophy,
  },
  {
    title: "SHA256d (Bitcoin-style)",
    description: "Current ALGO is Sha256d. Minerd can mine directly to the daemon. Stratum support and miner support included.",
    icon: Cpu,
  },
];

export function NetworkSection() {
  return (
    <section id="network" className="scroll-mt-24 border-t border-border/50 bg-background py-24 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="mb-16 text-center"
        >
          <span className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary">
            <Network className="h-7 w-7" />
          </span>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            <span className="gradient-text">The Network</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            A completely custom GO-based blockchain. Opcodes & scripts for UTXO validation, wallets, Stratum support, and miner support.
          </p>
        </motion.div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {highlights.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className="cursor-default"
            >
              <Card className="h-full border-border/50 bg-card/80 shadow-sm transition-colors hover:border-primary/30 hover:bg-card hover:shadow-md hover:shadow-primary/5">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3 text-primary">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/15">
                      <item.icon className="h-5 w-5" />
                    </span>
                    {item.title}
                  </CardTitle>
                  <CardDescription className="text-muted-foreground">
                    {item.description}
                  </CardDescription>
                </CardHeader>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
