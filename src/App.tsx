import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './App.css';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import WhyHireUs from './components/WhyHireUs';
import Services from './components/Services';
import Showreel from './components/Showreel';
import Testimonials from './components/Testimonials';
import ContactForm from './components/ContactForm';
import ContactCTA from './components/ContactCTA';
import Footer from './components/Footer';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const mainRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Refresh ScrollTrigger after layout
    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 500);

    return () => {
      clearTimeout(timer);
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <div ref={mainRef} className="app">
      <Navbar />
      <Hero />
      <Marquee />
      <WhyHireUs />
      <Services />
      <Marquee />
      <Showreel />
      <Testimonials />
      <ContactForm />
      <ContactCTA />
      <Footer />
    </div>
  );
}

export default App;
