import React, { useEffect } from 'react';
import { Cursor, FloatingUrgencyWidget, NotificationToast } from './components';
import { Nav, Hero, Marquee, Philosophy, Spotlight1, Spotlight2 } from './sections';
import { Gallery, Craft, Materials, Safety, Testimonials, SizeGuide, FAQ, Newsletter, Footer } from './sections2';
import { Comparison, ImmersiveExperience, Journal, ImageParallaxShowcase } from './sections3';

export default function App() {
  useEffect(() => {
    document.documentElement.style.scrollBehavior = 'smooth';
  }, []);

  return (
    <div className="bg-[#f7f5f0] text-[#2c2c2a] min-h-screen font-sans selection:bg-[#d3c5b4] selection:text-[#2c2c2a] relative">
      <Cursor />
      <NotificationToast />
      <Nav />
      {/* <FloatingUrgencyWidget /> - Omitted for cleaner UI unless requested */}
      <main>
        <Hero />
        <Marquee />
        <Philosophy />
        <Spotlight1 />
        <Spotlight2 />
        <ImmersiveExperience />
        <Gallery />
        <Materials />
        <Craft />
        <Safety />
        <Testimonials />
        <Comparison />
        <Journal />
        <ImageParallaxShowcase />
        <SizeGuide />
        <FAQ />
        <Newsletter />
      </main>
      <Footer />
    </div>
  );
}

