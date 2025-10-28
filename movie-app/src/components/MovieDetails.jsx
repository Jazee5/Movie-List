import { useEffect, useState } from "react";
import { ArrowLeft, Star } from "lucide-react";

function MovieDetails({ imdbID, onBack }) {
    const [movie, setMovie] = useState(null);
    const [loading, setLoading] = useState(true);
    const [fadeIn, setFadeIn] = useState(false);

    const API_URL = "http://www.omdbapi.com?apikey=894c3be2";

    useEffect(() => {
        const fetchMovieDetails = async () => {
            try {
                const response = await fetch(`${API_URL}&i=${imdbID}&plot=full`);
                const data = await response.json();
                setMovie(data);
                setTimeout(() => setFadeIn(true), 100);
            } catch (error) {
                console.error("Error fetching movie details:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchMovieDetails();
    }, [imdbID]);

    if (loading)
        return (
            <div className="text-center text-gray-400 mt-20 animate-pulse">
                Loading movie details...
            </div>
        );

    if (!movie)
        return (
            <div className="text-center text-red-400 mt-20">
                Failed to load movie details.
            </div>
        );

    return (
        <div
            className={`min-h-screen flex flex-col items-center bg-gradient-to-br from-gray-900 via-gray-800 to-black p-8 transition-opacity duration-700 ${fadeIn ? "opacity-100" : "opacity-0"
                }`}
        >
            {/* Back Button */}
            <button
                onClick={onBack}
                className="flex items-center gap-2 text-purple-400 hover:text-purple-300 mb-8 transition"
            >
                <ArrowLeft className="w-5 h-5" />
                Back to List
            </button>

            {/* Main content layout */}
            <div className="flex flex-col md:flex-row items-center md:items-start gap-10 bg-gray-800 bg-opacity-70 rounded-2xl p-8 shadow-2xl max-w-6xl w-full">
                {/* Poster */}
                <img
                    src={
                        movie.Poster !== "N/A"
                            ? movie.Poster
                            : "https://via.placeholder.com/300"
                    }
                    alt={movie.Title}
                    className="w-72 h-[28rem] object-cover rounded-xl shadow-lg border border-gray-700"
                />

                {/* Text info */}
                <div className="flex-1 text-left">
                    <h1 className="text-3xl font-bold text-purple-400 mb-3">
                        {movie.Title}
                    </h1>
                    <p className="text-gray-400 mb-4 italic">
                        {movie.Year} • {movie.Runtime} • {movie.Genre}
                    </p>

                    {/* Rating */}
                    {movie.imdbRating && movie.imdbRating !== "N/A" && (
                        <div className="flex items-center gap-2 text-yellow-400 mb-5">
                            <Star className="w-5 h-5 fill-yellow-400" />
                            <span className="font-semibold">{movie.imdbRating} / 10</span>
                        </div>
                    )}

                    {/* Plot */}
                    {movie.Plot && movie.Plot !== "N/A" && (
                        <div className="bg-gray-900 bg-opacity-70 p-4 rounded-xl border border-gray-700 mb-5">
                            <h2 className="text-xl font-semibold text-purple-300 mb-2">
                                Plot Summary
                            </h2>
                            <p className="text-gray-300 leading-relaxed">{movie.Plot}</p>
                        </div>
                    )}

                    {/* More details */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <p>
                                <span className="text-purple-400 font-semibold">Director:</span>{" "}
                                {movie.Director}
                            </p>
                            <p>
                                <span className="text-purple-400 font-semibold">Writer:</span>{" "}
                                {movie.Writer}
                            </p>
                            <p>
                                <span className="text-purple-400 font-semibold">Actors:</span>{" "}
                                {movie.Actors}
                            </p>
                        </div>
                        <div>
                            <p>
                                <span className="text-purple-400 font-semibold">Language:</span>{" "}
                                {movie.Language}
                            </p>
                            <p>
                                <span className="text-purple-400 font-semibold">Country:</span>{" "}
                                {movie.Country}
                            </p>
                            <p>
                                <span className="text-purple-400 font-semibold">Awards:</span>{" "}
                                {movie.Awards}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default MovieDetails;
