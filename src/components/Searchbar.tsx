import { useState, type FormEvent } from "react";
import { Search as SearchIcon } from "lucide-react";
import { useAppDispatch, useAppSelector } from "../hooks/hooks";
import { setActiveTab, setQuery, type media_type } from "../redux/slices/SearchListSlice";

const Searchbar = () => {
  const [text, setText] = useState("");
  const dispatch = useAppDispatch();
  const { activeTab } = useAppSelector((s) => s.search);

  const submitHandler = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!text.trim()) return;
    dispatch(setQuery(text));
  };

  return (
    <form
      onSubmit={submitHandler}
      role="search"
      className="flex w-full max-w-2xl flex-col gap-2 rounded-2xl border border-line bg-surface/90 p-2 shadow-2xl shadow-black/20 backdrop-blur-md sm:flex-row sm:items-center"
    >
      <label className="flex flex-1 items-center gap-3 px-3">
        <SearchIcon size={20} className="shrink-0 text-muted" />
        <span className="sr-only">Search title</span>
        <input
          className="w-full bg-transparent py-2.5 text-base text-fg placeholder:text-muted focus:outline-none"
          onChange={(e) => setText(e.target.value)}
          type="search"
          value={text}
          placeholder={activeTab === "tv" ? "Search TV shows by title" : "Search movies by title"}
        />
      </label>
      <div className="flex items-center gap-2">
        <select
          aria-label="Search in"
          value={activeTab}
          onChange={(e) => dispatch(setActiveTab(e.target.value as media_type))}
          className="flex-1 cursor-pointer rounded-xl border border-line bg-surface-2 px-3 py-2.5 text-sm font-medium text-fg sm:flex-none"
        >
          <option value="movie">Movies</option>
          <option value="tv">TV shows</option>
        </select>
        <button className="cursor-pointer rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-accent-ink transition-transform active:scale-95">
          Search
        </button>
      </div>
    </form>
  );
};

export default Searchbar;
