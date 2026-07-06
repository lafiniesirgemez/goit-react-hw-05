import styles from "./ErrorMessage.module.css";

const ErrorMessage = ({
  message = "Something went wrong. Please try again later.",
}) => {
  return (
    <div className={styles.container}>
      <p className={styles.text}>{message}</p>
    </div>
  );
};

export default ErrorMessage;
