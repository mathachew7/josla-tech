import { motion } from 'framer-motion';
import PageHero from '../components/PageHero';
import { useSiteContent } from '../content/siteContent';

const MotionArticle = motion.article;

export default function ModelsPage() {
  const { engagementModels, pageHeroImages } = useSiteContent();

  return (
    <>
      <PageHero
        eyebrow="Models"
        title="Delivery models aligned to scope, speed, and ownership"
        description="Choose a model based on your software goals, timeline, and required engineering capacity."
        image={pageHeroImages.models}
        imageAlt="Product team in planning session"
        primary={{ label: 'Get a Model Recommendation', path: '/contact' }}
        secondary={{ label: 'See Delivery Process', path: '/process' }}
      />

      <section className="section-space">
        <div className="container-main grid gap-4 lg:grid-cols-3">
          {engagementModels.map((model, index) => (
            <MotionArticle
              key={model.name}
              className="panel-light p-6"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: index * 0.06 }}
            >
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brandPrimary">{model.timeline}</p>
              <h2 className="mt-2 font-display text-2xl text-brandInk">{model.name}</h2>
              <p className="mt-3 rounded-lg border border-brandLine bg-white px-3 py-2 text-sm font-semibold text-brandInk">
                {model.pricing}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-brandMuted">{model.idealFor}</p>
              <ul className="mt-4 space-y-2 text-sm text-brandInk">
                {model.inclusions.map((inclusion) => (
                  <li key={inclusion} className="flex gap-2">
                    <span className="mt-[8px] h-1.5 w-1.5 rounded-full bg-brandSecondary" />
                    <span>{inclusion}</span>
                  </li>
                ))}
              </ul>
            </MotionArticle>
          ))}
        </div>
      </section>
    </>
  );
}
