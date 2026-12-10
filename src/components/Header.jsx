import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import styles from "./Header.module.css"; // CSS Modules

const sections = [
  ["home", "Home"],
  ["about", "About"],
  ["experience", "Experience"],
  ["projects", "Projects"],
  ["skills", "Skills"],
  ["achievements", "Awards"],
  ["profiles", "Profiles"],
  ["contact", "Contact"],
];

const scrollToId = (id) =>
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });

const Header = ({ name, darkMode, onToggle }) => {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const go = (id) => {
    setOpen(false);
    if (pathname === "/") {
      scrollToId(id);
    } else {
      navigate("/");
      setTimeout(() => scrollToId(id), 150);
    }
  };

  return (
    <nav className={styles.navbar}>
      <button className={styles.brand} onClick={() => go("home")}>
        {name}
      </button>

      <button
        className={styles.menuBtn}
        onClick={() => setOpen(!open)}
        aria-label="Toggle menu"
      >
        {open ? "✕" : "☰"}
      </button>

      <div className={`${styles.links} ${open ? styles.open : ""}`}>
        {sections.map(([id, label]) => (
          <button key={id} className={styles.link} onClick={() => go(id)}>
            {label}
          </button>
        ))}
        <Link to="/gallery" className={styles.link} onClick={() => setOpen(false)}>
          Gallery
        </Link>
        <button className={styles.toggle} onClick={onToggle}>
          {darkMode ? "🌞 Light" : "🌙 Dark"}
        </button>
      </div>
    </nav>
  );
};

export default Header;