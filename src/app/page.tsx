import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { StatsStrip } from "@/components/stats-strip";
import { WhatWeDo } from "@/components/what-we-do";
import { ClientsSuccess } from "@/components/clients-success";
import { MineScheduler } from "@/components/mine-scheduler";
import { WhyUnisonMining } from "@/components/why-unison-mining";
import { OperationalServices } from "@/components/operational-services";
import { RelatedInsights } from "@/components/related-insights";
import { ContactCTA } from "@/components/contact-cta";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <>
      <main className="min-h-screen">
        <Navbar />
        <Hero />
        <StatsStrip />
        <WhatWeDo />
        <ClientsSuccess />
        <MineScheduler />
        <WhyUnisonMining />
        <OperationalServices />
        <RelatedInsights />
        <ContactCTA />
      </main>
      <Footer />
    </>
  );
}
