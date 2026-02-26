import { Mail, MapPin, Phone } from 'lucide-react';
import PageHero from '../components/PageHero';
import LeadForm from '../components/LeadForm';
import { useSiteContent } from '../content/siteContent';

export default function ContactPage() {
  const { company, pageHeroImages, sectionImages } = useSiteContent();

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Talk with our team about your product and IT goals"
        description="Share your current platform challenges and required timeline. We will recommend a practical build path and team structure."
        image={pageHeroImages.contact}
        imageAlt="Technology team meeting around laptops"
        primary={{ label: 'Explore Services', path: '/services' }}
        secondary={{ label: 'See Delivery Models', path: '/models' }}
      />

      <section className="section-space pb-20">
        <div className="container-main grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <aside className="panel-light p-6 md:p-8">
            <p className="section-kicker">Direct Contact</p>
            <h2 className="section-title mt-3">We reply within one business day</h2>
            <p className="section-copy mt-4">
              Need urgent technical direction? Call directly. For project inquiries, submit the form with your stack details and target launch date.
            </p>

            <div className="mt-6 space-y-3 text-sm text-brandInk">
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

            <p className="mt-5 rounded-xl border border-brandLine bg-white px-4 py-3 text-sm text-brandMuted">
              Availability: <span className="font-semibold text-brandInk">{company.availability}</span>
            </p>

            <img
              src={sectionImages.contactSupport}
              alt="Client support and engineering handoff"
              className="section-photo mt-6"
              loading="lazy"
            />
          </aside>

          <div className="panel-light p-6 md:p-8">
            <p className="section-kicker">Project Intake</p>
            <h2 className="section-title mt-3">Send your requirement details</h2>
            <LeadForm />
          </div>
        </div>
      </section>
    </>
  );
}
