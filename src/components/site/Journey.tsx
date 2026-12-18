import { journey, education } from "@/data/site";
import SectionHeading from "./SectionHeading";

const Journey = () => (
  <section id="journey" className="section-spacing bg-clean-white">
    <div className="container mx-auto px-4 sm:px-6 max-w-4xl">
      <SectionHeading title="From my own ad account to your pipeline." sub="Thirteen years, and each job added one piece of the funnel." />
      <ol className="relative border-l-2 border-hubspot-orange/40 ml-3 space-y-8">
        {journey.map((j) => (
          <li key={j.years + j.company} className="pl-8 relative">
            <span aria-hidden="true" className="absolute -left-[9px] top-1.5 h-4 w-4 rounded-full bg-hubspot-orange border-2 border-white" />
            <p className="text-sm font-semibold text-hubspot-orange">{j.years}</p>
            <h3 className="text-xl font-semibold text-professional-navy">{j.role}</h3>
            <p className="text-sm font-medium text-blue-gray mb-2">{j.company}</p>
            <p className="text-base text-professional-navy/80 leading-relaxed">{j.body}</p>
          </li>
        ))}
      </ol>
      <p className="mt-10 text-sm text-professional-navy/80 text-center">{education}</p>
    </div>
  </section>
);
export default Journey;
