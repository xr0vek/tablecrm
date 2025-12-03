import { configureStore } from "@reduxjs/toolkit";
import { tokenReducer } from "../entities/tokenSlice";

export const store = configureStore({
  reducer: {
    token: tokenReducer
  },
});

export type AppStore = typeof store;
export type AppDispatch = typeof store.dispatch;
export type RootState = ReturnType<typeof store.getState>;
