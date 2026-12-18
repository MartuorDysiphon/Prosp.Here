import React, { useState } from 'react';
import { useUser } from '@clerk/clerk-react';
import styles from './Sessions.module.css';

import kiaraImage from '../../assets/panelists/kiara.jpg';
import mpenduloImage from '../../assets/panelists/mpendulo.jpg';
import zewelanjiImage from '../../assets/panelists/zewelanji.jpg';
import veronicahImage from '../../assets/panelists/veronicah.jpg';
import zandileImage from '../../assets/panelists/zandile.jpg';

/* No upcoming sessions right now.
   Add a session object to this array when the next event is
   announced and the grid below renders automatically. */
const upcomingSessions = [];

const WAITLIST_ENDPOINT = 'https://formspree.io/f/xojrpkap';

const panelists = [
  { id: 1, name: 'Kiara Bouw', role: 'Audit Trainee, Baker Tilly Tuffias', image: kiaraImage },
  { id: 2, name: 'Mpendulo Gwebo', role: 'Strategic Transformation Analyst, Deloitte', image: mpenduloImage },
  { id: 3, name: 'Zewelanji Mungomba', role: 'SAIPA Trainee, MMS Group', image: zewelanjiImage },
  { id: 4, name: 'Veronicah Siziba', role: 'Audit Manager, PwC', image: veronicahImage },
  { id: 5, name: 'Zandi Mlilo', role: 'IB Analyst, ABSA Bank', image: zandileImage }
];

const Sessions = () => {
  const { user, isSignedIn, isLoaded } = useUser();
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); // idle | sending | done | error

  const handleWaitlist = async (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setStatus('sending');
    try {
      const res = await fetch(WAITLIST_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({
          _subject: 'Session waitlist signup',
          email: email.trim(),
          name: (isLoaded && isSignedIn && user?.firstName) || 'Website visitor'
        })
      });
      setStatus(res.ok ? 'done' : 'error');
    } catch {
      setStatus('error');
    }
  };

  return (
    <section id="sessions" className={styles.sessionsWrap}>
      <div className="container">
        <div className={styles.header}>
          <h2 className="section-heading">Virtual sessions</h2>
          <p className="section-sub">
            Live, interactive and completely free. Learn directly from professionals
            already inside the industry.
          </p>
        </div>

        {upcomingSessions.length === 0 ? (
          <div className={styles.emptyState}>
            <h3>No upcoming sessions right now</h3>
            <p>
              We are preparing the next one. Leave your email and you will be the first
              to know when bookings open. Session invites only, no spam.
            </p>
            {status === 'done' ? (
              <p className={styles.successNote}>
                <i className="fas fa-check"></i> You are on the list. We will be in touch soon.
              </p>
            ) : (
              <form className={styles.waitlistForm} onSubmit={handleWaitlist}>
                <input
                  type="email"
                  placeholder="Email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  disabled={status === 'sending'}
                />
                <button type="submit" className="btn-primary" disabled={status === 'sending'}>
                  {status === 'sending' ? 'Joining…' : 'Notify me'}
                </button>
              </form>
            )}
            {status === 'error' && (
              <p className={styles.errorNote}>
                Something went wrong. Please try again or contact us on WhatsApp.
              </p>
            )}
            <p className={styles.emptyAlt}>
              Prefer WhatsApp?{' '}
              <a
                href="https://wa.me/27817721216?text=Hello%20Prosp.Here%2C%20please%20let%20me%20know%20about%20the%20next%20session"
                target="_blank"
                rel="noopener noreferrer"
              >
                Message us directly
              </a>
            </p>
          </div>
        ) : (
          <div className={styles.sessionsGrid}>
            {upcomingSessions.map((session) => (
              <div key={session.id} className={styles.sessionCard}>
                <div>
                  <h3>{session.title}</h3>
                  <div className={styles.sessionMeta}>
                    <span>{session.date}</span>
                    <span>{session.time}</span>
                    <span>{session.platform}</span>
                  </div>
                  <p>{session.description}</p>
                </div>
                <button className="btn-primary" style={{ alignSelf: 'flex-start' }}>
                  RSVP now
                </button>
              </div>
            ))}
          </div>
        )}

        <div className={styles.panelistsSection}>
          <div className={styles.panelHeader}>
            <h2>Guests from previous sessions</h2>
            <p>Professionals who have shared their journeys, mistakes and shortcuts with our community.</p>
          </div>
          <div className={styles.panelistsRow}>
            {panelists.map((panelist) => (
              <div key={panelist.id} className={styles.panelistCard}>
                <div className={styles.panelistImage}>
                  <img src={panelist.image} alt={panelist.name} loading="lazy" />
                </div>
                <h4>{panelist.name}</h4>
                <p>{panelist.role}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Sessions;