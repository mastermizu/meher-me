import { useState } from "react";
import { caseStudies } from "@/data/site";
import SectionHeading from "./SectionHeading";

const allTags = ["All", ...Array.from(new Set(caseStudies.flatMap((c) => c.tags)))];

const CaseStudies = () => {
  const [tag, setTag] = useState("All");
  const shown = tag === "All" ? caseStudies : caseStudies.filter((c) => c.tags.includes(tag));
  return (
    <section id="case-studies" className="section-spacing bg-pattern-neutral">
      <div className="container mx-auto px-4 sm:px-6">
        <SectionHeading
          title="Four messes, and how they got fixed."
          sub="As a CRM and automation consultant, I work with companies whose growth is stuck behind a systems problem. Client names are kept private."
        />
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {allTags.map((t) => (
            <button
              key={t}
              onClick={() => setTag(t)}
              aria-pressed={tag === t}
              className={`rounded-full px-4 py-1.5 text-sm font-medium border transition-colors ${
                tag === t
                  ? "bg-hubspot-orange border-hubspot-orange text-white"
                  : "bg-clean-white border-blue-gray/40 text-professional-navy hover:border-hubspot-orange"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {shown.map((c) => (
            <article key={c.client} className="hubspot-card p-6 md:p-8">
              <p className="text-4xl font-bold text-hubspot-orange leading-none">{c.scale}</p>
              <p className="text-xs font-semibold uppercase tracking-wide text-blue-gray mt-2 mb-4">{c.scaleLabel}</p>
              <h3 className="text-xl font-semibold text-professional-navy mb-3">{c.client}</h3>
              <p className="text-base text-professional-navy/80 leading-relaxed mb-5">{c.body}</p>
              <div className="flex flex-wrap gap-2">
                {c.tags.map((t) => (
                  <span key={t} className="rounded-md bg-light-gray px-2.5 py-1 text-xs font-medium text-professional-navy">{t}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
export default CaseStudies;
