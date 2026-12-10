import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Search } from "./SearchListSlice";
import { notify } from "../../utils/notify";

const STORAGE_KEY = "watchListCollection";

interface WatchListCollection {
    watchListCollection: Search[];
}

const load = (): Search[] => {
    try {
        const stored = localStorage.getItem(STORAGE_KEY);
        return stored ? (JSON.parse(stored) as Search[]) : [];
    } catch {
        return [];
    }
};

const save = (items: Search[]) => localStorage.setItem(STORAGE_KEY, JSON.stringify(items));

const initialState: WatchListCollection = {
    watchListCollection: load(),
};

const WatchListSlice = createSlice({
    name: "watchlist",
    initialState,
    reducers: {
        setwatchListCollection: (state, action: PayloadAction<Search[]>) => {
            state.watchListCollection = action.payload;
            save(state.watchListCollection);
        },
        addToWatchListCollection: (state, action: PayloadAction<Search>) => {
            const alreadyExist = state.watchListCollection.some(item => item.id === action.payload.id);
            if (alreadyExist) return;
            state.watchListCollection.push(action.payload);
            save(state.watchListCollection);
            notify.success(`Added “${action.payload.original_title}” to your watchlist`);
        },
        removeFromWatchListCollection: (state, action: PayloadAction<number>) => {
            state.watchListCollection = state.watchListCollection.filter(item => item.id !== action.payload);
            save(state.watchListCollection);
            notify.removed("Removed from your watchlist");
        },
        clearWatchListCollection: state => {
            state.watchListCollection = [];
            localStorage.removeItem(STORAGE_KEY);
            notify.removed("Watchlist cleared");
        },
    },
});

export const {
    setwatchListCollection,
    addToWatchListCollection,
    removeFromWatchListCollection,
    clearWatchListCollection,
} = WatchListSlice.actions;

export default WatchListSlice.reducer;
