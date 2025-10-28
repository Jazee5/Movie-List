function SearchBar({ searchTerm, setSearchTerm, onSearch }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8 mb-10"
    >
      <input
        type="text"
        placeholder="Search for a movie..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="w-72 sm:w-96 px-4 py-2 rounded-full bg-gray-100 text-gray-900 placeholder-gray-500 focus:ring-4 focus:ring-purple-500 focus:outline-none shadow-md"
      />

      <button
        type="submit"
        className="px-6 py-2 rounded-full bg-purple-600 hover:bg-purple-700 text-white font-semibold shadow-lg transition btn-glow"
      >
        Search
      </button>
    </form>
  );
}

export default SearchBar;
