import { fetchTVSeries } from "../api/api";
import BrowsePage from "./BrowsePage";

type TVList = "airing_today" | "on_the_air" | "popular" | "top_rated";

const TVShows = () => (
  <BrowsePage<TVList>
    title="TV shows"
    description="New episodes tonight, series currently on air, and the all-time favourites."
    fetcher={fetchTVSeries}
    lists={[
      { value: "airing_today", label: "Airing today" },
      { value: "on_the_air", label: "On the air" },
      { value: "popular", label: "Popular" },
      { value: "top_rated", label: "Top rated" },
    ]}
  />
);

export default TVShows;
