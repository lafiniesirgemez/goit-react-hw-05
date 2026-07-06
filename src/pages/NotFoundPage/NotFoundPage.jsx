import { Link } from "react-router-dom";
import styles from "./NotFoundPage.module.css";

const NotFoundPage = () => {
  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <h1 className={styles.errorCode}>404</h1>
        <h2 className={styles.title}>Page Not Found</h2>
        <p className={styles.message}>
          Oopps! Looks like the page you are looking for might have been
          removed, had its name changed, or is temporarily unavailable.
        </p>
        <Link to="/" className={styles.homeBtn}>
          Back to Home Page
        </Link>
      </div>
    </div>
  );
};
export default NotFoundPage;
