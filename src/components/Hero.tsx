import { Card, CardContent } from "@/components/ui/card";
import { ArrowDown, Linkedin, Mail } from "lucide-react";
import meherPortrait from "@/assets/meher-portrait.jpeg";
import ParticleBackground from "./ParticleBackground";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";
import { contact } from "@/data/site";

const Hero = () => {
  const { scrollToSection } = useSmoothScroll();
  return (
    <section className="min-h-screen flex items-center justify-center bg-pattern-dark section-spacing-lg relative overflow-hidden pt-28">
      <ParticleBackground />
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex justify-center mb-8">
            <Card className="overflow-hidden backdrop-blur-xl bg-white/15 border border-white/30 shadow-2xl max-w-xs">
              <CardContent className="p-6">
                <img
                  src={meherPortrait}
                  alt="Meherul Mizu"
                  className="rounded-full w-full object-cover shadow-hubspot"
                  loading="eager"
                  width={400}
                  height={400}
                />
                <p className="mt-4 text-lg font-bold text-white">Meherul “Meher” Mizu</p>
                <p className="text-sm text-white/80">Demand Gen &amp; Growth · HubSpot, Paid, Lifecycle</p>
                <div className="mt-4 flex gap-2 justify-center">
                  <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile"
                     className="bg-white/15 p-2 rounded-md border border-white/30 hover:bg-hubspot-orange transition-colors">
                    <Linkedin className="w-4 h-4 text-white" />
                  </a>
                  <a href={`mailto:${contact.email}`} aria-label="Email Meher"
                     className="bg-white/15 p-2 rounded-md border border-white/30 hover:bg-hubspot-orange transition-colors">
                    <Mail className="w-4 h-4 text-white" />
                  </a>
                </div>
              </CardContent>
            </Card>
          </div>

          <p className="inline-flex items-center gap-2 rounded-full bg-white/15 border border-white/30 px-4 py-1.5 text-sm font-semibold text-white mb-6">
            <span className="w-2 h-2 bg-green-400 rounded-full" aria-hidden="true" />
            Open to senior demand gen and growth roles · Calgary hybrid or remote Canada
          </p>

          <h1 className="text-hero mb-6 text-white">
            13 years turning <span className="text-hubspot-orange">strangers into pipeline.</span>
          </h1>
          <p className="text-body-large text-white/90 max-w-3xl mx-auto mb-5">
            I lead demand gen and growth, and I build the machine behind it. I've spent more than $1M of my own money on
            ads, and I build the HubSpot pipelines that carry $40–60M a year in high-value deals.
          </p>
          <p className="text-lg italic text-white/75 mb-9">“Ignore my accent, let the KPIs talk.”</p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => scrollToSection("#results", 80)}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-hubspot-orange px-7 py-3 text-base font-semibold text-white hover:opacity-90 transition-opacity"
            >
              See the results <ArrowDown className="h-5 w-5" />
            </button>
            <a
              href={`mailto:${contact.email}`}
              className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-white/70 px-7 py-3 text-base font-semibold text-white hover:bg-white/10 transition-colors"
            >
              <Mail className="h-5 w-5" /> Email me
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
export default Hero;
