import { useState, useEffect } from "react";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import MovieList from "./components/MovieList";
import MovieDetails from "./components/MovieDetails";
import Footer from "./components/Footer";

const API_URL = "http://www.omdbapi.com?apikey=894c3be2";

function App() {
  const [movies, setMovies] = useState([]);
  const [searchTerm, setSearchTerm] = useState("Avengers");
  const [selectedMovie, setSelectedMovie] = useState(null);

  const fetchMovies = async () => {
    const response = await fetch(`${API_URL}&s=${searchTerm}`);
    const data = await response.json();
    setMovies(data.Search || []);
  };

  useEffect(() => {
    fetchMovies();
  }, []);

  if (selectedMovie) {
    return <MovieDetails imdbID={selectedMovie} onBack={() => setSelectedMovie(null)} />;
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white text-center">
      <Header />
      <h2 className="text-2xl mt-2 text-purple-400 font-semibold tracking-wide">{searchTerm}</h2>
      <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} onSearch={fetchMovies} />
      <div className="w-full max-w-6xl mt-10 px-6">
        <MovieList movies={movies} onMovieClick={(id) => setSelectedMovie(id)} />
      </div>
      <Footer />
    </div>
  );
}

export default App;
