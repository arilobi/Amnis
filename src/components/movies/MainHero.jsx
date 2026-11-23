
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { featuredMovies } from "../../data/movies";

function MainHero() {
  const movies = featuredMovies;
  const [activeIndex, setActiveIndex] = useState(0);

  const activeMovie = movies[activeIndex];

  const nextSlide = () => {
    setActiveIndex((current) => (current + 1) % movies.length);
  };

  const previousSlide = () => {
    setActiveIndex(
      (current) => (current - 1 + movies.length) % movies.length
    );
  };

  useEffect(() => {
    if (movies.length <= 1) return;

    const interval = setInterval(() => {
      setActiveIndex((current) => (current + 1) % movies.length);
    }, 6000);

    return () => clearInterval(interval);
  }, [movies.length]);

  if (!activeMovie) return null;

  return (
    <section className="w-full bg-[#100713] pt-0 pb-12 md:pb-16">
      <div className="relative h-[480px] w-full overflow-hidden bg-[#1a101d] sm:h-[550px] lg:h-[650px]">

        <AnimatePresence mode="wait">
          <motion.div
            key={activeMovie.id}
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Background image */}
            <motion.div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage: `url("${activeMovie.background}")`,
              }}
              initial={{ scale: 1.08 }}
              animate={{ scale: 1 }}
              transition={{ duration: 6, ease: "linear" }}
            />

            {/* Cinematic overlays */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/50 to-transparent" />

            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />

            {/* Movie information */}
            <motion.div
              className="absolute bottom-20 left-6 z-10 max-w-2xl sm:left-10 md:bottom-24 md:left-16 lg:left-20"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <p className="mb-5 text-xs font-medium font-[DM Sans] uppercase tracking-[0.4em] text-white/60">
                Trending now
              </p>

              <h1 className="mb-5 text-4xl font-bold font-[Anton] uppercase leading-tight tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
                {activeMovie.title}
              </h1>

              <div className="mb-5 flex flex-wrap items-center gap-4 text-sm text-white/80">
                <span>{activeMovie.year}</span>
                <span>{activeMovie.category}</span>

                {activeMovie.season && (
                  <span>{activeMovie.season}</span>
                )}

                <span className="text-yellow-400">
                  {"★".repeat(Math.round(activeMovie.rating))}
                </span>
              </div>
            </motion.div>
          </motion.div>
        </AnimatePresence>

        {/* Previous and next controls */}
        {movies.length > 1 && (
          <>
            <button
              type="button"
              onClick={previousSlide}
              aria-label="Previous movie"
              className="absolute right-20 top-6 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-black/20 text-xl text-white backdrop-blur-md transition hover:bg-white hover:text-black md:right-24 md:top-8"
            >
              &#8592;
            </button>

            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next movie"
              className="absolute right-6 top-6 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-black/20 text-xl text-white backdrop-blur-md transition hover:bg-white hover:text-black md:right-8 md:top-8"
            >
              &#8594;
            </button>
          </>
        )}

        {/* Slide indicators */}
        {movies.length > 1 && (
          <div className="absolute bottom-8 right-6 z-20 flex items-center gap-2 sm:right-10 md:right-16 lg:right-20">
            {movies.map((movie, index) => (
              <button
                key={movie.id}
                type="button"
                aria-label={`Show ${movie.title}`}
                aria-pressed={activeIndex === index}
                onClick={() => setActiveIndex(index)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  activeIndex === index
                    ? "w-10 bg-white"
                    : "w-4 bg-white/40 hover:bg-white/70"
                }`}
              />
            ))}
          </div>
        )}

        {/* Slide counter */}
        <div className="absolute bottom-8 left-6 z-20 text-xs tracking-widest text-white/60 sm:left-10 md:left-16 lg:left-20">
          {String(activeIndex + 1).padStart(2, "0")}
          <span className="mx-2">/</span>
          {String(movies.length).padStart(2, "0")}
        </div>

      </div>
    </section>
  );
}

export default MainHero;
