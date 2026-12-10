import type { ReactNode } from "react";
import { Trash2 } from "lucide-react";
import type { Search } from "../redux/slices/SearchListSlice";
import PageHeader from "../components/PageHeader";
import MediaGrid from "../components/MediaGrid";
import EmptyState from "../components/EmptyState";

interface CollectionPageProps {
  title: string;
  items: Search[];
  noun: string;
  onClear: () => void;
  empty: { icon: ReactNode; title: string; body: string };
}

/** Shared layout for Watchlist and Watched. Newest additions show first. */
const CollectionPage = ({ title, items, noun, onClear, empty }: CollectionPageProps) => {
  const clear = () => {
    if (window.confirm(`Remove all ${items.length} titles from ${noun}? This can’t be undone.`)) onClear();
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <PageHeader
        title={title}
        description={items.length ? `${items.length} ${items.length === 1 ? "title" : "titles"}` : undefined}
      >
        {items.length > 0 && (
          <button
            type="button"
            onClick={clear}
            className="flex cursor-pointer items-center gap-2 rounded-full border border-line px-4 py-2 text-sm font-medium text-muted transition-colors hover:border-accent hover:text-accent-text"
          >
            <Trash2 size={16} /> Clear all
          </button>
        )}
      </PageHeader>
      <MediaGrid
        items={[...items].reverse()}
        empty={<EmptyState {...empty} action={{ to: "/", label: "Find something to watch" }} />}
      />
    </div>
  );
};

export default CollectionPage;
