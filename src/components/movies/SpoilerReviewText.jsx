import { useState } from "react";

function SpoilerReviewText({
  text,
  containsSpoilers = false,
  className = "",
}) {
  const [isRevealed, setIsRevealed] = useState(false);

  if (!containsSpoilers) {
    return <p className={className}>{text}</p>;
  }

  return (
    <div className={className}>
      {!isRevealed ? (
        <div className="rounded-md border border-amber-400/20 bg-amber-400/5 p-3">
          <p className="text-xs text-amber-200/80">
            This review contains spoilers.
          </p>

          <button
            type="button"
            onClick={() => setIsRevealed(true)}
            className="mt-2 text-xs font-medium text-amber-300 transition-colors hover:text-amber-200"
          >
            Show spoilers
          </button>
        </div>
      ) : (
        <>
          <p>{text}</p>

          <button
            type="button"
            onClick={() => setIsRevealed(false)}
            className="mt-2 text-xs text-amber-300 transition-colors hover:text-amber-200"
          >
            Hide spoilers
          </button>
        </>
      )}
    </div>
  );
}

export default SpoilerReviewText;