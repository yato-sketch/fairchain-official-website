import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { NetworkSection } from "@/components/network-section";
import { GetStarted } from "@/components/get-started";
import { TokenomicsSection } from "@/components/tokenomics-section";
import { PremineDetail } from "@/components/premine-detail";
import { SecurityAuditSection } from "@/components/security-audit-section";
import { BountiesSection } from "@/components/bounties-section";
import { CtaSection } from "@/components/cta-section";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <NetworkSection />
        <GetStarted />
        <TokenomicsSection />
        <PremineDetail />
        <SecurityAuditSection />
        <BountiesSection />
        <CtaSection />
      </main>
      <Footer />
    </div>
  );
}
