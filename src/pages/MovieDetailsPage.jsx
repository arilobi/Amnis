
import { useEffect, useMemo, useState } from "react";
import { useParams, Link } from "react-router";

import { trendingByGenre } from "../data/trendingMovies";
import MovieCard from "../components/movies/MovieCard";
import ReviewModal from "../components/movies/ReviewModal";
import MovieReviewList from "../components/movies/MovieReviewList";

import { useProfileReviews } from "../hooks/useProfileReviews";
import { CURRENT_USER_ID } from "../data/profileReviews";

const watchlistOptions = [
  "Currently Watching",
  "Paused",
  "Dropped",
  "Custom",
];

const watchGlassCSS = `
  .lg-watch {
    position: relative;
    isolation: isolate;
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.35);
  }

  .lg-watch:focus-visible {
    outline: 2px solid rgba(255, 255, 255, 0.6);
    outline-offset: 3px;
  }

  .lg-watch-distort {
    position: absolute;
    inset: 0;
    border-radius: inherit;
    z-index: 0;
    pointer-events: none;
    -webkit-backdrop-filter: blur(10px) saturate(190%) brightness(1.1);
    backdrop-filter: blur(10px) saturate(190%) brightness(1.1);
    backdrop-filter: blur(4px) url(#watch-liquid-glass) saturate(190%) brightness(1.12);
  }

  .lg-watch-tint {
    position: absolute;
    inset: 0;
    border-radius: inherit;
    z-index: 1;
    pointer-events: none;
    background: rgba(255, 255, 255, 0.09);
    transition: background 0.3s ease;
  }

  .lg-watch:hover .lg-watch-tint,
  .lg-watch:focus-within .lg-watch-tint {
    background: rgba(113, 53, 138, 0.5);
  }

  .lg-watch-saved .lg-watch-tint {
    background: rgba(113, 53, 138, 0.35);
  }

  .lg-watch-rim {
    position: absolute;
    inset: 0;
    z-index: 2;
    border-radius: inherit;
    pointer-events: none;
    background: linear-gradient(
      180deg,
      rgba(255,255,255,0.2) 0%,
      rgba(255,255,255,0.04) 45%,
      rgba(255,255,255,0) 100%
    );
    box-shadow:
      inset 2px 2px 1px -1px rgba(255,255,255,0.7),
      inset -2px -2px 1px -1px rgba(255,255,255,0.35),
      inset 0 0 14px 2px rgba(255,255,255,0.1),
      inset 0 -5px 10px -5px rgba(255,255,255,0.18);
  }

  .lg-watch-dropdown {
    background: rgba(27, 13, 32, 0.82);
    -webkit-backdrop-filter: blur(18px) saturate(180%);
    backdrop-filter: blur(18px) saturate(180%);
    box-shadow: 0 12px 30px rgba(0, 0, 0, 0.4);
  }
`;

function MovieDetailsPage() {
  const { id } = useParams();

  const [savedStatus, setSavedStatus] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);
  const [editingReview, setEditingReview] = useState(null);

  const {
    reviews,
    addReview,
    updateReview,
  } = useProfileReviews();

  // Only reviews belonging to this movie.
  const reviewsList = reviews.filter(
    (review) => String(review.movieId) === String(id)
  );

  // Check whether the current user has already reviewed this movie.
  const ownMovieReview = reviewsList.find(
    (review) => review.userId === CURRENT_USER_ID
  );

  // Scroll to the top whenever a different movie is opened.
  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });
  }, [id]);

  // Reset the local watchlist selection when changing movies.
  useEffect(() => {
    setSavedStatus("");
    setMenuOpen(false);
    setIsReviewModalOpen(false);
    setEditingReview(null);
  }, [id]);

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

  const recommendations = allMovies
    .filter((item) => item.id !== movie?.id)
    .filter((item) => item.genre === movie?.genre)
    .slice(0, 5);

  const handleWatchlistChange = (status) => {
    setSavedStatus(status);
    setMenuOpen(false);
  };

  // Submit a new review or update an existing review.
  const handleReviewSubmit = ({
    rating,
    text,
    containsSpoilers,
  }) => {
    if (editingReview) {
      updateReview(editingReview.id, {
        rating,
        text,
        containsSpoilers,
      });

      setEditingReview(null);
    } else {
      // Prevent duplicate reviews for the same movie.
      if (ownMovieReview) return;

      addReview({
        userId: CURRENT_USER_ID,
        username: "Red",
        movieId: Number(id),
        rating,
        text,
        containsSpoilers,
      });
    }

    setIsReviewModalOpen(false);
  };

  const handleEditOwnReview = (review) => {
    setEditingReview(review);
    setIsReviewModalOpen(true);
  };

  const handleOpenReviewModal = () => {
    if (ownMovieReview) {
      handleEditOwnReview(ownMovieReview);
    } else {
      setEditingReview(null);
      setIsReviewModalOpen(true);
    }
  };

  if (!movie) {
    return (
      <main className="flex min-h-[70vh] flex-col items-center justify-center gap-4 bg-[#100613] px-6 text-center text-white">
        <h1 className="font-anton text-4xl uppercase">
          Movie not found
        </h1>

        <p className="font-dm-sans text-sm text-white/60">
          We couldn't find the movie you're looking for.
        </p>

        <Link
          to="/mainpage"
          className="rounded-md bg-[#71358a] px-5 py-3 font-dm-sans text-sm text-white transition-colors hover:bg-[#914eaa]"
        >
          Back to Home
        </Link>
      </main>
    );
  }

  const averageRating =
    reviewsList.length > 0
      ? (
          reviewsList.reduce(
            (total, review) => total + review.rating,
            0
          ) / reviewsList.length
        ).toFixed(1)
      : "0.0";

  const ratingBreakdown = [5, 4, 3, 2, 1].map((stars) => {
    const count = reviewsList.filter(
      (review) => review.rating === stars
    ).length;

    const percentage =
      reviewsList.length > 0
        ? (count / reviewsList.length) * 100
        : 0;

    return { stars, percentage, count };
  });

  // Responsive title sizing based on movie title length.
  const titleSize =
    movie.title.length > 35
      ? "text-4xl sm:text-5xl md:text-6xl"
      : movie.title.length > 22
        ? "text-4xl sm:text-5xl md:text-6xl"
        : "text-5xl sm:text-6xl md:text-7xl";

  return (
    <main className="min-h-screen bg-[#100613] text-white">

      {/* Movie hero */}
      <section className="relative z-20 min-h-[520px] w-full overflow-visible sm:min-h-[580px] lg:min-h-[620px]">

        {/* Background image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url("${movie.background || movie.poster}")`,
          }}
        />

        {/* Cinematic overlays */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/85 via-black/45 to-black/15" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#100613] via-transparent to-black/20" />

        {/* Hero content */}
        <div className="relative z-10 mx-auto flex min-h-[520px] w-full max-w-[1600px] items-end px-6 pb-12 pt-36 sm:min-h-[580px] sm:px-10 md:min-h-[620px] md:px-16 lg:px-20">

          <div className="grid w-full items-end gap-10 lg:grid-cols-[1fr_340px]">

            {/* Movie information */}
            <div className="max-w-2xl">
              <p className="mb-4 font-dm-sans text-xs font-semibold uppercase tracking-[0.35em] text-white/65">
                Movie details
              </p>

              {/* Responsive movie title */}
              <h1
                className={`mb-5 font-anton uppercase leading-[1.05] text-white ${titleSize}`}
              >
                {movie.title}
              </h1>

              <div className="mb-5 flex flex-wrap items-center gap-4 font-dm-sans text-sm text-white/80">
                <span>{movie.year}</span>

                <span>{movie.genre}</span>

                <span className="flex items-center gap-1 text-amber-400">
                  ★
                  <span className="ml-1 text-white/80">
                    {movie.rating}/10
                  </span>
                </span>
              </div>

              <p className="mb-7 max-w-xl font-dm-sans text-sm leading-7 text-white/75">
                {movie.description ||
                  `Discover ${movie.title}, a ${movie.genre.toLowerCase()} film. Explore its story, ratings and community reviews on Amnis.`}
              </p>

              <style>{watchGlassCSS}</style>

              {/* SVG liquid glass filter */}
              <svg
                aria-hidden="true"
                width="0"
                height="0"
                style={{ position: "absolute" }}
              >
                <filter
                  id="watch-liquid-glass"
                  x="0%"
                  y="0%"
                  width="100%"
                  height="100%"
                  colorInterpolationFilters="sRGB"
                >
                  <feTurbulence
                    type="fractalNoise"
                    baseFrequency="0.015 0.04"
                    numOctaves="2"
                    seed="7"
                    result="noise"
                  />

                  <feGaussianBlur
                    in="noise"
                    stdDeviation="2.5"
                    result="softNoise"
                  />

                  <feDisplacementMap
                    in="SourceGraphic"
                    in2="softNoise"
                    scale="30"
                    xChannelSelector="R"
                    yChannelSelector="G"
                  />
                </filter>
              </svg>

              {/* Liquid glass watchlist button */}
              <div className="relative z-30 inline-block">

                <div
                  className={`lg-watch relative flex items-stretch overflow-hidden rounded-full ${
                    savedStatus ? "lg-watch-saved" : ""
                  }`}
                >
                  {/* Glass refraction */}
                  <span
                    className="lg-watch-distort"
                    aria-hidden="true"
                  />

                  {/* Glass rim lighting */}
                  <span
                    className="lg-watch-rim"
                    aria-hidden="true"
                  />

                  {/* Main button */}
                  <button
                    type="button"
                    onClick={() =>
                      handleWatchlistChange("Want to Watch")
                    }
                    className="relative z-[3] min-w-0 px-5 py-3 text-left font-dm-sans text-xs text-white transition-colors hover:bg-white/5"
                  >
                    <span className="block max-w-[180px] truncate">
                      {savedStatus || "Want to Watch"}
                    </span>
                  </button>

                  {/* Dropdown arrow */}
                  <button
                    type="button"
                    aria-label="Choose watchlist status"
                    aria-expanded={menuOpen}
                    onClick={() =>
                      setMenuOpen((current) => !current)
                    }
                    className="relative z-[3] flex w-11 shrink-0 items-center justify-center border-l border-white/20 text-sm text-white transition-colors hover:bg-white/10"
                  >
                    <span
                      className={`transition-transform duration-200 ${
                        menuOpen ? "rotate-180" : ""
                      }`}
                    >
                      ↓
                    </span>
                  </button>
                </div>

                {/* Watchlist options */}
                {menuOpen && (
                  <div className="lg-watch-dropdown absolute left-0 top-full z-50 mt-3 w-full overflow-hidden rounded-xl border border-white/20 py-1">
                    {watchlistOptions.map((status) => (
                      <button
                        key={status}
                        type="button"
                        onClick={() =>
                          handleWatchlistChange(status)
                        }
                        className={`block w-full px-4 py-3 text-left font-dm-sans text-xs transition-colors hover:bg-[#71358a]/70 ${
                          savedStatus === status
                            ? "bg-[#71358a]/50 text-white"
                            : "text-white/80"
                        }`}
                      >
                        <span className="flex items-center justify-between gap-3">
                          {status}

                          {savedStatus === status && (
                            <span className="text-white">✓</span>
                          )}
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Trailer preview */}
            <div className="w-full max-w-[340px]">
              <h2 className="mb-4 font-dm-sans text-base font-semibold uppercase text-white">
                Watch Trailer
              </h2>

              <button
                type="button"
                aria-label={`Watch ${movie.title} trailer`}
                className="group relative aspect-video w-full overflow-hidden rounded-lg border border-white/20 bg-[#24172b] text-left"
              >
                <img
                  src={movie.poster}
                  alt={`${movie.title} trailer preview`}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />

                <span className="absolute inset-0 flex items-center justify-center bg-black/20 transition-colors group-hover:bg-black/40">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/70 bg-white/20 text-xl text-white backdrop-blur-md">
                    ▶
                  </span>
                </span>
              </button>

              <p className="mt-2 font-dm-sans text-xs text-white/50">
                Trailer playback will be connected later.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews section */}
      <section className="relative z-0 mx-auto grid w-full max-w-[1440px] gap-10 px-6 py-16 sm:px-10 md:px-16 lg:grid-cols-[320px_1fr] lg:gap-16 lg:px-20">

        {/* Rating summary */}
        <aside className="h-fit rounded-lg border border-white/10 bg-[#302335] p-7">
          <h2 className="font-dm-sans text-sm text-white">
            Overall Rating
          </h2>

          <div className="mt-2 flex items-center gap-2">
            <span className="font-dm-sans text-4xl text-white">
              {averageRating}
            </span>

            <span className="font-dm-sans text-lg text-white/40">
              /5
            </span>
          </div>

          <div className="mt-2 flex gap-1 text-lg text-amber-400">
            {"★".repeat(Math.round(Number(averageRating)))}
            <span className="text-white/20">
              {"★".repeat(
                5 - Math.round(Number(averageRating))
              )}
            </span>
          </div>

          <p className="mb-7 mt-2 font-dm-sans text-xs text-white/45">
            Based on {reviewsList.length} reviews
          </p>

          <div className="space-y-4">
            {ratingBreakdown.map((item) => (
              <div
                key={item.stars}
                className="flex items-center gap-3"
              >
                <span className="w-3 font-dm-sans text-xs text-white/80">
                  {item.stars}
                </span>

                <div className="h-2 flex-1 overflow-hidden rounded-full bg-[#65536d]">
                  <div
                    className="h-full rounded-full bg-[#71358a]"
                    style={{ width: `${item.percentage}%` }}
                  />
                </div>

                <span className="w-9 text-right font-dm-sans text-xs text-white/50">
                  {Math.round(item.percentage)}%
                </span>
              </div>
            ))}
          </div>

          <div className="mt-8 border border-white/15 bg-[#100613] p-4">
            <p className="font-dm-sans text-sm font-semibold">
              Already watched?
            </p>

            <p className="mt-1 font-dm-sans text-xs text-white/55">
              Rate this movie and help others find it.
            </p>

            <button
              type="button"
              onClick={handleOpenReviewModal}
              className="mt-4 rounded bg-[#71358a] px-4 py-3 font-dm-sans text-xs text-white transition-colors hover:bg-[#914eaa]"
            >
              {ownMovieReview ? "Edit your review" : "Rate the movie"}
            </button>
          </div>
        </aside>

        {/* Review list */}
        <div>
          <div className="mb-7 flex items-center justify-between">
            <div>
              <h2 className="font-dm-sans text-2xl font-semibold">
                Reviews
              </h2>

              <p className="mt-1 font-dm-sans text-xs text-white/45">
                What people are saying
              </p>
            </div>

            <Link
              to={`/movie/${movie.id}/reviews`}
              state={{ reviews: reviewsList }}
              aria-label={`See all reviews for ${movie.title}`}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-xl text-white/70 transition-colors hover:border-[#71358a] hover:bg-[#71358a] hover:text-white"
            >
              →
            </Link>
          </div>

          <MovieReviewList
            movieId={id}
            reviews={reviews}
            onEditOwnReview={handleEditOwnReview}
          />
        </div>
      </section>

      {/* Recommendations */}
      <section className="relative z-0 mx-auto w-full max-w-[1440px] px-6 pb-20 sm:px-10 md:px-16 lg:px-20">
        <div className="mb-8 flex items-center justify-between">
          <h2 className="font-dm-sans text-xl font-semibold sm:text-2xl">
            You might like
          </h2>

          <Link
            to="/mainpage"
            className="font-dm-sans text-xs text-white/60 transition-colors hover:text-white"
          >
            Explore more →
          </Link>
        </div>

        {recommendations.length > 0 ? (
          <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {recommendations.map((recommendedMovie) => (
              <MovieCard
                key={recommendedMovie.id}
                movie={recommendedMovie}
              />
            ))}
          </div>
        ) : (
          <p className="font-dm-sans text-sm text-white/55">
            More recommendations will appear here.
          </p>
        )}
      </section>

      {/* Review modal */}
      {isReviewModalOpen && (
        <ReviewModal
          movieTitle={movie.title}
          onClose={() => {
            setIsReviewModalOpen(false);
            setEditingReview(null);
          }}
          onSubmit={handleReviewSubmit}
          initialRating={editingReview?.rating || 0}
          initialText={editingReview?.text || ""}
          initialContainsSpoilers={
            editingReview?.containsSpoilers ?? false
          }
          submitLabel={
            editingReview ? "Save changes" : "Submit review"
          }
        />
      )}
    </main>
  );
}

export default MovieDetailsPage;
