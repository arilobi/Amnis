
import { useMemo, useState } from "react";
import { useLocation, useParams, Link } from "react-router";

import { trendingByGenre } from "../data/trendingMovies";

const initialReviews = [
  {
    id: 1,
    username: "mira",
    date: "April 08, 2026",
    rating: 4,
    text: "A beautifully made film with memorable characters and an engaging story. Definitely worth watching.",
  },
  {
    id: 2,
    username: "alex",
    date: "April 12, 2026",
    rating: 5,
    text: "The visuals and storytelling are excellent. One of my favourite films this year.",
  },
  {
    id: 3,
    username: "sam",
    date: "April 18, 2026",
    rating: 4,
    text: "An entertaining experience from beginning to end. I would recommend giving it a watch.",
  },
];

function MovieReviewsPage() {
  const { id } = useParams();
  const location = useLocation();

  const [selectedRating, setSelectedRating] = useState("all");
  const [sortBy, setSortBy] = useState("recent");
  const [sortMenuOpen, setSortMenuOpen] = useState(false);

  // Reviews passed from MovieDetailsPage.
  const reviews = location.state?.reviews || initialReviews;

  // Movie data.
  const allMovies = useMemo(
    () =>
      trendingByGenre.flatMap((genre) =>
        genre.movies.map((movie) => ({
          ...movie,
          genre: genre.title.replace("Trending in ", ""),
        }))
      ),
    []
  );

  const movie = allMovies.find(
    (item) => String(item.id) === String(id)
  );

  // Placeholder until Supabase authentication is connected.
  const isLoggedIn = false;
  const currentUsername = "you";

  const userReview = reviews.find(
    (review) => review.username === currentUsername
  );

  // Rating breakdown.
  const ratingBreakdown = [5, 4, 3, 2, 1].map((stars) => ({
    stars,
    count: reviews.filter((review) => review.rating === stars).length,
  }));

  const averageRating =
    reviews.length > 0
      ? (
          reviews.reduce(
            (total, review) => total + review.rating,
            0
          ) / reviews.length
        ).toFixed(1)
      : "0.0";

  // Filter and sort reviews.
  const filteredReviews = useMemo(() => {
    let result = [...reviews];

    if (selectedRating !== "all") {
      result = result.filter(
        (review) => review.rating === Number(selectedRating)
      );
    }

    if (sortBy === "highest") {
      result.sort((a, b) => b.rating - a.rating);
    } else {
      result.sort(
        (a, b) => new Date(b.date) - new Date(a.date)
      );
    }

    return result;
  }, [reviews, selectedRating, sortBy]);

  if (!movie) {
    return (
      <main className="flex min-h-[70vh] flex-col items-center justify-center gap-4 bg-[#100613] px-6 text-center text-white">
        <h1 className="font-anton text-4xl uppercase">
          Movie not found
        </h1>

        <Link
          to="/mainpage"
          className="rounded-md bg-[#71358a] px-5 py-3 font-dm-sans text-sm text-white transition-colors hover:bg-[#914eaa]"
        >
          Back to Home
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#100613] px-6 pb-20 pt-36 text-white sm:px-10 md:px-16 lg:px-20">
      <div className="mx-auto w-full max-w-[1440px]">

        {/* Page heading */}
        <div className="mb-10">
          <Link
            to={`/movie/${movie.id}`}
            className="mb-5 inline-flex items-center gap-2 font-dm-sans text-xs text-white/55 transition-colors hover:text-white"
          >
            ← Back to movie
          </Link>

          <p className="mb-3 font-dm-sans text-xs font-semibold uppercase tracking-[0.3em] text-[#a99bb9]">
            Community opinions
          </p>

          <h1 className="font-anton text-4xl uppercase sm:text-5xl">
            {movie.title} Reviews
          </h1>

          <p className="mt-3 font-dm-sans text-sm text-white/50">
            Read what other people think about this movie.
          </p>
        </div>

        {/* Main content and sidebar */}
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_320px]">

          {/* Reviews section */}
          <section className="min-w-0">

            {/* Reviews heading and sorting */}
            <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <h2 className="font-dm-sans text-xl font-semibold">
                  All Reviews
                </h2>

                <p className="mt-1 font-dm-sans text-xs text-white/45">
                  {filteredReviews.length} reviews displayed
                </p>
              </div>

              {/* Custom sorting dropdown */}
              <div className="relative w-full sm:w-44">
                <button
                  type="button"
                  onClick={() =>
                    setSortMenuOpen((current) => !current)
                  }
                  aria-expanded={sortMenuOpen}
                  aria-haspopup="true"
                  className="flex w-full items-center justify-between rounded-md border border-[#71358a] bg-[#1b0d20] px-4 py-3 font-dm-sans text-xs text-white transition-colors hover:bg-[#302335]"
                >
                  <span>
                    {sortBy === "recent"
                      ? "Most Recent"
                      : "Highest Rated"}
                  </span>

                  <span
                    className={`transition-transform duration-200 ${
                      sortMenuOpen ? "rotate-180" : ""
                    }`}
                  >
                    ↓
                  </span>
                </button>

                {sortMenuOpen && (
                  <div className="absolute right-0 top-full z-50 mt-2 w-full overflow-hidden rounded-md border border-[#71358a] bg-[#1b0d20] shadow-xl">
                    <button
                      type="button"
                      onClick={() => {
                        setSortBy("recent");
                        setSortMenuOpen(false);
                      }}
                      className={`block w-full px-4 py-3 text-left font-dm-sans text-xs transition-colors hover:bg-[#54236d] ${
                        sortBy === "recent"
                          ? "bg-[#54236d] text-white"
                          : "text-white/70"
                      }`}
                    >
                      Most Recent
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setSortBy("highest");
                        setSortMenuOpen(false);
                      }}
                      className={`block w-full px-4 py-3 text-left font-dm-sans text-xs transition-colors hover:bg-[#54236d] ${
                        sortBy === "highest"
                          ? "bg-[#54236d] text-white"
                          : "text-white/70"
                      }`}
                    >
                      Highest Rated
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Star rating filters */}
            <div className="mb-8 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setSelectedRating("all")}
                className={`rounded-md border px-4 py-2 font-dm-sans text-xs transition-colors ${
                  selectedRating === "all"
                    ? "border-[#71358a] bg-[#71358a] text-white"
                    : "border-white/15 bg-[#1b0d20] text-white/65 hover:border-[#71358a] hover:text-white"
                }`}
              >
                All ratings
              </button>

              {[5, 4, 3, 2, 1].map((rating) => (
                <button
                  key={rating}
                  type="button"
                  onClick={() =>
                    setSelectedRating(String(rating))
                  }
                  className={`rounded-md border px-4 py-2 font-dm-sans text-xs transition-colors ${
                    selectedRating === String(rating)
                      ? "border-[#71358a] bg-[#71358a] text-white"
                      : "border-white/15 bg-[#1b0d20] text-white/65 hover:border-[#71358a] hover:text-white"
                  }`}
                >
                  {rating} ★
                </button>
              ))}
            </div>

            {/* Review cards */}
            <div className="space-y-5">
              {filteredReviews.length > 0 ? (
                filteredReviews.map((review) => (
                  <article
                    key={review.id}
                    className="rounded-lg border border-[#71358a]/50 bg-[#1b0d20] p-5 sm:p-6"
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#493354] font-dm-sans text-sm font-semibold text-white">
                        {review.username.charAt(0).toUpperCase()}
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-3">
                          <span className="font-dm-sans text-sm font-semibold">
                            {review.username}
                          </span>

                          <span className="text-xs tracking-wider text-amber-400">
                            {"★".repeat(review.rating)}
                            <span className="text-white/20">
                              {"★".repeat(5 - review.rating)}
                            </span>
                          </span>

                          <span className="font-dm-sans text-[10px] text-white/40">
                            {review.date}
                          </span>
                        </div>

                        <p className="mt-3 font-dm-sans text-sm leading-7 text-white/65">
                          {review.text}
                        </p>
                      </div>
                    </div>
                  </article>
                ))
              ) : (
                <div className="rounded-lg border border-white/10 bg-[#1b0d20] px-6 py-12 text-center">
                  <p className="font-dm-sans text-sm text-white/60">
                    No reviews with this rating yet.
                  </p>

                  <button
                    type="button"
                    onClick={() => setSelectedRating("all")}
                    className="mt-4 font-dm-sans text-xs text-[#a99bb9] transition-colors hover:text-white"
                  >
                    Clear filter
                  </button>
                </div>
              )}
            </div>
          </section>

          {/* Right sidebar */}
          <aside className="space-y-6">

            {/* Community rating */}
            <div className="h-fit rounded-lg border border-white/10 bg-[#302335] p-6">
              <h2 className="font-dm-sans text-sm font-semibold">
                Community Rating
              </h2>

              <div className="mt-3 flex items-baseline gap-2">
                <span className="font-dm-sans text-5xl font-semibold">
                  {averageRating}
                </span>

                <span className="font-dm-sans text-sm text-white/40">
                  /5
                </span>
              </div>

              <div className="mt-2 text-lg tracking-wider text-amber-400">
                {"★".repeat(Math.round(Number(averageRating)))}
                <span className="text-white/20">
                  {"★".repeat(
                    5 - Math.round(Number(averageRating))
                  )}
                </span>
              </div>

              <p className="mt-2 font-dm-sans text-xs text-white/45">
                Based on {reviews.length} reviews
              </p>

              {/* Clickable rating breakdown */}
              <div className="mt-7 space-y-4">
                {ratingBreakdown.map((item) => {
                  const percentage =
                    reviews.length > 0
                      ? (item.count / reviews.length) * 100
                      : 0;

                  const isSelected =
                    selectedRating === String(item.stars);

                  return (
                    <button
                      key={item.stars}
                      type="button"
                      onClick={() =>
                        setSelectedRating(
                          isSelected ? "all" : String(item.stars)
                        )
                      }
                      className={`group flex w-full items-center gap-3 text-left ${
                        isSelected ? "opacity-100" : "opacity-80"
                      }`}
                    >
                      <span className="w-8 shrink-0 font-dm-sans text-xs text-white/75">
                        {item.stars} ★
                      </span>

                      <span className="h-2 flex-1 overflow-hidden rounded-full bg-[#65536d]">
                        <span
                          className="block h-full rounded-full bg-[#a56cbd] transition-all duration-300"
                          style={{ width: `${percentage}%` }}
                        />
                      </span>

                      <span className="w-6 text-right font-dm-sans text-xs text-white/50">
                        {item.count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Logged-in user's review */}
            {isLoggedIn && (
              <div className="rounded-lg border border-[#71358a]/60 bg-[#1b0d20] p-6">
                <h2 className="font-dm-sans text-sm font-semibold">
                  Your Rating
                </h2>

                {userReview ? (
                  <>
                    <div className="mt-4 text-xl tracking-wider text-amber-400">
                      {"★".repeat(userReview.rating)}
                      <span className="text-white/20">
                        {"★".repeat(5 - userReview.rating)}
                      </span>
                    </div>

                    <p className="mt-3 font-dm-sans text-xs leading-6 text-white/60">
                      {userReview.text}
                    </p>

                    <Link
                      to={`/movie/${movie.id}`}
                      className="mt-5 inline-block font-dm-sans text-xs text-[#c69bd8] transition-colors hover:text-white"
                    >
                      Edit your review →
                    </Link>
                  </>
                ) : (
                  <>
                    <p className="mt-3 font-dm-sans text-xs leading-6 text-white/55">
                      You haven't rated this movie yet.
                    </p>

                    <Link
                      to={`/movie/${movie.id}`}
                      className="mt-4 inline-block rounded-md bg-[#71358a] px-4 py-3 font-dm-sans text-xs text-white transition-colors hover:bg-[#914eaa]"
                    >
                      Rate this movie
                    </Link>
                  </>
                )}
              </div>
            )}

            {/* Movie details link */}
            <Link
              to={`/movie/${movie.id}`}
              className="block rounded-lg border border-white/10 bg-[#1b0d20] p-5 font-dm-sans text-xs text-white/65 transition-colors hover:border-[#71358a] hover:text-white"
            >
              View {movie.title} details →
            </Link>
          </aside>
        </div>
      </div>
    </main>
  );
}

export default MovieReviewsPage;
