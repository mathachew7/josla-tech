import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useSiteContent } from '../content/siteContent';

const MotionArticle = motion.article;

export default function HowItWorks() {
  const { processSteps } = useSiteContent();

  return (
    <section className="section-space">
      <div className="container-main">
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="section-kicker">Process</p>
            <h2 className="section-title mt-3">A clear roadmap from discovery to optimization</h2>
          </div>
          <Link to="/process" className="text-sm font-semibold text-brandPrimary hover:text-brandInk">
            See full delivery process
          </Link>
        </div>

        <div className="relative grid gap-4 lg:grid-cols-5">
          {processSteps.map((step, index) => (
            <MotionArticle
              key={step.title}
              className="panel-light p-5"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: index * 0.06 }}
            >
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brandPrimary">{step.step}</p>
              <h3 className="mt-2 font-display text-xl text-brandInk">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-brandMuted">{step.detail}</p>
            </MotionArticle>
          ))}
        </div>
      </div>
    </section>
  );
}
