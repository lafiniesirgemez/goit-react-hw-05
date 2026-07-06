import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { searchMovies } from "../../services/movieService.js";
import MovieList from "../../components/MovieList/MovieList.jsx";
import styles from "./MoviesPage.module.css";
import Loader from "../../components/Loader/Loader.jsx";
import ErrorMessage from "../../components/ErrorMessage/ErrorMessage.jsx";

const MoviesPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [movies, setMovies] = useState([]);

  //loading and error
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const query = searchParams.get("query") ?? ""; //get query from the URL

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const value = form.elements.query.value.trim(); //search value

    if (value === "") return;

    setSearchParams({ query: value });
    form.reset();
  };

  useEffect(() => {
    document.title = "CinePink | Search Movies";
  }, []);

  useEffect(() => {
    if (!query) return;
    const fetchSearch = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await searchMovies(query);
        setMovies(data);
      } catch (err) {
        setError("Something went wrong while fetching movies");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchSearch();
  }, [query]);

  return (
    <div className={styles.container}>
      <form onSubmit={handleSubmit} className={styles.searchForm}>
        <input
          name="query"
          type="text"
          placeholder="Search movies..."
          className={styles.searchInput}
          defaultValue={query}
        />
        <button type="submit" className={styles.searchBtn}>
          Search
        </button>
      </form>
      {/* Loading */}
      {loading && <Loader />}

      {/* Hata durumu */}
      {error && <ErrorMessage message={error} />}

      {!loading && movies.length > 0 && <MovieList movies={movies} />}

      {/* Arama yapılmış sonuç bulunamamışsa */}
      {!loading && query && movies.length === 0 && (
        <ErrorMessage
          message={`No movies found for "${query}". Try searching for something else!`}
        />
      )}
    </div>
  );
};
export default MoviesPage;
