import React, { useState } from 'react';
import styles from './Contact.module.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    fullName: '', email: '', phone: '', topic: 'Varsity guidance', message: ''
  });
  const [feedback, setFeedback] = useState({ show: false, message: '', type: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { fullName, email, message } = formData;
    if (!fullName || !email || !message) {
      setFeedback({ show: true, message: 'Please fill in your name, email, and message.', type: 'error' });
      setTimeout(() => setFeedback({ show: false, message: '', type: '' }), 6000);
      return;
    }
    setIsSubmitting(true);
    try {
      const response = await fetch('https://formspree.io/f/mzdokjpa', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({
          fullName, email, phone: formData.phone, topic: formData.topic,
          message, _replyto: email
        })
      });
      if (response.ok) {
        setFeedback({ show: true, message: `Thank you, ${fullName}! A real human will reply within 24 hours.`, type: 'success' });
        setFormData({ fullName: '', email: '', phone: '', topic: 'Varsity guidance', message: '' });
      } else {
        const data = await response.json();
        if (data.errors) {
          setFeedback({ show: true, message: data.errors.map(error => error.message).join(', '), type: 'error' });
        } else { throw new Error('Form submission failed'); }
      }
    } catch (error) {
      setFeedback({ show: true, message: 'Oops! Something went wrong. Please try again later.', type: 'error' });
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setFeedback({ show: false, message: '', type: '' }), 6000);
    }
  };

  return (
    <section id="contact" className="section-wrap">
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '2.2rem' }}>
          <h2 className="section-heading">Let's talk</h2>
          <p className="section-sub" style={{ margin: '0 auto' }}>Questions about varsity, sessions, or mentorship? We reply within 24 hours.</p>
        </div>

        <div className={styles.contactInner}>
          <form onSubmit={handleSubmit} noValidate={false}>
            <div className={styles.formRow}>
              <div className={styles.formGroup}>
                <input type="text" id="fullName" name="fullName" placeholder="Full name" required
                  value={formData.fullName} onChange={handleChange} disabled={isSubmitting} />
              </div>
              <div className={styles.formGroup}>
                <input type="email" id="email" name="email" placeholder="Email address" required
                  value={formData.email} onChange={handleChange} disabled={isSubmitting} />
              </div>
            </div>
            <div className={styles.formRow}>
              <div className={styles.formGroup}>
                <input type="tel" id="phone" name="phone" placeholder="WhatsApp number (optional)"
                  value={formData.phone} onChange={handleChange} disabled={isSubmitting} />
              </div>
              <div className={styles.formGroup}>
                <select id="topic" name="topic" value={formData.topic} onChange={handleChange} disabled={isSubmitting}>
                  <option value="Varsity guidance">Varsity guidance</option>
                  <option value="Mentorship request">Mentorship request</option>
                  <option value="Session RSVP">Session RSVP</option>
                  <option value="Career conversation">Career conversation</option>
                </select>
              </div>
            </div>
            <div className={styles.formGroup}>
              <textarea id="message" name="message" rows="4"
                placeholder="What's on your mind? Ask anything, no limits, real humans respond."
                required value={formData.message} onChange={handleChange} disabled={isSubmitting}></textarea>
            </div>
            <button type="submit" className="btn-primary" style={{ width: '100%' }} disabled={isSubmitting}>
              {isSubmitting
                ? <><i className="fas fa-spinner fa-spin"></i> Sending...</>
                : <><i className="fas fa-paper-plane"></i> Send message</>}
            </button>
            {feedback.show && (
              <div className={feedback.type === 'success' ? styles.feedbackSuccess : styles.feedbackError}
                style={{ marginTop: '1rem' }}>
                <i className={feedback.type === 'success' ? 'fas fa-check-circle' : 'fas fa-exclamation-circle'}></i>
                {feedback.message}
              </div>
            )}
          </form>
          <div className={styles.contactChannels}>
            <a href="https://wa.me/27817721216?text=Hello%20Prosp.Here%20I%20need%20guidance" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-whatsapp"></i> 081 772 1216
            </a>
            <a href="mailto:prosp.hereteam@gmail.com">
              <i className="fas fa-envelope"></i> prosp.hereteam@gmail.com
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
