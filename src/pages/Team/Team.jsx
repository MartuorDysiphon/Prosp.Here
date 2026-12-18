import React, { useState } from 'react';
import styles from './Team.module.css';

import yolisaImg from '../../assets/team/yolisa.jpg';
import midgeImg from '../../assets/team/midge.jpg';
import faimaImg from '../../assets/team/faima.jpg';
import divaImg from '../../assets/team/diva.jpeg';

const Team = () => {
  const [selectedFounder, setSelectedFounder] = useState(null);

  const founders = [
    {
      id: 1,
      name: 'Yolisa Sphambo',
      role: 'Founder & Chairperson',
      designation: 'ACCA Trainee',
      title: 'BCom Accounting, Wits University',
      location: 'Johannesburg, South Africa',
      description: 'Yolisa is a passionate advocate for accessible education and career guidance. She co-founded Prosp.Here to bridge the gap between aspiring accounting professionals and the industry. Her vision is a South Africa where every student has a mentor who looks like them.',
      hobbies: 'Running, cooking and writing — she is currently working on her own cookbook. A podcast devotee and former radio presenter.',
      funFact: 'She came up with the name Prosp.Here — merging "prosper" and "here", for students to prosper right here in South Africa.',
      quote: 'The future belongs to those who prepare for it today.',
      image: yolisaImg
    },
    {
      id: 2,
      name: 'Midge Mtshweni',
      role: 'Vice Chairperson',
      designation: 'SAICA Trainee',
      title: 'BCom Accounting, Wits University',
      location: 'Johannesburg, South Africa',
      description: 'Beyond her journey in audit and finance, Midge values meaningful conversation, mentorship and spaces where people feel seen and heard. She believes exposure and intentional networking unlock opportunities and shape futures.',
      hobbies: 'Public speaking and debate, mentorship and youth empowerment, personal growth, and a good television series.',
      funFact: 'She is named after a car — the Mazda Midge.',
      quote: 'You may encounter many defeats, but you must not be defeated. Still, I rise.',
      image: midgeImg
    },
    {
      id: 3,
      name: 'Faima Shaikh',
      role: 'Secretary',
      designation: 'SAICA Student',
      title: 'Bachelor of Accounting Sciences, UNISA',
      location: 'Gqeberha, South Africa',
      description: 'Faima brings a distinctive perspective with her UNISA background and her passion for educational equity. She focuses on resources that are genuinely accessible to students from all walks of life, and her attention to detail keeps Prosp.Here sharp.',
      hobbies: 'Reading, travelling and creating content — anything that lets her explore ideas and express herself.',
      funFact: 'She speaks three languages fluently.',
      quote: 'When you decide you are not waiting to be saved, the universe starts meeting you halfway.',
      image: faimaImg
    },
    {
      id: 4,
      name: 'Diva Ugbobuaku',
      role: 'People Officer',
      designation: 'Professional Accountant (SA)',
      title: 'BCom Financial Sciences, University of Pretoria',
      location: 'Johannesburg, South Africa',
      description: 'Diva builds the connective tissue of Prosp.Here — coordinating mentorship programmes, supporting events and serving as the main point of contact so every member feels the community working for them.',
      hobbies: 'Padel enthusiast, parkrun regular, casual 5K runner and occasional blog writer.',
      funFact: 'She has travelled to all nine provinces of South Africa.',
      quote: 'If you want to gain momentum, begin by setting goals that are worthwhile but highly achievable. Master the basics, then practise them every day.',
      image: divaImg
    }
  ];

  return (
    <section id="professionals" className={`${styles.teamWrap} section-wrap`}>
      <div className="container">
        <div className={styles.teamHeader}>
          <h2 className="section-heading">Meet the team</h2>
          <p className={styles.teamSub}>
            The people behind Prosp.Here are accounting students & professionals who started this and kept building.
          </p>
        </div>

        <div className={styles.foundersGrid}>
          {founders.map((founder) => (
            <article
              key={founder.id}
              className={styles.founderCard}
              onClick={() => setSelectedFounder(founder)}
            >
              <div className={styles.founderImage}>
                <img src={founder.image} alt={founder.name} loading="lazy" />
              </div>
              <div className={styles.founderInfo}>
                <h4>{founder.name}</h4>
                <p className={styles.founderRole}>{founder.role}</p>
                <span className={styles.founderDesignation}>{founder.designation}</span>
              </div>
              <span className={styles.cardArrow} aria-hidden="true">
                <i className="fas fa-arrow-right"></i>
              </span>
            </article>
          ))}
        </div>
      </div>

      {selectedFounder && (
        <div className={styles.modalOverlay} onClick={() => setSelectedFounder(null)}>
          <div className={styles.founderModalContent} onClick={(e) => e.stopPropagation()}>
            <button
              className={styles.modalCloseBtn}
              onClick={() => setSelectedFounder(null)}
              aria-label="Close"
            >
              <i className="fas fa-times"></i>
            </button>

            <div className={styles.modalAside}>
              <img src={selectedFounder.image} alt={selectedFounder.name} className={styles.modalImage} />
              <blockquote className={styles.modalQuote}>
                “{selectedFounder.quote}”
              </blockquote>
            </div>

            <div className={styles.modalBody}>
              <h2>{selectedFounder.name}</h2>
              <p className={styles.modalRoleLine}>
                {selectedFounder.role} · {selectedFounder.title}
              </p>
              <p className={styles.modalLocation}>{selectedFounder.location}</p>

              <div className={styles.modalSection}>
                <h3>About</h3>
                <p>{selectedFounder.description}</p>
              </div>
              <div className={styles.modalSection}>
                <h3>Hobbies &amp; interests</h3>
                <p>{selectedFounder.hobbies}</p>
              </div>
              <div className={styles.modalSection}>
                <h3>Fun fact</h3>
                <p>{selectedFounder.funFact}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Team;