import { Mail, Linkedin } from "lucide-react";
import { contact } from "@/data/site";

const Closing = () => (
  <section id="contact" className="section-spacing bg-pattern-dark text-center">
    <div className="container mx-auto px-4 sm:px-6 max-w-3xl">
      <h2 className="text-h2 text-white mb-5">Hiring for demand gen? Let's talk.</h2>
      <p className="text-body text-white/85 mb-8">
        I'm looking for a senior demand gen or growth role where I own pipeline and also get to build the system that
        produces it. Calgary hybrid or remote across Canada.
      </p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <a
          href={`mailto:${contact.email}`}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-hubspot-orange px-7 py-3 text-base font-semibold text-white hover:opacity-90 transition-opacity"
        >
          <Mail className="h-5 w-5" /> Email me
        </a>
        <a
          href={contact.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-white/70 px-7 py-3 text-base font-semibold text-white hover:bg-white/10 transition-colors"
        >
          <Linkedin className="h-5 w-5" /> Connect on LinkedIn
        </a>
      </div>
      <p className="mt-8 text-sm text-white/70">
        {contact.email} · {contact.linkedinLabel} · {contact.location}
      </p>
    </div>
  </section>
);
export default Closing;
