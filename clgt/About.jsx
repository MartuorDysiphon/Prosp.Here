import React from 'react';
import styles from './About.module.css';

const pillars = [
  {
    title: 'Exposure',
    description: 'Timely, accurate information about career paths, bursaries and industry requirements, delivered before deadlines close.'
  },
  {
    title: 'Education',
    description: 'Practical training, CV workshops and academic resources that turn classroom knowledge into career readiness.'
  },
  {
    title: 'Mentorship',
    description: 'Direct access to professionals who have navigated the same path and understand the South African context.'
  },
  {
    title: 'Access',
    description: 'Connections to internships, graduate programmes and professional networks that would otherwise stay out of reach.'
  },
  {
    title: 'Inclusion',
    description: 'Intentional space for women, underrepresented groups and students from every background and province.'
  }
];

const About = () => {
  return (
    <section id="about" className={styles.about}>
      <div className="container">
        <div className={styles.header}>
          <span className="eyebrow">Who we are</span>
          <h2 className={styles.title}>Built in a tutorial room at Wits.<br />Made for every student in South Africa.</h2>
        </div>

        <div className={styles.originGrid}>
          <div className={styles.originCol}>
            <span className={styles.originLabel}>The origin</span>
            <p>
              Late 2024. Yolisa and Midge were final-year BCom Accounting students at Wits.
              Both were about to graduate, and neither knew when to apply for vacation work,
              how to tell SAICA from ACCA, or which bursaries had already closed.
            </p>
            <p>
              They realised that if it was this hard for them at Wits, students in Mthatha,
              Kimberley or Limpopo had no chance. So they decided to build the thing they
              wished they had.
            </p>
          </div>
          <div className={styles.originCol}>
            <span className={styles.originLabel}>What we believe</span>
            <blockquote className={styles.beliefQuote}>
              Information should be free. Mentorship should be accessible. No student should
              navigate this profession alone.
            </blockquote>
            <p>
              Prosp.Here exists to remove the gatekeeping by connecting students across South
              Africa with real professionals, real opportunities and real guidance. No fees,
              no barriers.
            </p>
          </div>
        </div>

        <div className={styles.pillarsSection}>
          <div className={styles.sectionHeader}>
            {/* <span className={styles.eyebrow}>Our framework</span> */}
            <h2>Five pillars that guide everything we do</h2>
          </div>
          <div className={styles.pillarsGrid}>
            {pillars.map((pillar) => (
              <div key={pillar.title} className={styles.pillar}>
                <h3>{pillar.title}</h3>
                <p>{pillar.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.closing}>
          <p>Prosp.Here started in a Wits tutorial room. Now we walk the journey with students across South Africa.</p>
        </div>
      </div>
    </section>
  );
};

export default About;