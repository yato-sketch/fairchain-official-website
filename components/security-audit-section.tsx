"use client";

import { motion } from "motion/react";
import { ShieldCheck } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const items = [
  {
    title: "Why a dedicated Security / Audit allocation?",
    content:
      "The beautiful thing about AI being so accessible is that anyone can participate now. It no longer requires extensive coding knowledge to build powerful tools.",
  },
  {
    title: "AI is now accessible to everyone",
    content:
      "No extensive coding background is required to build powerful tools. This opens up security review and auditing to a much broader community.",
  },
  {
    title: "Community can audit and improve the codebase",
    content:
      "A lot of the work being done in this codebase can be audited by the community and improved upon. Transparent, community-led review is a first-class goal.",
  },
  {
    title: "Significant share of the premine",
    content:
      "The Security & Audit allocation is where we see a good amount of the premine going. Rewarding those who help harden the chain is core to the model.",
  },
  {
    title: "Core principle: AI and community input",
    content:
      "One of the core principles of Fairchain is heavy dependence on AI and community input. That should be rewarded—through bounties, grants, and premine allocation.",
  },
  {
    title: "Your contribution is valued",
    content:
      "If you can audit this codebase, suggest improvements, or help harden consensus—your contribution is valued and will be rewarded from the mainnet premine.",
  },
];

export function SecurityAuditSection() {
  return (
    <section
      id="security-audit"
      className="scroll-mt-24 border-t border-border/50 bg-card/30 py-24 px-4 sm:px-6"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="mb-16 text-center"
        >
          <span className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary">
            <ShieldCheck className="h-7 w-7" />
          </span>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            <span className="gradient-text">Security & Audit Fund</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            This section deserves more explanation. Community-led audits and
            AI-assisted review are first-class citizens.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5 }}
          className="rounded-xl border border-border/50 bg-card/90 shadow-sm"
        >
          <Accordion type="single" collapsible defaultValue="item-0">
            {items.map((item, i) => (
              <AccordionItem key={i} value={`item-${i}`} className="px-6">
                <AccordionTrigger className="text-left text-foreground hover:text-primary hover:no-underline">
                  {item.title}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {item.content}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
