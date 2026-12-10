import type { media_type, Search } from "../redux/slices/SearchListSlice";

/** The subset of a TMDB movie / tv / trending result that the app uses. */
export interface TmdbItem {
  id: number;
  title?: string;
  original_title?: string;
  name?: string;
  original_name?: string;
  poster_path: string | null;
  backdrop_path?: string | null;
  release_date?: string;
  first_air_date?: string;
  vote_average?: number;
  overview?: string;
  media_type?: string;
}

/** Normalise a TMDB result into the app's Search shape. People and unknown types are dropped. */
export const toSearch = (item: TmdbItem, fallbackType?: media_type): Search | null => {
  const type = item.media_type ?? fallbackType;
  if (type !== "movie" && type !== "tv") return null;
  return {
    id: item.id,
    original_title: item.title ?? item.name ?? item.original_title ?? item.original_name ?? "Untitled",
    poster_path: item.poster_path ?? "",
    backdrop_path: item.backdrop_path ?? "",
    release_date: item.release_date ?? item.first_air_date ?? "",
    vote_average: item.vote_average ?? 0,
    overview: item.overview ?? "",
    media_type: type,
  };
};

export const toSearchList = (items: TmdbItem[], fallbackType?: media_type): Search[] =>
  items.map((i) => toSearch(i, fallbackType)).filter((i): i is Search => i !== null);

export const posterUrl = (path: string, size: "w342" | "w500" = "w342") =>
  path ? `https://image.tmdb.org/t/p/${size}${path}` : "";

export const backdropUrl = (path: string) =>
  path ? `https://image.tmdb.org/t/p/w1280${path}` : "";

export const tmdbPageUrl = (item: Search) =>
  `https://www.themoviedb.org/${item.media_type}/${item.id}`;

export const yearOf = (date: string) => date?.split("-")[0] ?? "";
