import { Mail, MapPin, Phone } from 'lucide-react';
import LeadForm from './LeadForm';
import { useSiteContent } from '../content/siteContent';

export default function Contact() {
  const { company, sectionImages } = useSiteContent();

  return (
    <section className="section-space pb-20">
      <div className="container-main grid gap-6 lg:grid-cols-[0.88fr_1.12fr]">
        <aside className="panel-light p-6 md:p-8">
          <p className="section-kicker">Contact</p>
          <h2 className="section-title mt-3">Let’s scope your next software build</h2>
          <p className="section-copy mt-4">
            Share your target launch timeline, current stack, and major blockers. We will respond with practical next steps and a realistic implementation approach.
          </p>

          <div className="mt-6 grid gap-3 text-sm text-brandInk">
            <p className="inline-flex items-center gap-2">
              <Phone size={16} className="text-brandPrimary" />
              {company.phone}
            </p>
            <p className="inline-flex items-center gap-2">
              <Mail size={16} className="text-brandPrimary" />
              {company.email}
            </p>
            <p className="inline-flex items-center gap-2">
              <MapPin size={16} className="text-brandPrimary" />
              {company.headquarters}
            </p>
          </div>

          <img
            src={sectionImages.contactSupport}
            alt="Support specialist assisting client over computer"
            className="section-photo mt-6"
            loading="lazy"
          />
        </aside>

        <div className="panel-light p-6 md:p-8">
          <LeadForm compact />
        </div>
      </div>
    </section>
  );
}
