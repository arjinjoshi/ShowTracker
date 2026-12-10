import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Search } from "./SearchListSlice";
import { notify } from "../../utils/notify";

const STORAGE_KEY = "watchHistoryCollection";

interface WatchHistoryCollection {
    watchHistoryCollection: Search[];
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

const initialState: WatchHistoryCollection = {
    watchHistoryCollection: load(),
};

const WatchHistorySlice = createSlice({
    name: "watchhistory",
    initialState,
    reducers: {
        setWatchHistoryCollection: (state, action: PayloadAction<Search[]>) => {
            state.watchHistoryCollection = action.payload;
            save(state.watchHistoryCollection);
        },
        addToWatchHistoryCollection: (state, action: PayloadAction<Search>) => {
            const alreadyExist = state.watchHistoryCollection.some(item => item.id === action.payload.id);
            if (alreadyExist) return;
            state.watchHistoryCollection.push(action.payload);
            save(state.watchHistoryCollection);
            notify.success(`Marked “${action.payload.original_title}” as watched`);
        },
        removeFromWatchHistoryCollection: (state, action: PayloadAction<number>) => {
            state.watchHistoryCollection = state.watchHistoryCollection.filter(item => item.id !== action.payload);
            save(state.watchHistoryCollection);
            notify.removed("Removed from watched");
        },
        clearwatchHistoryCollection: state => {
            state.watchHistoryCollection = [];
            localStorage.removeItem(STORAGE_KEY);
            notify.removed("Watched list cleared");
        },
    },
});

export const {
    setWatchHistoryCollection,
    addToWatchHistoryCollection,
    removeFromWatchHistoryCollection,
    clearwatchHistoryCollection,
} = WatchHistorySlice.actions;

export default WatchHistorySlice.reducer;
