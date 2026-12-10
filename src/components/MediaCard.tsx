import { Bookmark, BookmarkCheck, Check, Eye, Film, Star } from "lucide-react";
import type { Search } from "../redux/slices/SearchListSlice";
import { useAppDispatch, useAppSelector } from "../hooks/hooks";
import { addToWatchListCollection, removeFromWatchListCollection } from "../redux/slices/WatchListSlice";
import { addToWatchHistoryCollection, removeFromWatchHistoryCollection } from "../redux/slices/WatchHistorySlice";
import { posterUrl, tmdbPageUrl, yearOf } from "../utils/media";

interface MediaCardProps {
  item: Search;
  /** Position in a ranked list (trending). Shown as a large numeral on the poster. */
  rank?: number;
}

const actionBase =
  "grid size-9 cursor-pointer place-items-center rounded-full backdrop-blur-sm transition-colors";

const MediaCard = ({ item, rank }: MediaCardProps) => {
  const dispatch = useAppDispatch();
  const inWatchlist = useAppSelector((s) => s.watchList.watchListCollection.some((i) => i.id === item.id));
  const watched = useAppSelector((s) => s.watchHistory.watchHistoryCollection.some((i) => i.id === item.id));

  const year = yearOf(item.release_date);
  const poster = posterUrl(item.poster_path);

  const toggleWatchlist = () =>
    dispatch(inWatchlist ? removeFromWatchListCollection(item.id) : addToWatchListCollection(item));
  const toggleWatched = () =>
    dispatch(watched ? removeFromWatchHistoryCollection(item.id) : addToWatchHistoryCollection(item));

  return (
    <article className="group relative flex flex-col gap-2.5">
      <div className="relative aspect-[2/3] overflow-hidden rounded-xl bg-surface-2 ring-1 ring-line">
        <a
          href={tmdbPageUrl(item)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${item.original_title} on TMDB`}
          className="block size-full"
        >
          {poster ? (
            <img
              src={poster}
              alt=""
              loading="lazy"
              className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
          ) : (
            <div className="grid size-full place-items-center text-muted">
              <Film size={36} strokeWidth={1.5} />
            </div>
          )}

          {/* Overview — revealed on hover / keyboard focus */}
          <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/90 via-black/70 to-transparent p-3 pt-12 text-sm leading-snug text-[#E2E8CE] opacity-0 transition-opacity duration-300 group-focus-within:opacity-100 group-hover:opacity-100">
            <p className="line-clamp-5">{item.overview || "No overview available."}</p>
          </div>

          {rank !== undefined && (
            <span
              aria-hidden
              className="rank-numeral pointer-events-none absolute -bottom-1 left-2 text-7xl transition-opacity duration-300 group-focus-within:opacity-0 group-hover:opacity-0"
            >
              {rank}
            </span>
          )}
        </a>

        {item.vote_average > 0 && (
          <span className="pointer-events-none absolute left-2 top-2 flex items-center gap-1 rounded-full bg-black/65 px-2 py-0.5 text-xs font-semibold text-[#E2E8CE] backdrop-blur-sm">
            <Star size={12} className="fill-[#FF7F11] text-[#FF7F11]" />
            {item.vote_average.toFixed(1)}
          </span>
        )}

        <div className="absolute right-2 top-2 flex flex-col gap-1.5">
          <button
            type="button"
            onClick={toggleWatchlist}
            aria-pressed={inWatchlist}
            aria-label={inWatchlist ? "Remove from watchlist" : "Add to watchlist"}
            title={inWatchlist ? "Remove from watchlist" : "Add to watchlist"}
            className={`${actionBase} ${
              inWatchlist
                ? "bg-accent text-accent-ink"
                : "bg-black/55 text-[#E2E8CE] hover:bg-black/75 md:opacity-0 md:group-focus-within:opacity-100 md:group-hover:opacity-100"
            }`}
          >
            {inWatchlist ? <BookmarkCheck size={17} /> : <Bookmark size={17} />}
          </button>
          <button
            type="button"
            onClick={toggleWatched}
            aria-pressed={watched}
            aria-label={watched ? "Remove from watched" : "Mark as watched"}
            title={watched ? "Remove from watched" : "Mark as watched"}
            className={`${actionBase} ${
              watched
                ? "bg-[#ACBFA4] text-[#213448]"
                : "bg-black/55 text-[#E2E8CE] hover:bg-black/75 md:opacity-0 md:group-focus-within:opacity-100 md:group-hover:opacity-100"
            }`}
          >
            {watched ? <Check size={17} strokeWidth={2.75} /> : <Eye size={17} />}
          </button>
        </div>
      </div>

      <div className="px-0.5">
        <h3 className="line-clamp-1 font-sans text-[0.95rem] font-semibold tracking-normal text-fg">
          {item.original_title}
        </h3>
        <p className="flex gap-2 text-sm text-muted">
          {year && <span>{year}</span>}
          <span>{item.media_type === "tv" ? "TV series" : "Film"}</span>
        </p>
      </div>
    </article>
  );
};

export default MediaCard;
