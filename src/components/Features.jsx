import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useSiteContent } from '../content/siteContent';

const MotionArticle = motion.article;

export default function Features() {
  const { services } = useSiteContent();

  return (
    <section className="section-space">
      <div className="container-main">
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="section-kicker">Services</p>
            <h2 className="section-title mt-3">Engineering, cloud, AI, and modernization services</h2>
          </div>
          <Link to="/services" className="inline-flex items-center gap-2 text-sm font-semibold text-brandPrimary hover:text-brandInk">
            View all capabilities
            <ArrowUpRight size={15} />
          </Link>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service, index) => (
            <MotionArticle
              key={service.title}
              className="panel-light p-6"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: index * 0.06 }}
            >
              <h3 className="font-display text-2xl text-brandInk">{service.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-brandMuted">{service.summary}</p>
              <ul className="mt-4 space-y-2 text-sm text-brandInk/90">
                {service.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2">
                    <span className="mt-[8px] h-1.5 w-1.5 rounded-full bg-brandSecondary" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </MotionArticle>
          ))}
        </div>
      </div>
    </section>
  );
}
