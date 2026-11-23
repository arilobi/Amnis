
import { useMemo, useRef, useState, useEffect } from "react";
import { Link } from "react-router";

import { trendingByGenre } from "../../data/trendingMovies";

import SpoilerReviewText from "../movies/SpoilerReviewText";

const allMovies = trendingByGenre.flatMap((genre) => genre.movies);

const sortOptions = [
  { value: "newest", label: "Newest to Oldest" },
  { value: "oldest", label: "Oldest to Newest" },
];

function ProfileReviewList({
  reviews = [],
  onUpdate,
  onDelete,
  limit,
}) {
  const [sortOrder, setSortOrder] = useState("newest");
  const [isSortOpen, setIsSortOpen] = useState(false);
  const [hoveredOption, setHoveredOption] = useState(null);

  const [editingId, setEditingId] = useState(null);
  const [editRating, setEditRating] = useState(5);
  const [editText, setEditText] = useState("");
  const [editContainsSpoilers, setEditContainsSpoilers] = useState(false);

  const sortRef = useRef(null);

  const selectedSort = sortOptions.find(
    (option) => option.value === sortOrder
  );

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        sortRef.current &&
        !sortRef.current.contains(event.target)
      ) {
        setIsSortOpen(false);
        setHoveredOption(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );
    };
  }, []);

  // Sort reviews
  const sortedReviews = useMemo(() => {
    return [...reviews].sort((a, b) => {
      const dateA = new Date(a.date);
      const dateB = new Date(b.date);

      return sortOrder === "newest"
        ? dateB - dateA
        : dateA - dateB;
    });
  }, [reviews, sortOrder]);

  const displayedReviews =
    typeof limit === "number"
      ? sortedReviews.slice(0, limit)
      : sortedReviews;

  // Start editing a review
  const startEditing = (review) => {
    setEditingId(review.id);
    setEditRating(review.rating);
    setEditText(review.text);
    setEditContainsSpoilers(Boolean(review.containsSpoilers));
  };

  // Cancel editing
  const cancelEditing = () => {
    setEditingId(null);
    setEditRating(5);
    setEditText("");
    setEditContainsSpoilers(false);
  };

  // Save edited review
  const saveEditing = (reviewId) => {
  if (!editText.trim()) return;

  onUpdate(reviewId, {
    rating: editRating,
    text: editText.trim(),
    containsSpoilers: editContainsSpoilers,
  });

  cancelEditing();
  };

  // Delete review
  const handleDelete = (reviewId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this review?"
    );

    if (!confirmed) return;

    onDelete(reviewId);

    if (editingId === reviewId) {
      cancelEditing();
    }
  };

  // Empty state
  if (reviews.length === 0) {
    return (
      <p className="py-8 text-sm text-white/50">
        You haven't written any reviews yet.
      </p>
    );
  }

  return (
    <div>
      {/* Custom sort dropdown */}
      <div className="mb-6 flex justify-end">
        <div
          ref={sortRef}
          className="relative w-[165px]"
        >
          <button
            type="button"
            aria-haspopup="listbox"
            aria-expanded={isSortOpen}
            onClick={() => setIsSortOpen((current) => !current)}
            className="flex w-full items-center justify-between border border-white/20 bg-[#1b0d20] px-4 py-3 text-left text-xs text-white outline-none transition-colors hover:border-[#71358a] focus-visible:border-[#71358a]"
          >
            <span>{selectedSort.label}</span>

            <svg
              className={`h-4 w-4 text-white/80 transition-transform duration-200 ${
                isSortOpen ? "rotate-180" : ""
              }`}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path
                d="m6 9 6 6 6-6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          {isSortOpen && (
            <div
              role="listbox"
              aria-label="Sort reviews"
              className="absolute left-0 top-full z-[150] mt-1 w-full overflow-hidden border border-white/15 bg-[#1b0d20] py-1 shadow-xl shadow-black/40"
            >
              {sortOptions.map((option) => {
                const isSelected = sortOrder === option.value;
                const isHovered = hoveredOption === option.value;

                let backgroundColor = "#1b0d20";

                if (isSelected) {
                  backgroundColor = "#71358a";
                } else if (isHovered) {
                  backgroundColor = "#302335";
                }

                return (
                  <button
                    key={option.value}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onMouseEnter={() =>
                      setHoveredOption(option.value)
                    }
                    onMouseLeave={() =>
                      setHoveredOption(null)
                    }
                    onClick={() => {
                      setSortOrder(option.value);
                      setIsSortOpen(false);
                      setHoveredOption(null);
                    }}
                    style={{
                      backgroundColor,
                      color: "#ffffff",
                      outline: "none",
                      WebkitTapHighlightColor: "transparent",
                    }}
                    className="block w-full cursor-pointer px-4 py-2.5 text-left text-xs transition-colors focus:outline-none"
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Reviews grid */}
      <div className="grid grid-cols-1 gap-x-10 md:grid-cols-2">
        {displayedReviews.map((review) => {
          const movie = allMovies.find(
            (item) => item.id === review.movieId
          );

          if (!movie) return null;

          const isEditing = editingId === review.id;

          return (
            <article
              key={review.id}
              className="flex min-w-0 gap-3 border-b border-white/25 py-5"
            >
              {/* Movie poster */}
              <Link
                to={`/movie/${movie.id}`}
                className="h-[130px] w-[95px] shrink-0"
              >
                <img
                  src={movie.poster}
                  alt={`${movie.title} poster`}
                  className="h-full w-full object-cover"
                />
              </Link>

              {/* Review content */}
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-3 text-[10px] text-white/55">
                  <span>{review.date}</span>

                  {!isEditing && (
                    <span className="tracking-wider text-amber-400">
                      {"★".repeat(review.rating)}
                      <span className="text-white/25">
                        {"★".repeat(5 - review.rating)}
                      </span>
                    </span>
                  )}
                </div>

                <Link
                  to={`/movie/${movie.id}`}
                  className="mt-2 block text-sm font-medium text-white transition-colors hover:text-[#a99bb9]"
                >
                  {movie.title}
                </Link>

                {isEditing ? (
                  <div className="mt-3">
                    {/* Rating editor */}
                    <div className="mb-3 flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          aria-label={`Rate ${star} stars`}
                          onClick={() => setEditRating(star)}
                          className={`text-lg transition-colors ${
                            star <= editRating
                              ? "text-amber-400"
                              : "text-white/25"
                          }`}
                        >
                          ★
                        </button>
                      ))}
                    </div>

                    {/* Review text */}
                    <textarea
                      value={editText}
                      onChange={(event) =>
                        setEditText(event.target.value)
                      }
                      rows={4}
                      maxLength={1000}
                      className="w-full resize-none rounded-md border border-white/15 bg-[#1b0d20] p-3 text-xs leading-relaxed text-white outline-none focus:border-[#71358a]"
                    />

                    <label className="mt-4 flex cursor-pointer items-start gap-3">
                      <input
                        type="checkbox"
                        checked={editContainsSpoilers}
                        onChange={(event) =>
                          setEditContainsSpoilers(event.target.checked)
                        }
                        className="mt-0.5 h-4 w-4 shrink-0 accent-[#71358a]"
                      />

                      <span>
                        <span className="block text-xs text-white">
                          Contains spoilers
                        </span>
                        <span className="mt-1 block text-[11px] leading-5 text-white/45">
                          Warn readers before revealing plot details.
                        </span>
                      </span>
                    </label>

                    <div className="mt-3 flex flex-wrap gap-4 text-xs">
                      <button
                        type="button"
                        onClick={() => saveEditing(review.id)}
                        disabled={!editText.trim()}
                        className="text-[#a99bb9] transition-colors hover:text-white disabled:opacity-40"
                      >
                        Save changes
                      </button>

                      <button
                        type="button"
                        onClick={cancelEditing}
                        className="text-white/55 transition-colors hover:text-white"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <SpoilerReviewText
                      text={review.text}
                      containsSpoilers={Boolean(review.containsSpoilers)}
                      className="mt-4 line-clamp-3 text-xs leading-relaxed text-white/65"
                    />

                    {!review.containsSpoilers && review.text.length > 120 && (
                      <Link
                        to={`/movie/${movie.id}`}
                        className="mt-2 inline-block text-[11px] text-white transition-colors hover:text-[#a99bb9]"
                      >
                        Read more
                      </Link>
                    )}

                    {/* Edit and delete */}
                    <div className="mt-4 flex items-center gap-5 text-[11px]">
                      <button
                        type="button"
                        onClick={() => startEditing(review)}
                        className="text-[#a99bb9] transition-colors hover:text-white"
                      >
                        Edit
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDelete(review.id)}
                        className="text-red-400 transition-colors hover:text-red-300"
                      >
                        Delete
                      </button>
                    </div>
                  </>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}

export default ProfileReviewList;
