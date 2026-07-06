import { NavLink, Link } from "react-router-dom";
import styles from "./Navigation.module.css";
const Navigation = () => {
  return (
    <nav className={styles.navigationBar}>
      <Link to="/" className={styles.logo}>
        Cine<span>Movie</span>
      </Link>

      <div className={styles.navLinks}>
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive
              ? `${styles.navigation} ${styles.active}`
              : styles.navigation
          }
        >
          Home
        </NavLink>
        <NavLink
          to="/movies"
          className={({ isActive }) =>
            isActive
              ? `${styles.navigation} ${styles.active}`
              : styles.navigation
          }
        >
          Movies
        </NavLink>
      </div>
    </nav>
  );
};
export default Navigation;
