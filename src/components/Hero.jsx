import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Sparkles } from 'lucide-react';
import { useSiteContent } from '../content/siteContent';

const MotionDiv = motion.div;

export default function Hero() {
  const { homeHero, trustMarks } = useSiteContent();

  return (
    <section className="page-hero section-space">
      <div className="container-main grid gap-10 lg:grid-cols-[1fr_0.95fr] lg:items-center">
        <MotionDiv
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
        >
          <p className="section-kicker">{homeHero.eyebrow}</p>
          <h1 className="hero-title mt-4">{homeHero.title}</h1>
          <p className="hero-copy mt-5">{homeHero.description}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/contact" className="btn-main">
              {homeHero.primaryCta}
            </Link>
            <Link to="/services" className="btn-soft">
              {homeHero.secondaryCta}
            </Link>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {homeHero.stats.map((item) => (
              <article key={item.label} className="stat-card">
                <p className="text-2xl font-bold text-brandInk">{item.value}</p>
                <p className="mt-1 text-xs uppercase tracking-[0.15em] text-brandMuted">{item.label}</p>
              </article>
            ))}
          </div>
        </MotionDiv>

        <MotionDiv
          className="visual-panel"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.62, delay: 0.14 }}
        >
          <img src={homeHero.image} alt={homeHero.imageAlt} className="hero-photo" loading="lazy" />
        </MotionDiv>
      </div>

      <div className="container-main mt-8">
        <div className="trust-bar">
          <p className="inline-flex items-center gap-2 text-sm font-semibold text-brandInk">
            <Sparkles size={16} className="text-brandAccent" />
            Built for teams that ship mission-critical software.
          </p>
          <div className="flex flex-wrap gap-2">
            {trustMarks.map((item) => (
              <span key={item} className="chip chip-bright">
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
