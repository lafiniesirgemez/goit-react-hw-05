import {
  useParams,
  Link,
  NavLink,
  Outlet,
  useLocation,
} from "react-router-dom";
import { useEffect, useState, useRef } from "react";
import { getMovieDetails } from "../../services/movieService";
import styles from "./MovieDetailsPage.module.css";
import Loader from "../../components/Loader/Loader";
import Error from "../../components/ErrorMessage/ErrorMessage";
import ErrorMessage from "../../components/ErrorMessage/ErrorMessage";

const MovieDetailsPage = () => {
  const defaultPoster =
    "https://placehold.co/500x750/e2e2e2/666666?text=No+Image+Available";

  const { movieId } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const location = useLocation();

  const isSubRouteActive =
    location.pathname.includes("cast") || location.pathname.includes("reviews");

  const backLinkHref = useRef(location.state ?? "/movies");

  useEffect(() => {
    if (movie) {
      document.title = `CinePink | ${movie.title}`;
    }
    // Sayfadan çıkınca eski isme dönsün diye cleanup:
    return () => {
      document.title = "CinePink";
    };
  }, [movie]);

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await getMovieDetails(movieId);
        setMovie(data);
      } catch (err) {
        console.error(err);
        setError("An error occured when fetching movie details.");
      } finally {
        setLoading(false);
      }
    };
    fetchDetails();
  }, [movieId]);

  //Loader, Error Messages
  if (loading) return <Loader />;
  if (error) return <ErrorMessage message={error} />;
  if (!movie)
    return (
      <ErrorMessage
        message={"Oops! We couldn't find any information for this movie."}
      />
    );

  return (
    <div className={styles.container}>
      {/* eslint-disable-next-line react-hooks/refs */}
      <Link to={backLinkHref.current} className={styles.backBtn}>
        Go Back
      </Link>

      <div className={styles.movieDetails}>
        <div className={styles.posterWrapper}>
          <img
            src={
              movie.poster_path
                ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
                : defaultPoster
            }
            alt={movie.title}
            className={styles.poster}
          />
        </div>
        <div className={styles.infoWrapper}>
          <h1 className={styles.title}>
            {movie.title} ({movie.release_date.split("-")[0]})
          </h1>
          <p className={styles.score}>
            User Score: {Math.round(movie.vote_average * 10)}%
          </p>
          <h2 className={styles.subtitle}>Overview</h2>
          <p className={styles.text}>{movie.overview}</p>

          <h3 className={styles.subtitle}>Genres</h3>
          <p className={styles.text}>
            {movie.genres.map((genre) => genre.name).join(", ")}
          </p>
        </div>
      </div>

      <div className={styles.additionalInfo}>
        <h3 className={styles.subtitle}>Additional Information</h3>
        <ul className={styles.navLinks}>
          <li>
            <NavLink
              to="cast"
              className={({ isActive }) =>
                isActive ? styles.active : styles.link
              }
            >
              Cast
            </NavLink>
          </li>
          <li>
            <NavLink
              to="reviews"
              className={({ isActive }) =>
                isActive ? styles.active : styles.link
              }
            >
              Reviews
            </NavLink>
          </li>
        </ul>
        {isSubRouteActive && (
          <div className={styles.outletContainer}>
            <Outlet />
          </div>
        )}
      </div>
    </div>
  );
};
export default MovieDetailsPage;
