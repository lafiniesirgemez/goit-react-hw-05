import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getTrendingMovies } from "../../services/movieService";
import styles from "./HomePage.module.css";
import MovieList from "../../components/MovieList/MovieList";
import Loader from "../../components/Loader/Loader";
import ErrorMessage from "../../components/ErrorMessage/ErrorMessage";

const HomePage = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true); //yükleme durumu için
  const [error, setError] = useState(false);

  useEffect(() => {
    document.title = "CinePink | Home";
  }, []);

  useEffect(() => {
    const fetchTrending = async () => {
      try {
        setLoading(true); //veri çekmeye başlıyoruz
        setError(false);
        const data = await getTrendingMovies();
        setMovies(data);
      } catch (err) {
        setError(true);
        console.error(err);
      } finally {
        setLoading(false); //veri çekme tamamlandı
      }
    };
    fetchTrending(); //fonksiyonu çağırdık
  }, []);

  //Loading ve Error
  if (loading) return <Loader />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <div className={styles.homePage}>
      <h1 className={styles.title}>Trending Today</h1>
      {movies.length > 0 && <MovieList movies={movies} />}
    </div>
  );
};
export default HomePage;
