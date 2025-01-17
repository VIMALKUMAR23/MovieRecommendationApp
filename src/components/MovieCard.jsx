const MovieCard = ({ movie }) => {
    return (
      <div className="max-w-xs mx-auto">
        <img
          src={`https://image.tmdb.org/t/p/w500/${movie.poster_path}`}
          alt={movie.title}
          className="rounded-lg"
        />
        <h2 className="text-lg font-bold mt-2">{movie.title}</h2>
        <p className="text-sm text-gray-500">{movie.release_date}</p>
      </div>
    );
  };
  
  export default MovieCard;
  