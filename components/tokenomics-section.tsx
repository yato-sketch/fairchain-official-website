"use client";

import { motion } from "motion/react";
import { Coins, Clock, Timer, CircleDollarSign, CalendarDays, Percent } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const params = [
  { label: "Block time", value: "10 min", icon: Clock },
  { label: "Difficulty retarget", value: "24 hours", icon: Timer },
  { label: "Reward per block", value: "50 coins", icon: CircleDollarSign },
  { label: "Halving", value: "Every 4 years", icon: CalendarDays },
  { label: "Premine", value: "20% (on top of max supply)", icon: Percent },
];

const premineCategories = [
  "Bounty & Marketing",
  "Community Treasury",
  "Listing Liquidity",
  "Development & Infrastructure",
  "Strategic Partnerships",
  "Ecosystem & Grants",
  "Security / Audit Fund",
];

export function TokenomicsSection() {
  return (
    <section id="tokenomics" className="scroll-mt-24 border-t border-border/50 bg-card/20 py-24 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="mb-16 text-center"
        >
          <span className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary">
            <Coins className="h-7 w-7" />
          </span>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            <span className="gradient-text">Proposed Mainnet Tokenomics</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Bitcoin-style parameters with a 20% premine (Dash-style) for ecosystem and security.
          </p>
        </motion.div>

        {/* Slide-in parameter cards */}
        <div className="mb-20 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {params.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, x: i % 2 === 0 ? -24 : 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              whileHover={{ scale: 1.03, y: -4, transition: { duration: 0.2 } }}
              className="cursor-default"
            >
              <Card className="h-full border-border/50 bg-card/80 text-center shadow-sm transition-colors hover:border-primary/30 hover:shadow-md hover:shadow-primary/5">
                <CardHeader className="pb-2">
                  <CardTitle className="flex flex-col items-center gap-2 text-sm font-medium text-muted-foreground">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/15 text-primary">
                      <item.icon className="h-4 w-4" />
                    </span>
                    {item.label}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-xl font-bold text-primary">{item.value}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Premine allocation cards - slide from bottom */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-8 text-center"
        >
          <h3 className="text-xl font-semibold text-foreground">Premine allocations (proposed)</h3>
        </motion.div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {premineCategories.map((name, i) => (
            <motion.div
              key={name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.35, delay: i * 0.05 }}
              whileHover={{ scale: 1.02, x: 4, transition: { duration: 0.2 } }}
              className="cursor-default"
            >
              <Card className="border-border/50 bg-card/60 py-4 transition-colors hover:border-primary/25 hover:bg-card/80">
                <CardContent className="flex items-center gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/20 text-sm font-bold text-primary">
                    {i + 1}
                  </span>
                  <span className="text-sm font-medium text-foreground">{name}</span>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
