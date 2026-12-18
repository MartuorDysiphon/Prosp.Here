import React from 'react';
import styles from './Footer.module.css';

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.footerGrid}>
          {/* brand */}
          <div className={styles.brandCol}>
            <a href="#home" className={styles.footerLogo}>
              <img src="/logo.png" alt="Prosp.Here" />
            </a>
            <p className={styles.footerTagline}>
              A South African non-profit initiative helping students from every field
              find their way into a career.
            </p>
            <div className={styles.footerSocials}>
              <a
                href="https://www.instagram.com/prosp.here/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
              >
                <i className="fab fa-instagram"></i>
              </a>
              <a href="mailto:prosp.hereteam@gmail.com" aria-label="Email">
                <i className="fas fa-envelope"></i>
              </a>
              <a
                href="https://wa.me/27817721216"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
              >
                <i className="fab fa-whatsapp"></i>
              </a>
            </div>
          </div>

          {/* explore */}
          <div className={styles.linkCol}>
            <h4>Explore</h4>
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#compass">Varsity Compass</a>
            <a href="#sessions">Sessions</a>
            <a href="#blog">Blog</a>
          </div>

          {/* organisation */}
          <div className={styles.linkCol}>
            <h4>Organisation</h4>
            <a href="#professionals">Our team</a>
            <a href="#contact">Contact us</a>
            <a href="mailto:prosp.hereteam@gmail.com">prosp.hereteam@gmail.com</a>
            <a href="https://wa.me/27817721216" target="_blank" rel="noopener noreferrer">
              WhatsApp: 081 772 1216
            </a>
          </div>

          {/* legal */}
          <div className={styles.linkCol}>
            <h4>Legal</h4>
            <a href="/terms.html">Terms &amp; Conditions</a>
            <a href="/privacy.html">Privacy Policy</a>
            <a href="#contact">Report an issue</a>
          </div>
        </div>

        <div className={styles.footerBottom}>
          <p>© {year} Prosp.Here. Beyond the balance sheets.</p>
          <p className={styles.footerBodies}>
            {['ACCA', 'CIMA', 'SAIPA', 'SAIT', 'SAIGA', 'SAICA', 'IRBA'].map((b) => (
              <span key={b}>{b}</span>
            ))}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;