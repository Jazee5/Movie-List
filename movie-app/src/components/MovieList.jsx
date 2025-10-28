import MovieCard from "./MovieCard";

function MovieList({ movies, onMovieClick }) {
  if (movies.length === 0) {
    return <p>No movies found.</p>;
  }

  return (
    <div className="movie-grid">
      {movies.map((movie) => (
        <div key={movie.imdbID} onClick={() => onMovieClick(movie.imdbID)} className="cursor-pointer">
          <MovieCard movie={movie} />
        </div>
      ))}
    </div>
  );
}

export default MovieList;
