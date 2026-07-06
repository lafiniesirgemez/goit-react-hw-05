import css from "./App.module.css";
import { Suspense, lazy } from "react";
import { Routes, Route } from "react-router-dom";
import Loader from "../components/Loader/Loader.jsx";

const HomePage = lazy(() => import("../pages/HomePage/HomePage.jsx"));
const MoviesPage = lazy(() => import("../pages/MoviesPage/MoviesPage.jsx"));
const MovieDetailsPage = lazy(
  () => import("../pages/MovieDetailsPage/MovieDetailsPage.jsx"),
);
const MovieCast = lazy(
  () => import("./MovieDetailsPage/MovieCast/MovieCast.jsx"),
);
const MovieReviews = lazy(
  () => import("./MovieDetailsPage/MovieReviews/MovieReviews.jsx"),
);
const Navigation = lazy(() => import("./Navigation/Navigation.jsx"));
const NotFound = lazy(() => import("../pages/NotFoundPage/NotFoundPage.jsx"));

function App() {
  return (
    <>
      <div>
        <div className={css.navigation}>
          <Navigation />
        </div>

        <Suspense fallback={<Loader />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/movies" element={<MoviesPage />} />
            <Route path="/movies/:movieId" element={<MovieDetailsPage />}>
              <Route path="cast" element={<MovieCast />} />
              <Route path="reviews" element={<MovieReviews />} />
            </Route>
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </div>
    </>
  );
}

export default App;
