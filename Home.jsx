import React, { useEffect } from 'react';
import AgeVerification from './AgeVerification';
import Navbar from './Navbar';
import HeroSection from './HeroSection';
import AboutBenefitsSection from './AboutBenefitsSection';
import FAQSection from './FAQSection';
import ContactSection from './ContactSection';
import LocationSection from './LocationSection';
import Footer from './Footer';

export default function Home() {
  useEffect(() => {
    const sectionId = sessionStorage.getItem('scrollTo');
    if (sectionId) {
      sessionStorage.removeItem('scrollTo');
      const tryScroll = (attempts = 0) => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        } else if (attempts < 10) {
          setTimeout(() => tryScroll(attempts + 1), 150);
        }
      };
      setTimeout(() => tryScroll(), 300);
    }
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <AgeVerification />
      <Navbar />
      <HeroSection />
      <AboutBenefitsSection />
      <FAQSection />
      <ContactSection />
      <LocationSection />
      <Footer />
    </div>
  );
}
