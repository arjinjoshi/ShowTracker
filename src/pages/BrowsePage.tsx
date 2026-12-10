import { useState } from "react";
import type { Search } from "../redux/slices/SearchListSlice";
import { useMediaList } from "../hooks/useMediaList";
import PageHeader from "../components/PageHeader";
import SegmentedTabs from "../components/SegmentedTabs";
import MediaGrid from "../components/MediaGrid";

interface BrowsePageProps<T extends string> {
  title: string;
  description: string;
  lists: { value: T; label: string }[];
  fetcher: (list: string) => Promise<Search[]>;
}

/** Shared layout for the Movies and TV shows pages: a list switcher over a poster grid. */
const BrowsePage = <T extends string>({ title, description, lists, fetcher }: BrowsePageProps<T>) => {
  const [active, setActive] = useState<T>(lists[0].value);
  const { items, loading, error } = useMediaList(fetcher, active);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <PageHeader title={title} description={description}>
        <SegmentedTabs<T> label={`${title} list`} value={active} onChange={setActive} options={lists} />
      </PageHeader>
      <MediaGrid items={items} loading={loading} error={error} />
    </div>
  );
};

export default BrowsePage;
