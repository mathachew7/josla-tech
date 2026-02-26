import { motion } from 'framer-motion';
import { useSiteContent } from '../content/siteContent';

const MotionArticle = motion.article;

export default function Team() {
  const { sectionImages, testimonials } = useSiteContent();

  return (
    <section className="section-space">
      <div className="container-main grid gap-6 lg:grid-cols-[0.92fr_1.08fr]">
        <div className="panel-light p-6 md:p-8">
          <p className="section-kicker">Client Voice</p>
          <h2 className="section-title mt-3">Delivery quality that earns long-term product trust</h2>
          <p className="section-copy mt-4">
            We align with your internal team rhythm, communicate clearly, and stay accountable for the software quality we deliver into production.
          </p>
          <img
            src={sectionImages.testimonials}
            alt="Engineering team collaboration in office"
            className="section-photo mt-6"
            loading="lazy"
          />
        </div>

        <div className="grid gap-4">
          {testimonials.map((item, index) => (
            <MotionArticle
              key={item.author}
              className="panel-light p-6"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: index * 0.06 }}
            >
              <p className="text-lg leading-relaxed text-brandInk">“{item.quote}”</p>
              <p className="mt-4 text-sm font-semibold text-brandPrimary">{item.author}</p>
            </MotionArticle>
          ))}
        </div>
      </div>
    </section>
  );
}
