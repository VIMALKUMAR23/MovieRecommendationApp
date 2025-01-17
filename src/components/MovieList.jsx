
import { useGetTrendingMoviesQuery } from "../services/movieApi";
import MovieCard from "./MovieCard";

const MovieList = () => {
  const { data, error, isLoading } = useGetTrendingMoviesQuery();

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>Error fetching data!</p>;

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 p-4">
      {data.results.map((movie) => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </div>
  );
};

export default MovieList;
