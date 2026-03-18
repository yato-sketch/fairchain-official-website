"use client";

import { motion } from "motion/react";
import { Layers, Megaphone, Handshake, Sparkles, ShieldCheck } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const sections = [
  {
    title: "Bounty & Marketing",
    items: ["Bounty programs", "Airdrops, faucets", "Marketing programs"],
    icon: Megaphone,
  },
  {
    title: "Strategic Partnerships",
    items: ["CEX partnerships", "Payment gateways", "Cross-chain bridges", "Enterprise pilots"],
    icon: Handshake,
  },
  {
    title: "Ecosystem & Grants",
    items: ["Wallet developers", "Explorer operators", "DeFi / tooling", "Integrations (payments, gaming)"],
    icon: Sparkles,
  },
  {
    title: "Security / Audit Fund",
    description: "Heavy dependence on AI and community input. Community can audit and improve the codebase—this should be rewarded. A core principle is that anyone can participate with AI; security and audit allocation reflects that.",
    icon: ShieldCheck,
  },
];

export function PremineDetail() {
  return (
    <section className="border-t border-border/50 py-24 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16 text-center"
        >
          <span className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary">
            <Layers className="h-7 w-7" />
          </span>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            <span className="gradient-text">Premine in Detail</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Governance treasury, listing liquidity, dev & infra, and a dedicated security/audit fund.
          </p>
        </motion.div>
        <div className="grid gap-6 sm:grid-cols-2">
          {sections.map((section, i) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="cursor-default"
            >
              <Card className="h-full border-border/50 bg-card/80 shadow-sm transition-colors hover:border-primary/20 hover:shadow-md hover:shadow-primary/5">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3 text-primary">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/15">
                      <section.icon className="h-5 w-5" />
                    </span>
                    {section.title}
                  </CardTitle>
                  {"description" in section ? (
                    <CardDescription className="text-muted-foreground">
                      {(section as { description: string }).description}
                    </CardDescription>
                  ) : (
                    <ul className="list-inside list-disc space-y-1 text-sm text-muted-foreground">
                      {(section as { items: string[] }).items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  )}
                </CardHeader>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
