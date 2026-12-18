import React from 'react';
import styles from './Hero.module.css';
import roadImage from '../../assets/road.png';

const scrollToSection = (e, id) => {
  e.preventDefault();
  // scroll-padding-top in index.css handles the sticky navbar offset
  document.querySelector(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
};

const Hero = () => (
  <section id="home" className={styles.hero}>
    <div className="container">
      <p className={styles.eyebrow}>A South African non-profit for students</p>
      <h1 className={styles.title}>Your route into a career, whatever you study.</h1>
      <p className={styles.description}>
        Prosp.Here connects students with bursaries, university guidance, free live
        sessions and mentors already working in industry. From Wits to Mthatha,
        Kimberley to Limpopo. Free, always.
      </p>
      <div className={styles.ctas}>
        <a href="#compass" className="btn-primary" onClick={(e) => scrollToSection(e, '#compass')}>
          Try Varsity Compass
        </a>
        <a href="#about" className="btn-outline" onClick={(e) => scrollToSection(e, '#about')}>
          How we work
        </a>
      </div>

      <div className={styles.visual}>
        {/* no reveal animation here: this image is the largest paint on the page */}
        <img
          src={roadImage}
          alt="Students on the road into their careers"
          fetchpriority="high"
          decoding="async"
        />
      </div>
    </div>
  </section>
);

export default Hero;