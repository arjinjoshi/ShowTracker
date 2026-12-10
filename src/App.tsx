import { Route, Routes } from "react-router";
import { ToastContainer } from "react-toastify";
import HomePage from "./pages/HomePage";
import WatchList from "./pages/WatchList";
import WatchHistory from "./pages/WatchHistory";
import Movies from "./pages/Movies";
import TVShows from "./pages/TVShows";
import Navbar from "./components/Navbar";
import { useTheme } from "./theme/ThemeContext";

const App = () => {
  const { theme } = useTheme();

  return (
    <div className="flex min-h-screen flex-col bg-bg text-fg">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/watchlist" element={<WatchList />} />
          <Route path="/watchhistory" element={<WatchHistory />} />
          <Route path="/movies" element={<Movies />} />
          <Route path="/tvseries" element={<TVShows />} />
        </Routes>
      </main>
      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-2 px-4 py-6 text-sm text-muted sm:px-6">
          <p>ShowTracker — your watchlist and watch history are saved in this browser.</p>
          <p>
            Data and images from{" "}
            <a href="https://www.themoviedb.org/" target="_blank" rel="noopener noreferrer" className="underline hover:text-fg">
              TMDB
            </a>
            . This product uses the TMDB API but is not endorsed or certified by TMDB.
          </p>
        </div>
      </footer>
      <ToastContainer theme={theme} />
    </div>
  );
};

export default App;
