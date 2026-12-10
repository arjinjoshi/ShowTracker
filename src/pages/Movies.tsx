import { fetchMovies } from "../api/api";
import BrowsePage from "./BrowsePage";

type MovieList = "now_playing" | "popular" | "top_rated" | "upcoming";

const Movies = () => (
  <BrowsePage<MovieList>
    title="Movies"
    description="What’s in cinemas, what everyone’s watching, and what’s coming next."
    fetcher={fetchMovies}
    lists={[
      { value: "now_playing", label: "Now playing" },
      { value: "popular", label: "Popular" },
      { value: "top_rated", label: "Top rated" },
      { value: "upcoming", label: "Upcoming" },
    ]}
  />
);

export default Movies;
