import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useSiteContent } from '../content/siteContent';

const MotionArticle = motion.article;

export default function Pricing() {
  const { engagementModels } = useSiteContent();

  return (
    <section className="section-space">
      <div className="container-main">
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="section-kicker">Models</p>
            <h2 className="section-title mt-3">Flexible engagement options for different business stages</h2>
          </div>
          <Link to="/models" className="text-sm font-semibold text-brandPrimary hover:text-brandInk">
            Compare all models
          </Link>
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          {engagementModels.map((model, index) => (
            <MotionArticle
              key={model.name}
              className="panel-light p-6"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: index * 0.06 }}
            >
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brandPrimary">{model.timeline}</p>
              <h3 className="mt-2 font-display text-2xl text-brandInk">{model.name}</h3>
              <p className="mt-2 text-sm font-semibold text-brandInk">{model.pricing}</p>
              <p className="mt-2 text-sm text-brandMuted">{model.idealFor}</p>
            </MotionArticle>
          ))}
        </div>
      </div>
    </section>
  );
}
