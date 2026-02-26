import PageHero from './PageHero';

export default function LegalPage({
  eyebrow,
  title,
  description,
  image,
  imageAlt = 'Technology compliance background',
  sections,
}) {
  return (
    <>
      <PageHero
        eyebrow={eyebrow}
        title={title}
        description={description}
        image={image}
        imageAlt={imageAlt}
        primary={{ label: 'Contact Team', path: '/contact' }}
        secondary={{ label: 'Back Home', path: '/' }}
      />

      <section className="section-space pb-20">
        <div className="container-main grid gap-4">
          {sections.map((section) => (
            <article key={section.title} className="panel-light p-6">
              <h2 className="font-display text-2xl text-brandInk">{section.title}</h2>
              <ul className="mt-4 space-y-2 text-sm text-brandMuted">
                {section.points.map((point) => (
                  <li key={point} className="flex gap-2">
                    <span className="mt-[8px] h-1.5 w-1.5 rounded-full bg-brandPrimary" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
