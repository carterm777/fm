import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import TrustBadges from './components/TrustBadges.jsx';
import CtaBand from './components/CtaBand.jsx';
import WhyUs from './components/WhyUs.jsx';
import Services from './components/Services.jsx';
import Coverage from './components/Coverage.jsx';
import Story from './components/Story.jsx';
import Faq from './components/Faq.jsx';
import FinalCta from './components/FinalCta.jsx';
import Footer from './components/Footer.jsx';
import StickyCall from './components/StickyCall.jsx';

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <Header />

      <main id="main">
        <Hero />

        {/* Fixed position: directly below the hero, never inside it. */}
        <TrustBadges />

        <CtaBand
          variant="edge"
          kicker="No Job Too Small"
          line="One flickering fixture or a whole building — same crew, same licensing."
        />

        <WhyUs />

        <CtaBand
          variant="dark"
          kicker="Quotes"
          line="Tell us what the space is doing and we'll price the fix, not the upsell."
        />

        <Services />

        <CtaBand
          variant="flood"
          kicker="Ready When You Are"
          line="Talk to a Master Electrician about your building."
        />

        <Coverage />
        <Story />
        <Faq />
        <FinalCta />
      </main>

      <Footer />
      <StickyCall />
    </>
  );
}
