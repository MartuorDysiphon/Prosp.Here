import React, { useEffect, useState } from 'react';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Hero from './pages/Hero/Hero';
import Audience from './pages/Audience/Audience';
import About from './pages/About/About';
import Compass from './pages/Compass/Compass';
import Sessions from './pages/Sessions/Sessions';
import Team from './pages/Team/Team';
import Principles from './pages/Principles/Principles';
import Blog from './pages/Blog/Blog';
import Testimonials from './pages/Testimonials/Testimonials';
import Contact from './pages/Contact/Contact';
import FAQ from './pages/FAQ/FAQ';

const SECTIONS = ['home', 'about', 'compass', 'sessions', 'professionals', 'blog', 'contact', 'faq'];

function App() {
  const [activeSection, setActiveSection] = useState('home');

  // scroll spy for the navbar highlight
  useEffect(() => {
    const handleScroll = () => {
      const position = window.scrollY + 120;
      for (const id of SECTIONS) {
        const el = document.getElementById(id);
        if (el && position >= el.offsetTop && position < el.offsetTop + el.offsetHeight) {
          setActiveSection(id);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // reveal on scroll, one observer for the whole page
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Navbar activeSection={activeSection} />
      <main id="main">
        <Hero />
        <Audience />
        <About />
        <Compass />
        <Sessions />
        <Team />
        <Principles />
        <Blog />
        <Testimonials />
        <Contact />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}

export default App;