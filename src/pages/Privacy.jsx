import LegalPage from '../components/LegalPage';
import { useSiteContent } from '../content/siteContent';

export default function PrivacyPage() {
  const { pageHeroImages, privacySections } = useSiteContent();

  return (
    <LegalPage
      eyebrow="Privacy"
      title="Privacy Notice"
      description="This page explains what information we collect, how it is used, and how we protect communication data shared with Josla Tech."
      image={pageHeroImages.privacy}
      imageAlt="Cybersecurity visual with encrypted data"
      sections={privacySections}
    />
  );
}
