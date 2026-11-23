
import { useEffect, useMemo, useRef, useState } from "react";
import { trendingByGenre } from "../data/trendingMovies";

function FilterDropdown({ name, value, options, onChange }) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("pointerdown", handleClickOutside);

    return () => {
      document.removeEventListener("pointerdown", handleClickOutside);
    };
  }, []);

  return (
    <div ref={dropdownRef} className="relative w-full">
      <button
        type="button"
        aria-label={`Filter by ${name}`}
        aria-expanded={isOpen}
        onClick={() => setIsOpen((current) => !current)}
        className={`flex h-[48px] w-full items-center justify-between border px-4 font-dm-sans text-xs text-white outline-none transition-colors ${
          isOpen
            ? "border-[#a99bb9] bg-[#695673]"
            : "border-white/10 bg-[#695673] hover:bg-[#795f84]"
        }`}
      >
        <span>{value}</span>

        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`shrink-0 transition-transform duration-200 ${
            isOpen ? "rotate-180" : ""
          }`}
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>

      {isOpen && (
        <div className="absolute left-0 top-full z-50 mt-1 max-h-60 w-full overflow-y-auto border border-[#71358a] bg-[#1b0d20] p-1 shadow-xl">
          {options.map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => {
                onChange(option);
                setIsOpen(false);
              }}
              className={`flex w-full items-center justify-between px-3 py-2.5 text-left font-dm-sans text-xs transition-colors ${
                value === option
                  ? "bg-[#54236d] text-white"
                  : "text-white/80 hover:bg-[#71358a] hover:text-white"
              }`}
            >
              <span>{option}</span>

              {value === option && (
                <span className="ml-2 text-white">✓</span>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function SearchPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const initialFilters = {
    type: "All",
    genre: "All Genres",
    year: "Any Year",
    rating: "Any Rating",
    language: "Any Language",
    sort: "Popular",
    runtime: "Any Runtime",
    region: "Any Region",
  };

  const [filters, setFilters] = useState(initialFilters);

  const movies = useMemo(
    () =>
      trendingByGenre.flatMap((genre) =>
        genre.movies.map((movie) => ({
          ...movie,
          genre: genre.title.replace("Trending in ", ""),
          type: "Movie",
        }))
      ),
    []
  );

  // Eight custom filters
  const filterFields = [
    {
      name: "type",
      options: ["All", "Movie", "TV Series"],
    },
    {
      name: "genre",
      options: [
        "All Genres",
        "Animation",
        "Action",
        "Adventure",
      ],
    },
    {
      name: "year",
      options: [
        "Any Year",
        "2026",
        "2025",
        "2024",
        "2023",
        "2022",
        "2014",
        "2012",
      ],
    },
    {
      name: "rating",
      options: ["Any Rating", "6", "7", "8", "9"],
    },
    {
      name: "language",
      options: ["Any Language", "English"],
    },
    {
      name: "sort",
      options: ["Popular", "Highest Rated", "Newest", "Oldest"],
    },
    {
      name: "runtime",
      options: [
        "Any Runtime",
        "Under 90 min",
        "90–120 min",
        "Over 120 min",
      ],
    },
    {
      name: "region",
      options: [
        "Any Region",
        "United States",
        "United Kingdom",
        "Other",
      ],
    },
  ];

  const updateFilter = (name, value) => {
    setFilters((current) => ({
      ...current,
      [name]: value,
    }));

    setCurrentPage(1);
  };

  // Filter and sort movies
  const filteredMovies = useMemo(() => {
    let results = movies.filter((movie) => {
      const matchesSearch = movie.title
        .toLowerCase()
        .includes(searchQuery.toLowerCase());

      const matchesType =
        filters.type === "All" || movie.type === filters.type;

      const matchesGenre =
        filters.genre === "All Genres" ||
        movie.genre === filters.genre;

      const matchesYear =
        filters.year === "Any Year" ||
        String(movie.year) === filters.year;

      const matchesRating =
        filters.rating === "Any Rating" ||
        movie.rating >= Number(filters.rating);

      return (
        matchesSearch &&
        matchesType &&
        matchesGenre &&
        matchesYear &&
        matchesRating
      );
    });

    if (filters.sort === "Highest Rated") {
      results.sort((a, b) => b.rating - a.rating);
    } else if (filters.sort === "Newest") {
      results.sort((a, b) => b.year - a.year);
    } else if (filters.sort === "Oldest") {
      results.sort((a, b) => a.year - b.year);
    }

    return results;
  }, [movies, searchQuery, filters]);

  // Pagination
  const moviesPerPage = 8;

  const totalPages = Math.ceil(
    filteredMovies.length / moviesPerPage
  );

  const displayedMovies = filteredMovies.slice(
    (currentPage - 1) * moviesPerPage,
    currentPage * moviesPerPage
  );

  const resetFilters = () => {
    setSearchQuery("");
    setFilters({ ...initialFilters });
    setCurrentPage(1);
  };

  return (
    <main
      className="relative min-h-screen w-full bg-cover bg-center bg-fixed bg-no-repeat"
      style={{
        backgroundImage: "url('/images/searchBg.svg')",
      }}
    >
      {/* Search controls */}
      <section className="relative w-full">
        <div className="mx-auto w-full max-w-[1440px] px-6 pb-16 pt-36 sm:px-10 md:px-16">

          {/* Search bar */}
          <form
            onSubmit={(event) => {
              event.preventDefault();
              setCurrentPage(1);
            }}
            className="mx-auto flex w-full max-w-[620px] overflow-hidden rounded-full border border-white/25 bg-white/15 shadow-lg backdrop-blur-xl"
          >
            <input
              type="search"
              value={searchQuery}
              onChange={(event) => {
                setSearchQuery(event.target.value);
                setCurrentPage(1);
              }}
              placeholder="Search For A Movie"
              className="min-w-0 flex-1 bg-transparent px-6 py-4 text-left font-dm-sans text-sm text-white outline-none placeholder:text-white/65"
            />

            <button
              type="submit"
              className="border-l border-white/20 px-7 font-dm-sans text-sm text-white transition-colors hover:bg-white/15"
            >
              Search
            </button>
          </form>

          {/* Eight custom filters */}
          <div className="mx-auto mt-12 grid w-full max-w-[1150px] grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-5">
            {filterFields.map((field) => (
              <FilterDropdown
                key={field.name}
                name={field.name}
                value={filters[field.name]}
                options={field.options}
                onChange={(value) =>
                  updateFilter(field.name, value)
                }
              />
            ))}
          </div>

          {/* Search button */}
          <button
            type="button"
            onClick={() => setCurrentPage(1)}
            className="mx-auto mt-4 flex h-[48px] w-full max-w-[1150px] items-center justify-center bg-[#793b91] font-dm-sans text-sm font-semibold text-white transition-colors hover:bg-[#914eaa]"
          >
            Search Movies
          </button>

          {/* Clear filters */}
          <div className="mx-auto mt-3 flex max-w-[1150px] justify-end">
            <button
              type="button"
              onClick={resetFilters}
              className="font-dm-sans text-xs text-white/65 underline underline-offset-4 transition-colors hover:text-white"
            >
              Clear filters
            </button>
          </div>
        </div>
      </section>

      {/* Search results */}
      <section className="relative w-full px-6 py-14 sm:px-10 md:px-16">
        <div className="mx-auto w-full max-w-[1150px]">

          {/* Results heading */}
          <div className="mb-8 flex items-center justify-between">
            <h2 className="font-dm-sans text-xl font-semibold text-white sm:text-2xl">
              Search Results
            </h2>

            <span className="font-dm-sans text-xs text-white/70">
              {filteredMovies.length} results
            </span>
          </div>

          {/* Movie grid */}
          {displayedMovies.length > 0 ? (
            <div className="grid grid-cols-2 gap-x-5 gap-y-10 sm:grid-cols-3 md:grid-cols-4 md:gap-x-8">
              {displayedMovies.map((movie) => (
                <article key={movie.id} className="min-w-0">
                  <div className="aspect-[2/3] w-full overflow-hidden rounded-md bg-[#24172b]">
                    <img
                      src={movie.poster}
                      alt={`${movie.title} poster`}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </div>

                  <h3 className="mt-3 truncate font-dm-sans text-sm font-medium text-white">
                    {movie.title}
                  </h3>

                  <div className="mt-1 flex items-center justify-between gap-2">
                    <span className="font-dm-sans text-xs text-amber-400">
                      ★ {movie.rating}
                    </span>

                    <span className="font-dm-sans text-xs text-white/70">
                      {movie.year}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="flex min-h-[300px] items-center justify-center">
              <p className="font-dm-sans text-sm text-white">
                No movies found. Try changing your search or filters.
              </p>
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="mt-12 flex items-center justify-center gap-1">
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
                  onClick={() => {
                    setCurrentPage(page);
                    window.scrollTo({
                      top: 0,
                      behavior: "smooth",
                    });
                  }}
                  className={`flex h-12 w-12 items-center justify-center font-dm-sans text-sm transition-colors ${
                    currentPage === page
                      ? "bg-[#71358a] text-white"
                      : "bg-[#695673] text-white/75 hover:bg-[#795f84]"
                  }`}
                >
                  {page}
                </button>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}

export default SearchPage;
