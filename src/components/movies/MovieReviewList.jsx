import { useMemo } from "react";
import { CURRENT_USER_ID } from "../../data/profileReviews";
import SpoilerReviewText from "./SpoilerReviewText";

function MovieReviewList({
  movieId,
  reviews,
  onEditOwnReview,
}) {
  const movieReviews = useMemo(() => {
    const matchingReviews = reviews.filter(
      (review) => String(review.movieId) === String(movieId)
    );

    const ownReviews = matchingReviews.filter(
      (review) => review.userId === CURRENT_USER_ID
    );

    const otherReviews = matchingReviews
      .filter((review) => review.userId !== CURRENT_USER_ID)
      .sort(
        (a, b) =>
          new Date(b.date).getTime() - new Date(a.date).getTime()
      );

    return [...ownReviews, ...otherReviews];
  }, [movieId, reviews]);

  return (
    <section className="w-full">
      <div className="mb-7 flex items-center justify-between gap-4">
        <h2 className="font-dm-sans text-2xl font-semibold text-white">
          Reviews
        </h2>

        <span className="text-xs text-white/45">
          {movieReviews.length} reviews
        </span>
      </div>

      {movieReviews.length > 0 ? (
        <div className="grid min-w-0 grid-cols-1 gap-x-8 md:grid-cols-2">
          {movieReviews.map((review) => {
            const isOwnReview = review.userId === CURRENT_USER_ID;

            return (
              <article
                key={review.id}
                className={`min-w-0 border-b border-[#71358a]/50 py-5 ${
                  isOwnReview ? "md:col-span-2" : ""
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#493354] font-dm-sans text-sm font-semibold text-white">
                      {(isOwnReview ? "Red" : review.username || "Movie fan")
                        .charAt(0)
                        .toUpperCase()}
                    </div>

                    <span className="font-dm-sans text-sm font-semibold text-white">
                      {isOwnReview ? "Red" : review.username || "Movie fan"}
                    </span>

                    {isOwnReview && (
                      <span className="border border-[#71358a] px-2 py-1 text-[9px] text-[#c9a9db]">
                        Your review
                      </span>
                    )}
                  </div>

                  <span className="text-xs text-white/45">
                    {new Date(review.date).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </span>
                </div>

                <div
                  className="mt-3 tracking-wider text-amber-400"
                  aria-label={`${review.rating} out of 5 stars`}
                >
                  {"★".repeat(review.rating)}
                  <span className="text-white/20">
                    {"★".repeat(5 - review.rating)}
                  </span>
                </div>

                <SpoilerReviewText
                  text={review.text}
                  containsSpoilers={Boolean(review.containsSpoilers)}
                  className="mt-3 break-words font-dm-sans text-xs leading-6 text-white/65"
                />

                {isOwnReview && (
                  <button
                    type="button"
                    onClick={() => onEditOwnReview(review)}
                    className="mt-3 text-xs text-[#a99bb9] transition-colors hover:text-white"
                  >
                    Edit your review
                  </button>
                )}
              </article>
            );
          })}
        </div>
      ) : (
        <p className="py-10 font-dm-sans text-sm text-white/50">
          No reviews yet. Be the first to review this movie.
        </p>
      )}
    </section>
  );
}

export default MovieReviewList;