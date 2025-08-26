import React from 'react';
import logo from '../assets/logoicon.png';
import { Link } from 'react-router-dom';
import { footerStyles as styles } from '../assets/dummystyles';
import { socialLinks } from '../assets/dummydata';
import { Mail, MapPin, Phone } from 'lucide-react';

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.grid}>
          <div className={styles.logoBlock}>
            <Link to="/" className={styles.logoLink}>
              <img src={logo} alt="logo" className={styles.logoImg} />
              <h1 className={styles.logoText}>BookNest</h1>
            </Link>
            <p className={styles.aboutText}>
              Lorem, ipsum dolor sit amet consectetur adipisicing elit. Ut dolorum, explicabo eaque.
            </p>
            <div className={styles.socialWrap}>
              {socialLinks.map(({ Icon, url }, i) => (
                <a href={url} key={i} target="_blank" className={styles.socialButton}>
                  <Icon className={styles.socialIcon} />
                </a>
              ))}
            </div>
          </div>
          <div className={styles.contactBlock}>
            <h3 className={styles.contactTitle}>Контакти</h3>
            <div className={styles.contactList}>
              <div className={styles.contactItem}>
                <MapPin className={styles.contactIcon} />
                <span>Some address, 125</span>
              </div>
              <div className={styles.contactRow}>
                <Phone className={styles.contactIconInline} />
                <span>+77777785255699</span>
              </div>
              <div className={styles.contactRow}>
                <Mail className={styles.contactIconInline} />
                <span>contact@book.com</span>
              </div>
            </div>
          </div>
        </div>
        <div className={styles.copyrightWrap}>
          <p className={styles.copyrightText}>Created by Olha Rudenko</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
