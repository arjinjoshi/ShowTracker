import type { Search } from "../redux/slices/SearchListSlice";
import MediaGrid from "./MediaGrid";
import SegmentedTabs from "./SegmentedTabs";

export type TrendingWindow = "day" | "week";

interface TrendingDatasProps {
  window: TrendingWindow;
  onWindowChange: (w: TrendingWindow) => void;
  items: Search[];
  loading: boolean;
  error: boolean;
}

const TrendingDatas = ({ window, onWindowChange, items, loading, error }: TrendingDatasProps) => (
  <section aria-labelledby="trending-heading">
    <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
      <h2 id="trending-heading" className="text-3xl font-bold">
        Trending {window === "day" ? "today" : "this week"}
      </h2>
      <SegmentedTabs<TrendingWindow>
        label="Trending period"
        value={window}
        onChange={onWindowChange}
        options={[
          { value: "day", label: "Today" },
          { value: "week", label: "This week" },
        ]}
      />
    </div>
    <MediaGrid items={items} loading={loading} error={error} ranked />
  </section>
);

export default TrendingDatas;
