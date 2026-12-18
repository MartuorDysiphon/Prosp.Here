import React from 'react';
import styles from './Hero.module.css';
import roadImage from '../../assets/road.png';

const scrollToSection = (e, id) => {
  e.preventDefault();
  document.querySelector(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
};

const Hero = () => (
  <section id="home" className={styles.hero}>
    <div className="container">
      <div className={styles.heroGrid}>
        <div className={styles.heroCopy}>
          A South African non-profit for students
          <h1 className={styles.title}>Your route into a career, whatever you study.</h1>
          <p className={styles.description}>
            Prosp.Here connects students with bursaries, university guidance,
            free live sessions and mentors already working in industry.
            From Wits to Mthatha, Kimberley to Limpopo.
          </p>
          <div className={styles.ctas}>
            <a href="#compass" className="btn-primary" onClick={(e) => scrollToSection(e, '#compass')}>
              Try Varsity Compass
            </a>
            <a href="#about" className="btn-outline" onClick={(e) => scrollToSection(e, '#about')}>
              How we work
            </a>
          </div>
        </div>
        <div className={styles.heroVisual}>
          <img src={roadImage} alt="Students on the road into their careers" fetchpriority="high" decoding="async" />
          <div className={styles.floatChip}>
            <span>Mentorship, without gatekeeping</span>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default Hero;
