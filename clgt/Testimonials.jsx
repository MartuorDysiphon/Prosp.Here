import React from 'react';
import styles from './Testimonials.module.css';
import katlegoImage from '../../assets/testimonials/kat.jpg';

// Add an object here and the grid lays it out automatically.
const testimonials = [
  {
    id: 1,
    name: 'Katlego MJ',
    role: 'Software Engineer, Bloemfontein',
    image: katlegoImage,
    quote: 'Prosp.Here will give people a roadmap to navigate SAICA articles while connecting them with chartered accountants who look like them. This is the community we need in Mzansi.'
  }
];

const Testimonials = () => (
  <section id="testimonials" className={`${styles.wrap} section-wrap`}>
    <div className="container">
      <div className={styles.head}>
        <h2 className="section-heading">What our community says.</h2>
        <p className="section-sub">
          Real stories from students and professionals who have walked with us.
        </p>
      </div>

      <div className={styles.grid}>
        {testimonials.map((t) => (
          <figure key={t.id} className={styles.card}>
            <blockquote>{'\u201C'}{t.quote}{'\u201D'}</blockquote>
            <figcaption>
              <img src={t.image} alt="" loading="lazy" decoding="async" />
              <span>
                <strong>{t.name}</strong>
                {t.role}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  </section>
);

export default Testimonials;