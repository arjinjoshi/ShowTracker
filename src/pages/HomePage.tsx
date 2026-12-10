import { useState } from "react";
import Hero from "../components/Hero";
import ResultGrid from "../components/ResultGrid";
import TrendingDatas, { type TrendingWindow } from "../components/TrendingDatas";
import { useAppSelector } from "../hooks/hooks";
import { useMediaList } from "../hooks/useMediaList";
import { fetchTrending } from "../api/api";

const HomePage = () => {
  const { query } = useAppSelector((s) => s.search);
  const [trendingWindow, setTrendingWindow] = useState<TrendingWindow>("day");

  // "Today" powers both the hero backdrop and the default grid; "this week" loads only when chosen.
  const today = useMediaList(fetchTrending, "day");
  const week = useMediaList(fetchTrending, trendingWindow === "week" ? "week" : null);
  const trending = trendingWindow === "day" ? today : week;

  const spotlight = today.items.find((i) => i.backdrop_path);

  return (
    <>
      <Hero spotlight={spotlight} />
      <div className="mx-auto max-w-7xl px-4 pb-20 sm:px-6">
        {query && <ResultGrid />}
        <TrendingDatas
          window={trendingWindow}
          onWindowChange={setTrendingWindow}
          items={trending.items}
          loading={trending.loading}
          error={trending.error}
        />
      </div>
    </>
  );
};

export default HomePage;
