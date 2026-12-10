import { Clapperboard } from "lucide-react";
import { Link, NavLink } from "react-router";
import { useAppSelector } from "../hooks/hooks";
import ThemeToggle from "./ThemeToggle";

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${
    isActive ? "bg-accent text-accent-ink" : "text-muted hover:bg-surface-2 hover:text-fg"
  }`;

const Count = ({ n }: { n: number }) =>
  n > 0 ? (
    <span className="rounded-full bg-fg/10 px-1.5 text-xs tabular-nums">{n}</span>
  ) : null;

const Navbar = () => {
  const watchlist = useAppSelector((s) => s.watchList.watchListCollection.length);
  const watched = useAppSelector((s) => s.watchHistory.watchHistoryCollection.length);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-nav backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-6 gap-y-2 px-4 py-3 sm:px-6">
        <Link to="/" className="flex items-center gap-2 text-fg">
          <span className="grid size-9 place-items-center rounded-lg bg-accent text-accent-ink">
            <Clapperboard size={18} strokeWidth={2.25} />
          </span>
          <span className="font-display text-xl font-extrabold tracking-tight">ShowTracker</span>
        </Link>

        <div className="ml-auto sm:order-last">
          <ThemeToggle />
        </div>

        <nav
          aria-label="Main"
          className="-mx-1 flex w-full gap-1 overflow-x-auto px-1 [scrollbar-width:none] sm:mx-0 sm:w-auto sm:flex-1 sm:justify-center"
        >
          <NavLink to="/" end className={linkClass}>Home</NavLink>
          <NavLink to="/movies" className={linkClass}>Movies</NavLink>
          <NavLink to="/tvseries" className={linkClass}>TV shows</NavLink>
          <NavLink to="/watchlist" className={linkClass}>
            Watchlist <Count n={watchlist} />
          </NavLink>
          <NavLink to="/watchhistory" className={linkClass}>
            Watched <Count n={watched} />
          </NavLink>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
