import React from 'react';
import { Link } from 'react-router-dom';
import styles from './Header.module.css'; // CSS Modules

const Header = ({ name, darkMode, onToggle }) => (
  <nav className={styles.navbar}>
    <h2 className={styles.brand}>{name}</h2>
    <div className={styles.links}>
      <Link to="/" className={styles.link}>Home</Link>
      <Link to="/projects" className={styles.link}>Projects</Link>
      <Link to="/contact" className={styles.link}>Contact</Link>
      <button onClick={onToggle}>{darkMode ? '☀️ Light' : '🌙 Dark'}</button>
    </div>
  </nav>
);

export default Header;
