import React from 'react';
import styles from './Principles.module.css';

const Principles = () => (
  <div className="container">
    <div className={styles.panel}>
      <div className={styles.header}>
        <span className="eyebrow" style={{ color: '#E8934A' }}>Our principles</span>
        <h2>Mission, vision and the thread between them.</h2>
      </div>
      <div className={styles.grid}>
        <div className={styles.card}>
          <h3>Mission</h3>
          <p>To expose, educate, mentor and empower individuals across all stages of the accounting and finance journey, while promoting diversity, inclusion and professional excellence.</p>
        </div>
        <div className={styles.card}>
          <h3>Vision</h3>
          <p>To build the most inclusive and supportive accounting and finance community in South Africa, where young people from all backgrounds can access information, mentorship, and opportunities.</p>
        </div>
        <div className={styles.card}>
          <h3>Theme</h3>
          <p>"No gatekeeping. Just access." Breaking down barriers between students and the accounting profession, one connection at a time.</p>
        </div>
      </div>
    </div>
  </div>
);

export default Principles;
