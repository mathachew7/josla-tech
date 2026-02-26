import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero';
import { useSiteContent } from '../content/siteContent';

const MotionArticle = motion.article;

export default function Services() {
  const { industries, pageHeroImages, services } = useSiteContent();

  return (
    <>
      <PageHero
        eyebrow="Services"
        title="End-to-end IT services for modern product teams"
        description="From web and mobile engineering to cloud operations and AI feature delivery, we build software that performs in production."
        image={pageHeroImages.services}
        imageAlt="Developer coding in an IDE"
        primary={{ label: 'Talk to Our Team', path: '/contact' }}
        secondary={{ label: 'View Process', path: '/process' }}
      />

      <section className="section-space">
        <div className="container-main grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service, index) => (
            <MotionArticle
              key={service.title}
              className="panel-light p-6"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
            >
              <h2 className="font-display text-2xl text-brandInk">{service.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-brandMuted">{service.summary}</p>
              <ul className="mt-4 space-y-2 text-sm text-brandInk">
                {service.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2">
                    <span className="mt-[8px] h-1.5 w-1.5 rounded-full bg-brandPrimary" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </MotionArticle>
          ))}
        </div>
      </section>

      <section className="section-space">
        <div className="container-main panel-light p-6 md:p-8">
          <p className="section-kicker">Industry Coverage</p>
          <h2 className="section-title mt-3">Technology delivery across high-demand sectors</h2>
          <div className="mt-6 flex flex-wrap gap-2">
            {industries.map((industry) => (
              <span key={industry} className="chip chip-bright">
                {industry}
              </span>
            ))}
          </div>
          <Link to="/contact" className="btn-main mt-8 inline-flex">
            Start a Project Discussion
          </Link>
        </div>
      </section>
    </>
  );
}
