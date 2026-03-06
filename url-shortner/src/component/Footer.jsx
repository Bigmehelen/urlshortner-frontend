import React from "react";
import styles from "./footer.module.css";

const Footer = () => {
    return (
        <footer className={styles.footer}>
            <div>
                &copy; {new Date().getFullYear()} URL Shortener. All rights reserved.
            </div>
            <div className={styles.footerLinks}>
                <a href="https://github.com/" target="_blank" rel="noopener noreferrer">GitHub</a>
                <a href="/privacy">Privacy Policy</a>
                <a href="/contact">Contact</a>
            </div>
        </footer>
    );
};

export default Footer;