import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { useSiteContent } from '../content/siteContent';

const MotionArticle = motion.article;

function renderStars(rating) {
  return Array.from({ length: 5 }, (_, index) => (
    <Star
      key={`${rating}-${index}`}
      size={14}
      className={index < rating ? 'fill-amber-400 text-amber-400' : 'text-slate-300'}
    />
  ));
}

export default function ClientsReviews() {
  const { clientLogos, clientReviews } = useSiteContent();

  return (
    <section className="section-space">
      <div className="container-main">
        <div className="panel-light p-6 md:p-8">
          <p className="section-kicker">Clients & Reviews</p>
          <h2 className="section-title mt-3">Trusted by product teams across industries</h2>

          <div className="mt-6 flex flex-wrap gap-2">
            {clientLogos.map((client) => (
              <span key={client} className="chip chip-bright text-xs">
                {client}
              </span>
            ))}
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {clientReviews.map((review, index) => (
              <MotionArticle
                key={review.name}
                className="rounded-2xl border border-brandLine bg-white p-5"
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
              >
                <div className="flex items-center gap-1">
                  {renderStars(review.rating)}
                </div>
                <p className="mt-3 text-sm leading-relaxed text-brandInk">“{review.review}”</p>
                <p className="mt-4 text-sm font-semibold text-brandPrimary">{review.name}</p>
                <p className="text-xs text-brandMuted">{review.role}</p>
              </MotionArticle>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
