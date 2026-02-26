import LegalPage from '../components/LegalPage';
import { useSiteContent } from '../content/siteContent';

export default function SecurityPage() {
  const { pageHeroImages, securitySections } = useSiteContent();

  return (
    <LegalPage
      eyebrow="Security"
      title="Security Overview"
      description="We apply layered security controls across development, infrastructure, and operations to protect systems and data."
      image={pageHeroImages.security}
      imageAlt="Network security visualization"
      sections={securitySections}
    />
  );
}
