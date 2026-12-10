import { Eye } from "lucide-react";
import { useAppDispatch, useAppSelector } from "../hooks/hooks";
import { clearwatchHistoryCollection } from "../redux/slices/WatchHistorySlice";
import CollectionPage from "./CollectionPage";

const WatchHistory = () => {
  const { watchHistoryCollection } = useAppSelector((s) => s.watchHistory);
  const dispatch = useAppDispatch();
  return (
    <CollectionPage
      title="Watched"
      noun="your watched list"
      items={watchHistoryCollection}
      onClear={() => dispatch(clearwatchHistoryCollection())}
      empty={{
        icon: <Eye size={24} />,
        title: "Nothing marked as watched yet",
        body: "Tap the eye on any poster once you’ve seen it to keep a record here.",
      }}
    />
  );
};

export default WatchHistory;
