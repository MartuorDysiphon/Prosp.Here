import React from 'react';
import styles from './FAQ.module.css';

const faqs = [
  {
    q: 'Is Prosp.Here really free?',
    a: 'Yes. Guidance, live sessions and mentorship are free for students. We are a South African non-profit initiative and there are no fees or hidden costs.'
  },
  {
    q: 'Do I have to study accounting or finance?',
    a: 'No. Our roots and many of our mentors are in accounting and finance, but the community is open to students from every field and every university or college.'
  },
  {
    q: 'How accurate is Varsity Compass?',
    a: 'It works out your Admission Point Score from your final subject percentages and suggests universities and qualifications that may suit you. It is a guide only, so always confirm requirements and deadlines with each institution.'
  },
  {
    q: 'How do I join a live session?',
    a: 'Sessions are announced on this site. When none are open you can leave your email on the waitlist and we will send you an invite as soon as bookings open.'
  },
  {
    q: 'How do I get a mentor?',
    a: 'Message us through the contact form or WhatsApp. Tell us what you study and what you want to achieve, and we will point you to the right person.'
  },
  {
    q: 'I am an employer or a lecturer. How can I get involved?',
    a: 'Write to prosp.hereteam@gmail.com or use the contact form. We welcome employers who offer vacation work, internships and graduate roles, and lecturers who want to refer students or invite guest speakers.'
  },
  {
    q: 'Can I sponsor or fund the work?',
    a: 'Yes. Sponsors and funders help us keep everything free for students. Get in touch and we will talk through how support is used and how we can work together.'
  },
  {
    q: 'What do you do with my details?',
    a: 'We use your email address or number only to reply to you or to send the session invites you asked for.'
  }
];

const schema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map(({ q, a }) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: { '@type': 'Answer', text: a }
  }))
};

const FAQ = () => (
  <section id="faq" className={`${styles.wrap} section-wrap`}>
    <div className="container">
      <div className={styles.layout}>
        <div className={styles.intro}>
          <h2 className="section-heading">Questions, answered.</h2>
          <p className="section-sub">
            Still unsure about something? Write to us and a real person replies within 24 hours.
          </p>
          <a href="#contact" className={`btn-outline ${styles.cta}`}>Ask us directly</a>
        </div>

        <div className={styles.list}>
          {faqs.map(({ q, a }) => (
            <details key={q} className={styles.item}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </div>
    </div>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
  </section>
);

export default FAQ;