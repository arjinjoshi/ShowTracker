import axios from "axios";
import { toSearchList, type TmdbItem } from "../utils/media";
import type { Search } from "../redux/slices/SearchListSlice";

const accessToken = import.meta.env.VITE_TMDB_API_KEY_ACCESS_TOKEN as string;

const tmdb = axios.create({
  baseURL: "https://api.themoviedb.org/3/",
  headers: {
    accept: "application/json",
    Authorization: `Bearer ${accessToken}`,
  },
});

const getResults = async (path: string, params?: Record<string, string>) => {
  const response = await tmdb.get<{ results: TmdbItem[] }>(path, { params });
  return response.data.results ?? [];
};

/** Search movies or TV shows by name. */
export const searchMovies = async (query: string): Promise<Search[]> =>
  toSearchList(await getResults("search/movie", { query }), "movie");

export const searchTVShows = async (query: string): Promise<Search[]> =>
  toSearchList(await getResults("search/tv", { query }), "tv");

/** now_playing | popular | top_rated | upcoming */
export const fetchMovies = async (list: string): Promise<Search[]> =>
  toSearchList(await getResults(`movie/${list}`), "movie");

/** airing_today | on_the_air | popular | top_rated */
export const fetchTVSeries = async (list: string): Promise<Search[]> =>
  toSearchList(await getResults(`tv/${list}`), "tv");

/** day | week — mixes movies and TV; people are filtered out. */
export const fetchTrending = async (window: string): Promise<Search[]> =>
  toSearchList(await getResults(`trending/all/${window}`));
