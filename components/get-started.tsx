"use client";

import { motion } from "motion/react";
import { Rocket, Terminal } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export function GetStarted() {
  return (
    <section id="get-started" className="scroll-mt-24 border-t border-border/50 py-24 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="mb-16 text-center"
        >
          <span className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary">
            <Rocket className="h-7 w-7" />
          </span>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            <span className="gradient-text">Get Started</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Download the release from GitHub and run the node. Mine or just watch the output.
          </p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-2xl"
        >
          <Card className="border-primary/20 bg-card/90">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 font-mono text-lg">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/15 text-primary">
                  <Terminal className="h-5 w-5" />
                </span>
                Run the node
              </CardTitle>
              <CardDescription>
                With mining: <code className="rounded bg-muted px-1.5 py-0.5 text-foreground">--network testnet --mine</code>. Omit <code className="rounded bg-muted px-1.5 py-0.5">--mine</code> to only sync and see output.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <pre className="overflow-x-auto rounded-lg border border-border/50 bg-background p-4 font-mono text-sm text-muted-foreground">
                <code>./fairchain-node --network testnet --mine</code>
              </pre>
              <Button asChild className="w-full sm:w-auto">
                <a href="https://github.com/bams-repo/fairchain/releases" target="_blank" rel="noopener noreferrer">
                  Download on GitHub
                </a>
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
