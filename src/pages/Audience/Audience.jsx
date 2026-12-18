import React from 'react';
import styles from './Audience.module.css';

const groups = [
  {
    title: 'Students',
    text: 'Every field, every campus, every province. Check which universities match your marks, hear about bursaries before they close, and learn from professionals in free live sessions.',
    cta: 'Try Varsity Compass',
    href: '#compass',
    lead: true
  },
  { title: 'Lecturers', text: 'Bring industry into your lecture hall. Point students to free guidance and invite working professionals to speak to your class.', cta: 'Get in touch', href: '#contact' },
  { title: 'Employers', text: 'Meet motivated students early. Share vacation work, internships and graduate roles with the people most ready for them.', cta: 'Share an opportunity', href: '#contact' },
  { title: 'Sponsors & funders', text: 'Help us keep access free. Support the sessions, mentorship and tools that reach students outside the big campuses.', cta: 'Start a conversation', href: '#contact' }
];

const Audience = () => (
  <section id="community" className="section-wrap">
    <div className="container">
      <div className={styles.head}>
        <span className="eyebrow">The community</span>
        <h2 className="section-heading">One community around every student.</h2>
        <p className="section-sub">Students come first. Everyone else here exists to make their path clearer.</p>
      </div>

      <div className={styles.grid}>
        {groups.map((g) => (
          <article key={g.title} className={`${styles.card} ${g.lead ? styles.lead : ''}`}>
            <div>
              <h3>{g.title}</h3>
              <p>{g.text}</p>
            </div>
            <a href={g.href} className={styles.link}>{g.cta} <i className="fas fa-arrow-right"></i></a>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default Audience;
