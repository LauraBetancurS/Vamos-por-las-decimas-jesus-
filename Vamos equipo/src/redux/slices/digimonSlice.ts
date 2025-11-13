// redux/slices/digimonSlice.ts
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Digimon } from "../../types/types";




type InitialState = {
  digimons: Digimon[];
  favorites: Digimon[];
};

const initialState: InitialState = {
  digimons: [],
  favorites: [],
};

export const digimonSlice = createSlice({
  name: "digimonState",
  initialState,
  reducers: {
    saveDigimons: (state, action: PayloadAction<Digimon[]>) => {
      state.digimons = action.payload;
    },

    addDigimon: (state, action: PayloadAction<Digimon>) => {
      state.favorites = [...state.favorites, action.payload];
    },
  },
});

export const { saveDigimons, addDigimon } = digimonSlice.actions;

export default digimonSlice.reducer;