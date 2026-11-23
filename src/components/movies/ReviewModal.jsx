import { useEffect, useState } from "react";

function ReviewModal({
  movieTitle,
  onClose,
  onSubmit,
  initialRating = 0,
  initialText = "",
  initialContainsSpoilers = false,
  submitLabel = "Submit review",
}) {
  const [rating, setRating] = useState(initialRating);
  const [hoverRating, setHoverRating] = useState(0);
  const [reviewText, setReviewText] = useState(initialText);
  const [containsSpoilers, setContainsSpoilers] = useState(
    initialContainsSpoilers
  );

  useEffect(() => {
    setRating(initialRating);
    setReviewText(initialText);
    setContainsSpoilers(initialContainsSpoilers);
    setHoverRating(0);
  }, [initialRating, initialText, initialContainsSpoilers]);

  const handleSubmit = (event) => {
    event.preventDefault();

    if (rating === 0 || !reviewText.trim()) return;

    onSubmit({
      rating,
      text: reviewText.trim(),
      containsSpoilers,
    });
  };

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center overflow-y-auto bg-black/75 px-4 py-8 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="review-modal-title"
        className="relative my-auto w-full max-w-lg rounded-xl border border-white/15 bg-[#1b0d20] p-6 shadow-2xl sm:p-8"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close review modal"
          className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-lg text-white/70 transition-colors hover:bg-[#54236d] hover:text-white"
        >
          ×
        </button>

        <p className="mb-2 font-dm-sans text-xs uppercase tracking-[0.25em] text-[#a99bb9]">
          Your opinion matters
        </p>

        <h2
          id="review-modal-title"
          className="pr-10 font-anton text-3xl uppercase text-white"
        >
          {initialText ? "Edit your review" : "Rate this movie"}
        </h2>

        <p className="mt-2 font-dm-sans text-sm text-white/60">
          Share your thoughts on {movieTitle}.
        </p>

        <form onSubmit={handleSubmit} className="mt-8">
          <label className="font-dm-sans text-sm font-medium text-white">
            Your rating
          </label>

          <div
            className="mt-3 flex items-center gap-2"
            onMouseLeave={() => setHoverRating(0)}
          >
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                aria-label={`Rate ${star} out of 5 stars`}
                aria-pressed={rating === star}
                onMouseEnter={() => setHoverRating(star)}
                onFocus={() => setHoverRating(star)}
                onBlur={() => setHoverRating(0)}
                onClick={() => setRating(star)}
                className="text-3xl transition-transform hover:scale-110"
              >
                <span
                  className={
                    star <= (hoverRating || rating)
                      ? "text-amber-400"
                      : "text-white/20"
                  }
                >
                  ★
                </span>
              </button>
            ))}

            <span className="ml-2 font-dm-sans text-xs text-white/50">
              {rating > 0 ? `${rating}/5` : "Select a rating"}
            </span>
          </div>

          <label
            htmlFor="review-text"
            className="mt-7 block font-dm-sans text-sm font-medium text-white"
          >
            Your review
          </label>

          <textarea
            id="review-text"
            value={reviewText}
            onChange={(event) => setReviewText(event.target.value)}
            placeholder="What did you think of the movie?"
            rows={5}
            maxLength={1000}
            className="mt-3 w-full resize-none rounded-lg border border-white/15 bg-[#100613] p-4 font-dm-sans text-sm leading-6 text-white outline-none placeholder:text-white/35 focus:border-[#71358a]"
          />

          <p className="mt-2 text-right font-dm-sans text-xs text-white/40">
            {reviewText.length}/1000
          </p>

          <label className="mt-5 flex cursor-pointer items-start gap-3">
            <input
              type="checkbox"
              checked={containsSpoilers}
              onChange={(event) =>
                setContainsSpoilers(event.target.checked)
              }
              className="mt-0.5 h-4 w-4 shrink-0 accent-[#71358a]"
            />

            <span>
              <span className="block font-dm-sans text-sm text-white">
                Contains spoilers
              </span>
              <span className="mt-1 block font-dm-sans text-xs leading-5 text-white/45">
                Mark this if your review discusses plot details or reveals
                important parts of the movie.
              </span>
            </span>
          </label>

          <div className="mt-6 flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="rounded-md border border-white/20 px-5 py-3 font-dm-sans text-sm text-white/75 transition-colors hover:bg-white/10"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={rating === 0 || !reviewText.trim()}
              className="rounded-md bg-[#71358a] px-5 py-3 font-dm-sans text-sm text-white transition-colors hover:bg-[#914eaa] disabled:cursor-not-allowed disabled:opacity-40"
            >
              {submitLabel}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}

export default ReviewModal;