
import { useMemo, useState } from "react";
import { trendingByGenre } from "../data/trendingMovies";

const allGenres = [
  "Action",
  "Adventure",
  "Animation",
  "Comedy",
  "Crime",
  "Documentary",
  "Drama",
  "Fantasy",
  "Horror",
  "Mystery",
  "Romance",
  "Science Fiction",
  "Thriller",
  "War",
  "History",
];

const MOVIES_PER_PAGE = 6;

function GenresPage() {
  const [selectedGenre, setSelectedGenre] = useState("Action");
  const [currentPage, setCurrentPage] = useState(1);

  const movies = useMemo(() => {
    const allMovies = trendingByGenre.flatMap((genre) =>
      genre.movies.map((movie) => ({
        ...movie,
        genre: genre.title.replace("Trending in ", ""),
      }))
    );

    return allMovies.filter(
      (movie) => movie.genre === selectedGenre
    );
  }, [selectedGenre]);

  const totalPages = Math.ceil(movies.length / MOVIES_PER_PAGE);

  const displayedMovies = movies.slice(
    (currentPage - 1) * MOVIES_PER_PAGE,
    currentPage * MOVIES_PER_PAGE
  );

  const handleGenreChange = (genre) => {
    setSelectedGenre(genre);
    setCurrentPage(1);
  };

  return (
    <main className="h-screen overflow-hidden bg-[#100613] text-white">
      <section className="mx-auto flex h-full w-full max-w-[1600px] gap-8 px-6 pb-8 pt-32 sm:px-10 md:gap-12 md:px-16 lg:px-20">

        {/* Fixed genre sidebar */}
        <aside className="h-full w-[110px] shrink-0 overflow-y-auto self-start pb-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:w-[140px]">
          <h1 className="mb-8 font-dm-sans text-xl font-medium">
            Genres
          </h1>

          <nav
            aria-label="Movie genres"
            className="flex flex-col items-start gap-4"
          >
            {allGenres.map((genre) => (
              <button
                key={genre}
                type="button"
                onClick={() => handleGenreChange(genre)}
                aria-pressed={selectedGenre === genre}
                className={`text-left font-dm-sans text-sm transition-colors duration-200 sm:text-base ${
                  selectedGenre === genre
                    ? "font-semibold text-[#a65cc1]"
                    : "text-[#a99fb1] hover:text-white"
                }`}
              >
                {genre}
              </button>
            ))}
          </nav>
        </aside>

        {/* Independently scrolling movie section */}
        <div className="min-w-0 flex-1 overflow-y-auto pb-10 pt-[52px] [scrollbar-width:thin] [scrollbar-color:#71358a_transparent]">

          {displayedMovies.length > 0 ? (
            <>
              {/* Movie cards */}
              <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">

                {displayedMovies.map((movie) => (
                  <article
                    key={movie.id}
                    className="w-full min-w-0"
                  >
                    {/* Poster */}
                    <div className="aspect-[2/3] w-full overflow-hidden rounded-md bg-[#24172b]">
                      <img
                        src={movie.poster}
                        alt={`${movie.title} poster`}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                      />
                    </div>

                    {/* Movie title */}
                    <h2 className="mt-3 min-h-[40px] font-dm-sans text-sm font-semibold leading-5 text-white">
                      {movie.title}
                    </h2>

                    {/* Rating and year */}
                    <div className="mt-2 flex items-center justify-between gap-2">
                      <span className="font-dm-sans text-xs text-amber-400">
                        ★ {movie.rating}
                      </span>

                      <span className="font-dm-sans text-xs text-white/60">
                        {movie.year}
                      </span>
                    </div>
                  </article>
                ))}

              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="mt-14 flex items-center justify-center gap-2">
                  <button
                    type="button"
                    disabled={currentPage === 1}
                    onClick={() =>
                      setCurrentPage((page) => page - 1)
                    }
                    className="h-10 rounded-md border border-white/15 px-4 text-sm text-white transition-colors hover:bg-[#71358a] disabled:cursor-not-allowed disabled:opacity-30"
                  >
                    Previous
                  </button>

                  {Array.from(
                    { length: totalPages },
                    (_, index) => index + 1
                  ).map((page) => (
                    <button
                      key={page}
                      type="button"
                      aria-label={`Go to page ${page}`}
                      aria-current={
                        currentPage === page ? "page" : undefined
                      }
                      onClick={() => setCurrentPage(page)}
                      className={`h-10 w-10 rounded-md font-dm-sans text-sm transition-colors ${
                        currentPage === page
                          ? "bg-[#71358a] text-white"
                          : "bg-[#302335] text-white/70 hover:bg-[#54236d]"
                      }`}
                    >
                      {page}
                    </button>
                  ))}

                  <button
                    type="button"
                    disabled={currentPage === totalPages}
                    onClick={() =>
                      setCurrentPage((page) => page + 1)
                    }
                    className="h-10 rounded-md border border-white/15 px-4 text-sm text-white transition-colors hover:bg-[#71358a] disabled:cursor-not-allowed disabled:opacity-30"
                  >
                    Next
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="flex min-h-[300px] items-center justify-center">
              <p className="font-dm-sans text-sm text-white/60">
                No titles available in this genre yet.
              </p>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}

export default GenresPage;
