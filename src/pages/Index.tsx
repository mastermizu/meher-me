import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ErrorBoundary from "@/components/ErrorBoundary";
import Results from "@/components/site/Results";
import WhatIDo from "@/components/site/WhatIDo";
import CaseStudies from "@/components/site/CaseStudies";
import Journey from "@/components/site/Journey";
import Proof from "@/components/site/Proof";
import Closing from "@/components/site/Closing";
import Footer from "@/components/Footer";

const Index = () => (
  <ErrorBoundary>
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <Results />
        <WhatIDo />
        <CaseStudies />
        <Journey />
        <Proof />
        <Closing />
      </main>
      <Footer />
    </div>
  </ErrorBoundary>
);

export default Index;
