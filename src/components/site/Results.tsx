import { results } from "@/data/site";
import SectionHeading from "./SectionHeading";

const Results = () => (
  <section id="results" className="section-spacing bg-pattern-light">
    <div className="container mx-auto px-4 sm:px-6">
      <SectionHeading
        title="The KPIs, as promised."
        sub="Seven numbers. Each one is from work I ran or built, and I can walk you through any of them."
      />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {results.map((r) => (
          <div key={r.label} className="hubspot-card p-6 text-left">
            <p className="text-xs font-semibold uppercase tracking-wide text-blue-gray mb-3">{r.label}</p>
            <p className="text-3xl md:text-4xl font-bold text-professional-navy mb-2">{r.value}</p>
            <p className="text-sm text-professional-navy/80 leading-relaxed">{r.note}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);
export default Results;
