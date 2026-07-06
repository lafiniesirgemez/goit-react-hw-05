import axios from "axios";

const TMDB_CREDENTIAL = import.meta.env.VITE_TMDB_API_KEY?.trim();
const isV4ReadToken = TMDB_CREDENTIAL?.split(".").length === 3;

if (!TMDB_CREDENTIAL) {
  console.error(
    "Missing VITE_TMDB_API_KEY. Add it to your local .env and Vercel Environment Variables."
  );
}

const api = axios.create({
  baseURL: "https://api.themoviedb.org/3",
  headers: {
    Accept: "application/json",
    ...(isV4ReadToken ? { Authorization: `Bearer ${TMDB_CREDENTIAL}` } : {}),
  },
});

// Support both TMDB auth formats:
// - v4 read token via Authorization header
// - v3 api key via query param
api.interceptors.request.use((config) => {
  if (!TMDB_CREDENTIAL || isV4ReadToken) {
    return config;
  }

  config.params = {
    ...(config.params || {}),
    api_key: TMDB_CREDENTIAL,
  };

  return config;
});

export default api;
