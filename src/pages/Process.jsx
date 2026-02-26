import { motion } from 'framer-motion';
import PageHero from '../components/PageHero';
import { useSiteContent } from '../content/siteContent';

const MotionArticle = motion.article;

export default function ProcessPage() {
  const { deliveryArtifacts, pageHeroImages, processSteps } = useSiteContent();

  return (
    <>
      <PageHero
        eyebrow="Process"
        title="A practical software delivery process with full transparency"
        description="Our execution model keeps business and technical teams aligned from planning through launch, while maintaining quality and speed."
        image={pageHeroImages.process}
        imageAlt="Project planning and workflow board"
        primary={{ label: 'Discuss Your Timeline', path: '/contact' }}
        secondary={{ label: 'See Project Work', path: '/work' }}
      />

      <section className="section-space">
        <div className="container-main grid gap-4 md:grid-cols-2 xl:grid-cols-5">
          {processSteps.map((step, index) => (
            <MotionArticle
              key={step.title}
              className="panel-light p-5"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.38, delay: index * 0.06 }}
            >
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brandPrimary">{step.step}</p>
              <h2 className="mt-2 font-display text-xl text-brandInk">{step.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-brandMuted">{step.detail}</p>
            </MotionArticle>
          ))}
        </div>
      </section>

      <section className="section-space">
        <div className="container-main panel-light p-6 md:p-8">
          <p className="section-kicker">Delivery Artifacts</p>
          <h2 className="section-title mt-3">What your team receives during implementation</h2>
          <div className="mt-6 grid gap-3 md:grid-cols-2">
            {deliveryArtifacts.map((artifact) => (
              <p key={artifact} className="rounded-xl border border-brandLine bg-white px-4 py-3 text-sm text-brandInk">
                {artifact}
              </p>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
