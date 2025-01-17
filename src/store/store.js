import { configureStore } from "@reduxjs/toolkit";
import { movieApi } from "../services/movieApi";

const store = configureStore({
  reducer: {
    // add movieApi info here
    [movieApi.reducerPath]: movieApi.reducer,
  },
  //   we need to access default middleware in your store
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(movieApi.middleware),
});

export default store;
