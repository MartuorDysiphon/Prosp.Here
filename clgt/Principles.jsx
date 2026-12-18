import React from 'react';
import styles from './Principles.module.css';

function Principles () {
    return ( 
        <div className="section Principles">
            <div className={styles.principlesSection}>
                <div className={styles.sectionHeader}>
                    <h2>Principles</h2>
                </div>
                <div className={styles.principlesGrid}>
                    <div className={styles.principleCard}>
                    <h3>Mission</h3>
                    <p>
                        To expose, educate, mentor and empower individuals across all stages of the accounting and finance journey, while promoting diversity, inclusion and professional excellence.
                    </p>
                    </div>
                    <div className={styles.principleCard}>
                    <h3>Vision</h3>
                    <p>
                        To build the most inclusive and supportive accounting and finance community in South Africa, where young people from all backgrounds can access information, mentorship, and opportunities.
                    </p>
                    </div>
                    <div className={styles.principleCard}>
                    <h3>Theme</h3>
                    <p>
                        "No gatekeeping. Just access." Breaking down barriers between students and the accounting profession — one connection at a time.
                    </p>
                    </div>
                </div>
            </div>
        </div>
     );
}

export default Principles ;