import { useState } from "react";
import { Link } from "react-router";
import { motion } from "motion/react";
import { featuredMovies } from "../../data/movies";
import "./HeroSection.css";

function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const totalMovies = featuredMovies.length;

  const goNext = () => {
    setActiveIndex((current) => (current + 1) % totalMovies);
  };

  const goPrevious = () => {
    setActiveIndex(
      (current) => (current - 1 + totalMovies) % totalMovies
    );
  };

  const getOffset = (index) => {
    let offset = index - activeIndex;

    if (offset > totalMovies / 2) {
      offset -= totalMovies;
    }

    if (offset < -totalMovies / 2) {
      offset += totalMovies;
    }

    return offset;
  };

  if (!totalMovies) return null;

  return (
    <>
      {/* SVG filter that bends the background behind the glass buttons */}
      <svg
        aria-hidden="true"
        width="0"
        height="0"
        style={{ position: "absolute" }}
      >
        <filter
          id="hero-liquid-glass"
          x="0%"
          y="0%"
          width="100%"
          height="100%"
          colorInterpolationFilters="sRGB"
        >
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.02 0.05"
            numOctaves="2"
            seed="7"
            result="noise"
          />
          <feGaussianBlur in="noise" stdDeviation="2" result="softNoise" />
          <feDisplacementMap
            in="SourceGraphic"
            in2="softNoise"
            scale="26"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </svg>

      <main className="amnis-home">

        {/* Header */}
        <header className="landing-header">
          <Link to="/" className="landing-logo">
            AMNIS
            <span />
          </Link>

          {/* <span className="landing-tagline">
            THE ART OF DISCOVERING FILM
          </span> */}
        </header>

        {/* Main content */}
        <section className="landing-content">

          {/* Editorial heading */}
          <div className="landing-heading">
            {/* <p>CURATED FOR MOVIE LOVERS</p> */}

            <h1>
              Discover films
              <br />
              worth remembering.
            </h1>

            <span>
              A selection of stories, worlds and cinematic experiences.
            </span>
          </div>

          {/* Movie carousel */}
          <div className="movie-carousel">
            <div className="movie-carousel-stage">

              {featuredMovies.map((movie, index) => {
                const offset = getOffset(index);
                const isActive = offset === 0;
                const isVisible = Math.abs(offset) <= 2;

                return (
                  <motion.article
                    key={movie.id}
                    className={`landing-movie-card ${
                      isActive ? "active-movie-card" : ""
                    }`}
                    initial={false}
                    animate={{
                      x: offset * 230,
                      rotateY: offset * -22,
                      scale: isActive
                        ? 1
                        : Math.abs(offset) === 1
                          ? 0.86
                          : 0.76,
                      opacity: isVisible ? 1 : 0,
                      zIndex: 10 - Math.abs(offset),
                    }}
                    transition={{
                      duration: 0.65,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    style={{
                      pointerEvents: isVisible ? "auto" : "none",
                    }}
                    onClick={() => {
                      if (isVisible) setActiveIndex(index);
                    }}
                    role="button"
                    tabIndex={isVisible ? 0 : -1}
                    aria-label={`Select ${movie.title}`}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setActiveIndex(index);
                      }
                    }}
                  >
                    {/* Movie image */}
                    <div
                      className="landing-movie-poster"
                      style={{
                        backgroundImage: `url("${movie.background}")`,
                      }}
                    />

                    {/* Image overlay */}
                    <div className="landing-movie-overlay" />

                    {/* Movie information */}
                    <div className="landing-movie-information">
                      <div className="landing-movie-details">
                        <p className="landing-movie-category">
                          {movie.category}
                        </p>

                        <h2>{movie.title}</h2>

                        <p className="landing-movie-meta">
                          {movie.year}
                          {movie.rating && ` · ★ ${movie.rating}`}
                        </p>
                      </div>

                      {/* Individual movie navigation */}
                      <Link
                        to={`/movie/${movie.id}`}
                        onClick={(e) => e.stopPropagation()}
                        className="landing-movie-arrow"
                        aria-label={`Explore ${movie.title}`}
                        tabIndex={isVisible ? 0 : -1}
                      >
                        <svg
                          width="22"
                          height="22"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M5 12h14" />
                          <path d="m13 6 6 6-6 6" />
                        </svg>
                      </Link>
                    </div>
                  </motion.article>
                );
              })}

            </div>

            {/* Carousel controls */}
            <div className="carousel-controls">

              <button
                type="button"
                onClick={goPrevious}
                aria-label="Previous movie"
                className="carousel-arrow"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M19 12H5" />
                  <path d="m11 18-6-6 6-6" />
                </svg>
              </button>

              <span className="carousel-counter">
                {String(activeIndex + 1).padStart(2, "0")}
                <span />
                {String(totalMovies).padStart(2, "0")}
              </span>

              <button
                type="button"
                onClick={goNext}
                aria-label="Next movie"
                className="carousel-arrow"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12h14" />
                  <path d="m13 6 6 6-6 6" />
                </svg>
              </button>

            </div>

            <p className="carousel-instruction">
              SELECT A FILM TO EXPLORE
            </p>
          </div>
        </section>
      </main>

      {/* Fixed Home button - outside the main layout */}
      <Link
        to="/mainpage"
        className="primary-home-button"
        aria-label="Go to Amnis main page"
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M3 10.5L12 3l9 7.5" />
          <path d="M5.5 9v12h13V9" />
        </svg>
      </Link>
    </>
  );
}

export default HeroSection;