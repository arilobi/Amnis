
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Link } from "react-router";

const watchlistOptions = [
  "Currently Watching",
  "Paused",
  "Dropped",
  "Custom",
];

function MovieCard({ movie }) {
  const [selectedStatus, setSelectedStatus] = useState("");
  const [imageFailed, setImageFailed] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuPosition, setMenuPosition] = useState(null);

  const dropdownRef = useRef(null);
  const menuRef = useRef(null);

  const handleStatusChange = (status) => {
    setSelectedStatus(status);
    setMenuOpen(false);
  };

  useLayoutEffect(() => {
    if (!menuOpen) return;

    const updatePosition = () => {
      if (!dropdownRef.current || !menuRef.current) return;

      const buttonRect = dropdownRef.current.getBoundingClientRect();
      const menuHeight = menuRef.current.offsetHeight;
      const spaceBelow = window.innerHeight - buttonRect.bottom;
      const openAbove = spaceBelow < menuHeight + 12 &&
        buttonRect.top > menuHeight + 12;

      setMenuPosition({
        left: buttonRect.left,
        top: openAbove
          ? buttonRect.top - menuHeight - 8
          : buttonRect.bottom + 8,
        width: buttonRect.width,
      });
    };

    updatePosition();

    window.addEventListener("resize", updatePosition);
    window.addEventListener("scroll", updatePosition, true);

    return () => {
      window.removeEventListener("resize", updatePosition);
      window.removeEventListener("scroll", updatePosition, true);
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;

    const handleOutsideClick = (event) => {
      if (
        !dropdownRef.current?.contains(event.target) &&
        !menuRef.current?.contains(event.target)
      ) {
        setMenuOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    document.addEventListener("pointerdown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("pointerdown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [menuOpen]);

  return (
    <article className="w-full min-w-0">
      {/* Poster */}
      <Link
        to={`/movie/${movie.id}`}
        aria-label={`View ${movie.title} details`}
        className="block"
      >
        <div className="relative aspect-[2/3] w-full overflow-hidden rounded-md bg-[#24172b]">
          {!imageFailed && movie.poster ? (
            <img
              src={movie.poster}
              alt={`${movie.title} poster`}
              loading="lazy"
              onError={() => setImageFailed(true)}
              className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#493354] to-[#17101d] p-3 text-center">
              <span className="font-anton text-xl uppercase text-white/70">
                {movie.title}
              </span>
            </div>
          )}
        </div>
      </Link>

      {/* Movie title */}
      <Link to={`/movie/${movie.id}`} className="mt-3 block">
        <h3 className="truncate font-dm-sans text-sm font-medium text-white transition-colors hover:text-[#a99bb9]">
          {movie.title}
        </h3>
      </Link>

      {/* Rating and year */}
      <div className="mt-2 flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <span className="text-sm text-amber-400">★</span>
          <span className="font-dm-sans text-xs text-white/65">
            {movie.rating}
          </span>
        </div>

        <span className="font-dm-sans text-xs text-white/50">
          {movie.year}
        </span>
      </div>

      {/* Watchlist button */}
      <div ref={dropdownRef} className="relative mt-3">
        <div className="flex w-full overflow-hidden rounded-none border border-[#70358a] bg-[#54236d]">
          <button
            type="button"
            onClick={() => handleStatusChange("Want to Watch")}
            className="min-w-0 flex-1 px-3 py-3 text-left font-dm-sans text-xs text-white transition-colors hover:bg-[#71358a]"
          >
            <span className="block truncate">
              {selectedStatus || "Want to Watch"}
            </span>
          </button>

          <button
            type="button"
            aria-label="Choose watchlist status"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((current) => !current)}
            className="flex w-11 shrink-0 items-center justify-center border-l border-white/20 px-3 py-3 text-sm text-white transition-colors hover:bg-[#71358a]"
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

        {/* Dropdown rendered outside the carousel */}
        {menuOpen &&
          createPortal(
            <div
              ref={menuRef}
              style={{
                position: "fixed",
                left: menuPosition?.left ?? 0,
                top: menuPosition?.top ?? 0,
                width: menuPosition?.width ?? 0,
                visibility: menuPosition ? "visible" : "hidden",
                zIndex: 9999,
              }}
              className="overflow-hidden border border-[#70358a] bg-[#1b0d20] py-1 shadow-xl"
            >
              {watchlistOptions.map((status) => (
                <button
                  key={status}
                  type="button"
                  onClick={() => handleStatusChange(status)}
                  className={`block w-full px-4 py-3 text-left font-dm-sans text-xs transition-colors hover:bg-[#54236d] ${
                    selectedStatus === status
                      ? "bg-[#54236d] text-white"
                      : "text-white/75"
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>,
            document.body
          )}
      </div>
    </article>
  );
}

export default MovieCard;
