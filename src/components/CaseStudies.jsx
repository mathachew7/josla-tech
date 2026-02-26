import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useSiteContent } from '../content/siteContent';

const MotionArticle = motion.article;

export default function CaseStudies() {
  const { caseStudies } = useSiteContent();

  return (
    <section className="section-space">
      <div className="container-main">
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="section-kicker">Work</p>
            <h2 className="section-title mt-3">Realistic outcomes from delivery programs</h2>
          </div>
          <Link to="/work" className="text-sm font-semibold text-brandPrimary hover:text-brandInk">
            Explore project stories
          </Link>
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          {caseStudies.map((item, index) => (
            <MotionArticle
              key={item.title}
              className="panel-light overflow-hidden"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: index * 0.06 }}
            >
              <img src={item.image} alt={item.title} className="h-44 w-full border-b border-brandLine object-cover" loading="lazy" />
              <div className="p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brandPrimary">{item.sector}</p>
                <h3 className="mt-2 font-display text-2xl text-brandInk">{item.title}</h3>
                <p className="mt-3 text-sm font-semibold text-brandInk">{item.result}</p>
                <ul className="mt-4 space-y-2 text-sm text-brandMuted">
                  {item.highlights.map((highlight) => (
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
      </div>
    </section>
  );
}
