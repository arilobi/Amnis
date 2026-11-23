
import { useState } from "react";
import { motion } from "motion/react";

const genres = [
  { id: 1, name: "Action", image: "/images/action.avif" },
  { id: 2, name: "Adventure", image: "/images/adventure.jpg" },
  { id: 3, name: "Animation", image: "/images/animation.jpg" },
  { id: 4, name: "Comedy", image: "/images/comedy.jpg" },
  { id: 5, name: "Horror", image: "/images/horror.jpg" },
  { id: 6, name: "Sci-Fi", image: "/images/scifi.jpg" },
];

function GenreShowcase() {
  const [activeGenre, setActiveGenre] = useState(null);

  return (
    <section
      style={{
        width: "100%",
        boxSizing: "border-box",
        backgroundColor: "#100713",
        padding: "80px clamp(24px, 6vw, 96px)",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "1600px",
          margin: "0 auto",
        }}
      >
        {/* Section heading */}
        <div style={{ marginBottom: "48px" }}>
          {/* <p className="mb-4 text-xs uppercase tracking-[0.4em] text-white/50">
            Find your next story
          </p> */}

          <h2 className="text-3xl font-semibold font-[DM_Sans] uppercase tracking-wide text-white md:text-4xl">
            Explore by genre
          </h2>
        </div>

        {/* Genre panels */}
        <div
          style={{
            display: "flex",
            width: "100%",
            height: "clamp(300px, 32vw, 500px)",
            gap: "10px",
            overflow: "hidden",
          }}
        >
          {genres.map((genre) => {
            const isActive = activeGenre === genre.id;

            return (
              <motion.button
                key={genre.id}
                type="button"
                aria-label={`Explore ${genre.name}`}
                aria-pressed={isActive}
                onMouseEnter={() => setActiveGenre(genre.id)}
                onMouseLeave={() => setActiveGenre(null)}
                onFocus={() => setActiveGenre(genre.id)}
                onBlur={() => setActiveGenre(null)}
                onClick={() =>
                  setActiveGenre((current) =>
                    current === genre.id ? null : genre.id
                  )
                }
                animate={{
                  flexGrow: isActive ? 5 : 1,
                }}
                transition={{
                  duration: 0.55,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{
                  position: "relative",
                  flexGrow: isActive ? 5 : 1,
                  flexBasis: 0,
                  minWidth: 0,
                  height: "100%",
                  overflow: "hidden",
                  border: "none",
                  borderRadius: "4px",
                  cursor: "pointer",
                  backgroundImage: `url("${genre.image}")`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              >
                {/* Image overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-black/20" />

                {/* Inactive darkening */}
                <motion.div
                  className="absolute inset-0 bg-black"
                  animate={{
                    opacity: isActive ? 0.05 : 0.4,
                  }}
                  transition={{ duration: 0.4 }}
                />

                {/* Genre name */}
                <motion.span
                  initial={false}
                  animate={{
                    opacity: isActive ? 1 : 0,
                    y: isActive ? 0 : 12,
                  }}
                  transition={{ duration: 0.3 }}
                  className="absolute bottom-6 left-4 z-10 whitespace-nowrap text-left text-xl font-semibold font-[DM_Sans] tracking-wider text-white md:bottom-10 md:left-8 md:text-3xl"
                >
                  {genre.name}
                </motion.span>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default GenreShowcase;
