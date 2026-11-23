
import { useMemo, useState } from "react";
import { Link } from "react-router";
import { trendingByGenre } from "../data/trendingMovies";

const allMovies = trendingByGenre.flatMap((genre) => genre.movies);

const initialWatchlist = [
  { movieId: 6, status: "Want to Watch" },
  { movieId: 7, status: "Watched" },
  { movieId: 8, status: "Watched" },
  { movieId: 9, status: "Paused" },
  { movieId: 10, status: "Dropped" },
  { movieId: 2, status: "Want to Watch" },
  { movieId: 3, status: "Watched" },
  { movieId: 11, status: "Paused" },
];

const categories = [
  "All",
  "Want to Watch",
  "Watched",
  "Dropped",
  "Paused",
];

function WatchlistPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [watchlist] = useState(initialWatchlist);
  const [showCategoryInput, setShowCategoryInput] = useState(false);
  const [newCategory, setNewCategory] = useState("");
  const [customCategories, setCustomCategories] = useState([]);

  const visibleMovies = useMemo(() => {
    return watchlist
      .filter(
        (item) =>
          activeCategory === "All" || item.status === activeCategory
      )
      .map((item) => ({
        ...allMovies.find((movie) => movie.id === item.movieId),
        status: item.status,
      }))
      .filter((movie) => movie.id);
  }, [activeCategory, watchlist]);

  const addCategory = (event) => {
    event.preventDefault();

    const name = newCategory.trim();

    if (
      !name ||
      categories.includes(name) ||
      customCategories.some(
        (category) => category.toLowerCase() === name.toLowerCase()
      )
    ) {
      return;
    }

    setCustomCategories((current) => [...current, name]);
    setNewCategory("");
    setShowCategoryInput(false);
  };

  const cancelCategory = () => {
    setNewCategory("");
    setShowCategoryInput(false);
  };

  return (
    <main className="min-h-screen bg-[#100713] px-5 pb-28 pt-32 text-white sm:px-8 md:px-12 lg:px-16">
      <div className="mx-auto max-w-[1600px]">
        <Link
          to="/profile"
          className="mb-8 inline-block text-sm text-white/55 transition-colors hover:text-white"
        >
          ← Back to profile
        </Link>

        <h1 className="font-dm-sans text-3xl font-semibold">
          My Watchlist
        </h1>

        <p className="mt-2 text-sm text-white/50">
          Your movies, organised your way.
        </p>

        {/* Categories */}
        <div className="mt-10 flex flex-wrap gap-3">
          {[...categories, ...customCategories].map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`min-w-[125px] px-6 py-3 text-sm transition-colors ${
                activeCategory === category
                  ? "bg-[#a99bb9] text-white"
                  : "border border-white/20 bg-transparent text-white/75 hover:bg-white/10"
              }`}
            >
              {category}
            </button>
          ))}

          <button
            type="button"
            onClick={() => {
              setNewCategory("");
              setShowCategoryInput(true);
            }}
            className="border border-white/30 px-6 py-3 text-sm text-white transition-colors hover:bg-white/10"
          >
            + Add a Category
          </button>
        </div>

        {/* Add category form */}
        {showCategoryInput && (
          <form
            onSubmit={addCategory}
            className="mt-5 flex w-full max-w-lg flex-wrap gap-3"
          >
            <input
              value={newCategory}
              onChange={(event) => setNewCategory(event.target.value)}
              placeholder="Category name"
              autoFocus
              className="min-w-0 flex-1 border border-white/20 bg-[#1b0d20] px-4 py-3 text-sm text-white outline-none focus:border-[#a99bb9]"
            />

            <button
              type="submit"
              disabled={!newCategory.trim()}
              className="bg-[#71358a] px-5 py-3 text-sm text-white transition-colors hover:bg-[#85449e] disabled:cursor-not-allowed disabled:opacity-40"
            >
              Add
            </button>

            <button
              type="button"
              onClick={cancelCategory}
              className="border border-white/25 px-5 py-3 text-sm text-white/75 transition-colors hover:border-white/50 hover:bg-white/10 hover:text-white"
            >
              Cancel
            </button>
          </form>
        )}

        {/* Movie count */}
        <div className="mt-12 flex items-center justify-between gap-4">
          <h2 className="text-xl font-semibold">
            {activeCategory}
          </h2>

          <span className="text-xs text-white/45">
            {visibleMovies.length} movies
          </span>
        </div>

        {/* Movies */}
        {visibleMovies.length > 0 ? (
          <div className="mt-7 grid grid-cols-2 gap-x-5 gap-y-10 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
            {visibleMovies.map((movie) => (
              <Link
                key={`${movie.id}-${movie.status}`}
                to={`/movie/${movie.id}`}
                className="group min-w-0"
              >
                <div className="aspect-[2/3] overflow-hidden bg-[#24172b]">
                  <img
                    src={movie.poster}
                    alt={`${movie.title} poster`}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <h3 className="mt-3 truncate text-sm font-medium text-white group-hover:text-[#a99bb9]">
                  {movie.title}
                </h3>

                <div className="mt-1 flex items-center justify-between gap-2 text-xs text-white/50">
                  <span>{movie.year}</span>
                  <span>★ {movie.rating}</span>
                </div>

                <p className="mt-2 text-xs text-[#a99bb9]">
                  {movie.status}
                </p>
              </Link>
            ))}
          </div>
        ) : (
          <p className="mt-12 text-sm text-white/50">
            No movies in this category yet.
          </p>
        )}
      </div>
    </main>
  );
}

export default WatchlistPage;
