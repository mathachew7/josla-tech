import { motion } from 'framer-motion';
import { useSiteContent } from '../content/siteContent';

const MotionArticle = motion.article;

export default function WhoAreWe() {
  const { businessPillars, sectionImages } = useSiteContent();

  return (
    <section className="section-space">
      <div className="container-main grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="panel-light p-6 md:p-8">
          <p className="section-kicker">Why Teams Pick Us</p>
          <h2 className="section-title mt-3">A real IT product team, not a handoff-heavy vendor model</h2>
          <p className="section-copy mt-4">
            We operate as a core extension of your product and engineering organization with direct ownership of architecture, implementation quality, and release outcomes.
          </p>
          <img
            src={sectionImages.about}
            alt="Software development team discussing architecture"
            className="section-photo mt-6"
            loading="lazy"
          />
        </div>

        <div className="grid gap-4">
          {businessPillars.map((pillar, index) => (
            <MotionArticle
              key={pillar.title}
              className="panel-light p-6"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.42, delay: index * 0.08 }}
            >
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brandPrimary">0{index + 1}</p>
              <h3 className="mt-2 font-display text-2xl text-brandInk">{pillar.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-brandMuted">{pillar.copy}</p>
            </MotionArticle>
          ))}
        </div>
      </div>
    </section>
  );
}
