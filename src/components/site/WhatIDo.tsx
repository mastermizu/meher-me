import { services } from "@/data/site";
import SectionHeading from "./SectionHeading";

const WhatIDo = () => (
  <section id="what-i-do" className="section-spacing bg-clean-white">
    <div className="container mx-auto px-4 sm:px-6">
      <SectionHeading title="Strangers in. Pipeline out." sub="Five things I do, in the order a lead moves through them." />
      <ol className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {services.map((s, i) => (
          <li key={s.title} className="hubspot-card p-6 flex flex-col">
            <p className="text-sm font-bold text-hubspot-orange mb-2">{i + 1}</p>
            <h3 className="text-xl font-semibold text-professional-navy mb-3">{s.title}</h3>
            <p className="text-base text-professional-navy/80 leading-relaxed mb-5 flex-1">{s.body}</p>
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-professional-navy">
              {s.steps.map((step, j) => (
                <span key={step} className="flex items-center gap-2">
                  <span className="rounded-md bg-light-gray border border-blue-gray/30 px-2.5 py-1">{step}</span>
                  {j < s.steps.length - 1 && <span aria-hidden="true" className="text-blue-gray">→</span>}
                </span>
              ))}
            </div>
          </li>
        ))}
      </ol>
    </div>
  </section>
);
export default WhatIDo;
