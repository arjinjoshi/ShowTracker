import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export type media_type = "movie" | "tv";

export interface Search {
    id: number;
    original_title: string;
    poster_path: string;
    backdrop_path?: string;
    release_date: string;
    overview: string;
    vote_average: number;
    media_type: media_type;
}

interface SearchState {
    query: string;
    activeTab: media_type;
}

const initialState: SearchState = {
    query: "",
    activeTab: "movie",
};

const searchListSlice = createSlice({
    name: "search",
    initialState,
    reducers: {
        setQuery: (state, action: PayloadAction<string>) => {
            state.query = action.payload.trim();
        },
        setActiveTab: (state, action: PayloadAction<media_type>) => {
            state.activeTab = action.payload;
        },
        clearQuery: state => {
            state.query = "";
        },
    },
});

export const { setQuery, setActiveTab, clearQuery } = searchListSlice.actions;

export default searchListSlice.reducer;
