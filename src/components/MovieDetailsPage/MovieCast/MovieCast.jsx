import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getMovieCast } from "../../../services/movieService";
import Loader from "../../Loader/Loader";
import ErrorMessage from "../../ErrorMessage/ErrorMessage";
import styles from "./MovieCast.module.css";

const MovieCast = () => {
  const defaultImg =
    "https://placehold.co/200x300/e8e8e8/666666?text=No+Image+Available";

  const { movieId } = useParams();
  const [cast, setCast] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCast = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await getMovieCast(movieId);
        setCast(data);
      } catch (err) {
        console.error(err);
        setError("Failed to load cast information");
      } finally {
        setLoading(false);
      }
    };
    fetchCast();
  }, [movieId]);

  if (loading) return <Loader />;
  if (error) return <ErrorMessage message={error} />;
  if (cast.length === 0)
    return <ErrorMessage message="No cast information available." />;

  return (
    <div className={styles.castSection}>
      <ul className={styles.castList}>
        {cast.map((c) => (
          <li key={c.id} className={styles.castItem}>
            <img
              src={
                c.profile_path
                  ? `https://image.tmdb.org/t/p/w200${c.profile_path}`
                  : defaultImg
              }
              alt={c.name}
              className={styles.castImg}
            />
            <div className={styles.meta}>
              <p className={styles.name}>{c.name}</p>
              <p className={styles.character}>Character: {c.character}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};
export default MovieCast;
