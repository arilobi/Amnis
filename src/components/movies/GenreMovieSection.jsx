
import { useRef } from "react";
import MovieCard from "./MovieCard";

function GenreMovieSection({ title, movies }) {
  const carouselRef = useRef(null);

  const scrollCarousel = (direction) => {
    if (!carouselRef.current) return;

    carouselRef.current.scrollBy({
      left: direction * carouselRef.current.clientWidth * 0.8,
      behavior: "smooth",
    });
  };

  return (
    <section
      className="w-full bg-[#100713] py-14"
      style={{ paddingInline: "clamp(32px, 6vw, 112px)" }}
    >
      <div className="mx-auto w-full max-w-[1600px]">

        {/* Section heading */}
        <div
          className="flex items-center justify-between gap-4"
          style={{ marginBottom: "32px" }}
        >
          <h2 className="font-dm-sans text-xl font-semibold text-white sm:text-2xl">
            {title}
          </h2>

          {/* Carousel controls */}
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              aria-label={`Scroll ${title} left`}
              onClick={() => scrollCarousel(-1)}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition-colors hover:bg-white/20"
            >
              ←
            </button>

            <button
              type="button"
              aria-label={`Scroll ${title} right`}
              onClick={() => scrollCarousel(1)}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition-colors hover:bg-white/20"
            >
              →
            </button>
          </div>
        </div>

        {/* Movie carousel */}
        <div
          ref={carouselRef}
          className="flex w-full gap-5 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:gap-7"
        >
          {movies.map((movie) => (
            <div
              key={movie.id}
              className="w-[125px] flex-none snap-start sm:w-[145px] md:w-[160px] lg:w-[calc((100%_-_112px)_/_5)]"
            >
              <MovieCard movie={movie} />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default GenreMovieSection;
