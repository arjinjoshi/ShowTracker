import type { ReactNode } from "react";
import type { Search } from "../redux/slices/SearchListSlice";
import MediaCard from "./MediaCard";

const gridClass =
  "grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6";

interface MediaGridProps {
  items: Search[];
  loading?: boolean;
  error?: boolean;
  ranked?: boolean;
  empty?: ReactNode;
}

const Skeleton = () => (
  <div className={gridClass} aria-hidden>
    {Array.from({ length: 12 }, (_, i) => (
      <div key={i} className="flex flex-col gap-2.5">
        <div className="aspect-[2/3] animate-pulse rounded-xl bg-surface-2" />
        <div className="h-4 w-3/4 animate-pulse rounded bg-surface-2" />
        <div className="h-3 w-1/3 animate-pulse rounded bg-surface-2" />
      </div>
    ))}
  </div>
);

const MediaGrid = ({ items, loading, error, ranked, empty }: MediaGridProps) => {
  if (loading)
    return (
      <div role="status" aria-label="Loading">
        <Skeleton />
      </div>
    );

  if (error)
    return (
      <p role="alert" className="rounded-xl border border-line bg-surface p-6 text-muted">
        Couldn’t reach TMDB. Check your connection and API token in <code>.env</code>, then reload the page.
      </p>
    );

  if (items.length === 0) return <>{empty}</>;

  return (
    <div className={gridClass}>
      {items.map((item, i) => (
        <MediaCard key={`${item.media_type}-${item.id}`} item={item} rank={ranked ? i + 1 : undefined} />
      ))}
    </div>
  );
};

export default MediaGrid;
