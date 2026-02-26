import Hero from '../components/Hero';
import WhoAreWe from '../components/WhoAreWe';
import Features from '../components/Features';
import HowItWorks from '../components/HowItWorks';
import CaseStudies from '../components/CaseStudies';
import Pricing from '../components/Pricing';
import Team from '../components/Team';
import Contact from '../components/Contact';
import ClientsReviews from '../components/ClientsReviews';

export default function Home() {
  return (
    <>
      <Hero />
      <WhoAreWe />
      <Features />
      <HowItWorks />
      <CaseStudies />
      <ClientsReviews />
      <Pricing />
      <Team />
      <Contact />
    </>
  );
}
