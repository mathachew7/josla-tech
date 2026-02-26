import { motion } from 'framer-motion';
import PageHero from '../components/PageHero';
import { useSiteContent } from '../content/siteContent';

const MotionArticle = motion.article;

export default function WorkPage() {
  const { caseStudies, pageHeroImages, testimonials } = useSiteContent();

  return (
    <>
      <PageHero
        eyebrow="Work"
        title="Software outcomes backed by measurable impact"
        description="Our delivery portfolio covers product modernization, cloud reliability, and AI-enabled workflows with real operational improvements."
        image={pageHeroImages.work}
        imageAlt="Software developer working on application code"
        primary={{ label: 'Start Your Project', path: '/contact' }}
        secondary={{ label: 'Review Models', path: '/models' }}
      />

      <section className="section-space">
        <div className="container-main grid gap-4 lg:grid-cols-3">
          {caseStudies.map((study, index) => (
            <MotionArticle
              key={study.title}
              className="panel-light overflow-hidden"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: index * 0.06 }}
            >
              <img src={study.image} alt={study.title} className="h-56 w-full border-b border-brandLine object-cover" loading="lazy" />
              <div className="p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brandPrimary">{study.sector}</p>
                <h2 className="mt-2 font-display text-2xl text-brandInk">{study.title}</h2>
                <p className="mt-3 text-sm font-semibold text-brandInk">{study.result}</p>
                <ul className="mt-4 space-y-2 text-sm text-brandMuted">
                  {study.highlights.map((highlight) => (
                    <li key={highlight} className="flex gap-2">
                      <span className="mt-[8px] h-1.5 w-1.5 rounded-full bg-brandAccent" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </MotionArticle>
          ))}
        </div>
      </section>

      <section className="section-space">
        <div className="container-main grid gap-4 md:grid-cols-2">
          {testimonials.map((quote, index) => (
            <MotionArticle
              key={quote.author}
              className="panel-light p-6"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
            >
              <p className="text-lg leading-relaxed text-brandInk">“{quote.quote}”</p>
              <p className="mt-4 text-sm font-semibold text-brandPrimary">{quote.author}</p>
            </MotionArticle>
          ))}
        </div>
      </section>
    </>
  );
}
