import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const MotionDiv = motion.div;

export default function PageHero({
  eyebrow,
  title,
  description,
  image,
  imageAlt = 'Technology team at work',
  primary,
  secondary,
}) {
  return (
    <section className="page-hero section-space">
      <div className="container-main grid gap-10 lg:grid-cols-[1fr_0.95fr] lg:items-center">
        <MotionDiv
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
        >
          {eyebrow && <p className="section-kicker">{eyebrow}</p>}
          <h1 className="hero-title mt-4">{title}</h1>
          <p className="hero-copy mt-5">{description}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            {primary && (
              <Link to={primary.path} className="btn-main">
                {primary.label}
              </Link>
            )}
            {secondary && (
              <Link to={secondary.path} className="btn-soft">
                {secondary.label}
              </Link>
            )}
          </div>
        </MotionDiv>

        <MotionDiv
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.1 }}
          className="visual-panel"
        >
          <img src={image} alt={imageAlt} className="hero-photo" loading="lazy" />
        </MotionDiv>
      </div>
    </section>
  );
}
