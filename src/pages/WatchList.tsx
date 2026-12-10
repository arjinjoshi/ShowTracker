import { Bookmark } from "lucide-react";
import { useAppDispatch, useAppSelector } from "../hooks/hooks";
import { clearWatchListCollection } from "../redux/slices/WatchListSlice";
import CollectionPage from "./CollectionPage";

const WatchList = () => {
  const { watchListCollection } = useAppSelector((s) => s.watchList);
  const dispatch = useAppDispatch();
  return (
    <CollectionPage
      title="Watchlist"
      noun="your watchlist"
      items={watchListCollection}
      onClear={() => dispatch(clearWatchListCollection())}
      empty={{
        icon: <Bookmark size={24} />,
        title: "Your watchlist is empty",
        body: "Tap the bookmark on any poster to save it here for later.",
      }}
    />
  );
};

export default WatchList;
