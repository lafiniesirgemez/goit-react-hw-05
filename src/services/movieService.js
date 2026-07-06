import api from "./axiosConfig";

//get trending movies
export const getTrendingMovies = async () => {
  try {
    const response = await api.get(`/trending/movie/day`);
    return response.data.results;
  } catch (err) {
    console.error("API Error:", err);
    return [];
  }
};

//get movie details
export const getMovieDetails = async (movieId) => {
  try {
    const response = await api.get(`/movie/${movieId}`);
    return response.data;
  } catch (err) {
    console.log("Details Error:", err);
  }
};

//get movie cast

export const getMovieCast = async (movieId) => {
  try {
    const response = await api.get(`/movie/${movieId}/credits`);
    return response.data.cast;
  } catch (err) {
    console.log("Cast Error:", err);
  }
};

//get movie reviews
export const getMovieReviews = async (movieId) => {
  try {
    const response = await api.get(`/movie/${movieId}/reviews`);
    return response.data.results;
  } catch (err) {
    console.log("Reviews Error:", err);
  }
};

//search movies
export const searchMovies = async (query) => {
  try {
    const response = await api.get(`/search/movie`, {
      params: { query },
    });
    return response.data.results;
  } catch (err) {
    console.log("Search Error:", err);
    return [];
  }
};
