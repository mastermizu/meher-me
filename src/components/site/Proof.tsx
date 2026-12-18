import recommendations from "@/data/linkedin-recommendations";
import { certifications, tools, contact } from "@/data/site";
import SectionHeading from "./SectionHeading";

const Proof = () => (
  <section id="recommendations" className="section-spacing bg-pattern-accent">
    <div className="container mx-auto px-4 sm:px-6">
      <SectionHeading title="Don't take my word for it." sub="Four recommendations from my LinkedIn profile." />
      <div className="grid gap-6 md:grid-cols-2">
        {recommendations.map((r) => (
          <figure key={r.name} className="hubspot-card p-6 flex flex-col">
            <blockquote className="text-base text-professional-navy/90 leading-relaxed flex-1">“{r.quote}”</blockquote>
            <figcaption className="mt-5 flex items-center gap-3">
              {r.profileImage && (
                <img src={r.profileImage} alt="" loading="lazy" className="h-11 w-11 rounded-full object-cover" />
              )}
              <span>
                <span className="block font-semibold text-professional-navy">{r.name}</span>
                <span className="block text-sm text-blue-gray">{r.position}</span>
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
      <p className="text-center mt-6">
        <a
          href={`${contact.linkedin}/details/recommendations/`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-semibold text-hubspot-blue underline underline-offset-4 hover:text-hubspot-orange"
        >
          Read them on LinkedIn
        </a>
      </p>

      <div className="grid gap-10 lg:grid-cols-2 mt-16">
        <div>
          <h3 className="text-2xl font-semibold text-professional-navy mb-5">Certified in the tools I use.</h3>
          <ul className="space-y-2">
            {certifications.map((c) => (
              <li key={c} className="hubspot-card px-4 py-3 text-base text-professional-navy">{c}</li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-2xl font-semibold text-professional-navy mb-2">The stack I work in.</h3>
          <p className="text-base text-blue-gray mb-5">The tools I use every week, grouped by job.</p>
          <dl className="space-y-4">
            {tools.map((t) => (
              <div key={t.job} className="hubspot-card px-4 py-3">
                <dt className="text-xs font-semibold uppercase tracking-wide text-blue-gray mb-2">{t.job}</dt>
                <dd className="flex flex-wrap gap-2">
                  {t.items.map((i) => (
                    <span key={i} className="rounded-md bg-light-gray px-2.5 py-1 text-sm font-medium text-professional-navy">{i}</span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  </section>
);
export default Proof;
