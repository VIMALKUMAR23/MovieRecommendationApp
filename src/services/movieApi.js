import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const movieApi = createApi({
  reducerPath: 'movieApi',
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://api.themoviedb.org/3/',
    // prepareHeaders is a function provided by RTK Query's fetchBaseQuery.
    prepareHeaders: (headers) => {
                                    // Bearer Token: A type of access token that proves your identity and permissions.
      headers.set('Authorization', `Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIwNzMwODJhZDFjMzY0MDU5NGYzMGEyZmEzNTEzYmM2NCIsIm5iZiI6MTczNzA5MjI1MC42MDQsInN1YiI6IjY3ODllYzlhODY3N2JkZmFkZmFkNGIzNiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.sTf0KdFwYFmlSAMzU_yF5_LaVEEHPDMUuVIfbz5V1_g`);
      return headers;
    },
  }),
  endpoints: (builder) => ({
    getTrendingMovies: builder.query({
      query: () => 'trending/movie/week',
    }),
  }),
});
// this hook from redux toolkit auto-generated
export const { useGetTrendingMoviesQuery } = movieApi;
