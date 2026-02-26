import LegalPage from '../components/LegalPage';
import { useSiteContent } from '../content/siteContent';

export default function TermsPage() {
  const { pageHeroImages, termsSections } = useSiteContent();

  return (
    <LegalPage
      eyebrow="Terms"
      title="Terms of Use"
      description="These terms define acceptable use of this website and the limits of informational content published by Josla Tech."
      image={pageHeroImages.terms}
      imageAlt="Business contract document on desk"
      sections={termsSections}
    />
  );
}
