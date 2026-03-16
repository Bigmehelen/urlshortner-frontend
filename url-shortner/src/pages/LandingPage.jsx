import React from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './landingPage.module.css';

const LandingPage = () => {
  const navigate = useNavigate();

  const handleCreateAccount = () => {
    navigate('/register');
  };

  const handleSignIn = () => {
    navigate('/login');
  };

  return (
    <div className={styles.landingContainer}>
      <div className={styles.landingCard}>
        {/* <div className={styles.logoArea}>
          <img src="/logo192.png" alt="Logo" className={styles.logoImg} />
        </div> */}
        <h1 className={styles.title}>URL Shortener</h1>
        <p className={styles.subtitle}>Make your links shorter and shareable</p>
        
        <div className={styles.description}>
          <p>Welcome to our URL Shortener service. Create an account or sign in to get started with shortening your URLs instantly.</p>
        </div>

        <div className={styles.buttonContainer}>
          <button 
            className={styles.createBtn}
            onClick={handleCreateAccount}
          >
            Create Account
          </button>
          <button 
            className={styles.signInBtn}
            onClick={handleSignIn}
          >
            Sign In
          </button>
        </div>

        <p className={styles.footer}>
          Secure • Fast • Easy
        </p>
      </div>
    </div>
  );
};

export default LandingPage;
