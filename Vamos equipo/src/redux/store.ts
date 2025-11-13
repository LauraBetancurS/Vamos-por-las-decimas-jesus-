import { configureStore } from "@reduxjs/toolkit";
import digimonReducer from "./slices/DigimonSlice.ts";

export const store = configureStore({
  reducer: {
    digimonState: digimonReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
