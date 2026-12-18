import React, { useState, useEffect } from 'react';
import { useUser, useClerk } from '@clerk/clerk-react';
import styles from './Navbar.module.css';
import SignInModal from './SignInModal';
import UserMenu from './UserMenu';
import SettingsModal from './SettingsModal';

const Navbar = ({ activeSection }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showSignInModal, setShowSignInModal] = useState(false);
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [signInTab, setSignInTab] = useState('signin');
  const { isSignedIn, user } = useUser();
  const { signOut } = useClerk();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
    document.body.style.overflow = '';
  };

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      const navbarHeight = document.querySelector(`.${styles.navbar}`)?.offsetHeight || 64;
      const top = target.getBoundingClientRect().top + window.scrollY - navbarHeight;
      window.scrollTo({ top, behavior: 'smooth' });
      closeMobileMenu();
    }
  };

  const openSignIn = (tab = 'signin') => {
    setSignInTab(tab);
    setShowSignInModal(true);
    closeMobileMenu();
  };

  const getInitials = () => {
    const firstName = user?.firstName || '';
    const lastName = user?.lastName || '';
    return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();
  };

  const navLinks = [
    { href: '#about', label: 'About', id: 'about' },
    { href: '#compass', label: 'Compass', id: 'compass' },
    { href: '#sessions', label: 'Sessions', id: 'sessions' },
    { href: '#professionals', label: 'Team', id: 'professionals' },
    { href: '#blog', label: 'Blog', id: 'blog' },
    { href: '#faq', label: 'FAQ', id: 'faq' },
  ];

  return (
    <>
      <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}>
        <div className={styles.navInner}>
          <a href="#home" className={styles.logo} onClick={(e) => handleLinkClick(e, '#home')}>
            <img src="/logo.png" alt="Prosp.Here" className={styles.logoImg} />
          </a>
          <div className={styles.navLinks}>
            {navLinks.map(link => (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className={activeSection === link.id ? styles.active : ''}
              >
                {link.label}
              </a>
            ))}
          </div>
          <div className={styles.authSection}>
            {isSignedIn ? (
              <UserMenu />
            ) : (
              <button onClick={() => openSignIn('signin')} className={styles.signInBtn}>
                Sign in
              </button>
            )}
          </div>
          <button className={styles.hamburger} onClick={() => {
            setMobileMenuOpen(!mobileMenuOpen);
            document.body.style.overflow = !mobileMenuOpen ? 'hidden' : '';
          }} aria-label="Open menu">
            <i className="fas fa-bars"></i>
          </button>
        </div>
      </nav>

      <div className={`${styles.mobileMenu} ${mobileMenuOpen ? styles.open : ''}`}>
        <button className={styles.closeMenu} onClick={closeMobileMenu} aria-label="Close menu">
          <i className="fas fa-times"></i>
        </button>
        {navLinks.map(link => (
          <a key={link.id} href={link.href} onClick={(e) => handleLinkClick(e, link.href)}>
            {link.label}
          </a>
        ))}
        <div className={styles.mobileAuthDivider}></div>
        {isSignedIn ? (
          <>
            <button className={styles.mobileGhostBtn} onClick={() => { setShowSettingsModal(true); closeMobileMenu(); }}>
              <i className="fas fa-cog"></i> Settings
            </button>
            <button className={styles.mobileGhostBtn} onClick={() => { signOut(); closeMobileMenu(); }}>
              <i className="fas fa-sign-out-alt"></i> Sign out
            </button>
          </>
        ) : (
          <>
            <button className={styles.mobileGhostBtn} onClick={() => openSignIn('signin')}>
              <i className="fas fa-sign-in-alt"></i> Sign in
            </button>
            <button className={styles.mobileSolidBtn} onClick={() => openSignIn('signup')}>
              <i className="fas fa-user-plus"></i> Sign up free
            </button>
          </>
        )}
      </div>
      <div className={`${styles.overlay} ${mobileMenuOpen ? styles.active : ''}`} onClick={closeMobileMenu}></div>

      <SignInModal isOpen={showSignInModal} onClose={() => setShowSignInModal(false)} defaultTab={signInTab} />
      <SettingsModal isOpen={showSettingsModal} onClose={() => setShowSettingsModal(false)} />
    </>
  );
};

export default Navbar;
