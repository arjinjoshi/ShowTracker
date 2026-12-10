import { SearchX, X } from "lucide-react";
import { useAppDispatch, useAppSelector } from "../hooks/hooks";
import { searchMovies, searchTVShows } from "../api/api";
import { clearQuery, setActiveTab, type media_type } from "../redux/slices/SearchListSlice";
import { useMediaList } from "../hooks/useMediaList";
import MediaGrid from "./MediaGrid";
import SegmentedTabs from "./SegmentedTabs";
import EmptyState from "./EmptyState";

const ResultGrid = () => {
  const { query, activeTab } = useAppSelector((s) => s.search);
  const dispatch = useAppDispatch();
  const fetcher = activeTab === "tv" ? searchTVShows : searchMovies;
  const { items, loading, error } = useMediaList(fetcher, query || null);

  return (
    <section aria-labelledby="results-heading" className="mb-16">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <h2 id="results-heading" className="text-3xl font-bold">
          Results for “{query}”
        </h2>
        <div className="flex items-center gap-2">
          <SegmentedTabs<media_type>
            label="Result type"
            value={activeTab}
            onChange={(v) => dispatch(setActiveTab(v))}
            options={[
              { value: "movie", label: "Movies" },
              { value: "tv", label: "TV shows" },
            ]}
          />
          <button
            type="button"
            onClick={() => dispatch(clearQuery())}
            aria-label="Clear search"
            title="Clear search"
            className="grid size-10 cursor-pointer place-items-center rounded-full border border-line text-muted hover:text-fg"
          >
            <X size={18} />
          </button>
        </div>
      </div>
      <MediaGrid
        items={items}
        loading={loading}
        error={error}
        empty={
          <EmptyState
            icon={<SearchX size={24} />}
            title={`No ${activeTab === "tv" ? "TV shows" : "movies"} match “${query}”`}
            body={`Check the spelling, or switch to ${activeTab === "tv" ? "Movies" : "TV shows"}.`}
          />
        }
      />
    </section>
  );
};

export default ResultGrid;
