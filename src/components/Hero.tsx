import { Star } from "lucide-react";
import type { Search } from "../redux/slices/SearchListSlice";
import { backdropUrl, tmdbPageUrl, yearOf } from "../utils/media";
import Searchbar from "./Searchbar";

/** Full-bleed opener: today's #1 trending title as the backdrop, with search on top. */
const Hero = ({ spotlight }: { spotlight?: Search }) => {
  const backdrop = spotlight?.backdrop_path ? backdropUrl(spotlight.backdrop_path) : "";

  return (
    <section className="relative isolate overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-[#213448]">
        {backdrop && (
          <img
            key={backdrop}
            src={backdrop}
            alt=""
            className="size-full object-cover object-top opacity-0 transition-opacity duration-700"
            onLoad={(e) => e.currentTarget.classList.replace("opacity-0", "opacity-100")}
          />
        )}
        <div className="absolute inset-0 bg-linear-to-r from-[#213448]/95 via-[#213448]/70 to-[#213448]/20" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-linear-to-t from-hero-fade to-transparent" />
      </div>

      <div className="mx-auto flex min-h-[30rem] max-w-7xl flex-col justify-center px-4 pb-24 pt-16 sm:px-6 lg:min-h-[34rem]">
        <h1 className="max-w-3xl text-5xl font-extrabold leading-[0.95] text-[#E2E8CE] sm:text-6xl lg:text-7xl">
          What are you watching tonight?
        </h1>
        <p className="mt-5 max-w-xl text-lg text-[#ACBFA4]">
          Search any film or series, save it to your watchlist, and keep a record of everything you’ve seen.
        </p>
        <div className="mt-8">
          <Searchbar />
        </div>

        {spotlight && (
          <a
            href={tmdbPageUrl(spotlight)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 w-fit max-w-full rounded-2xl bg-black/35 px-3.5 py-2 text-sm leading-relaxed text-[#E2E8CE] backdrop-blur-sm hover:bg-black/50"
          >
            <span className="text-[#ACBFA4]">No. 1 trending today: </span>
            <span className="font-semibold">{spotlight.original_title}</span>
            {spotlight.release_date && <span className="text-[#ACBFA4]"> ({yearOf(spotlight.release_date)})</span>}
            {spotlight.vote_average > 0 && (
              <span className="ml-2 inline-flex items-center gap-1 align-[-1px]">
                <Star size={12} className="fill-[#FF7F11] text-[#FF7F11]" />
                {spotlight.vote_average.toFixed(1)}
              </span>
            )}
          </a>
        )}
      </div>
    </section>
  );
};

export default Hero;
