import { useEffect, useState } from "react";
import { NavLink } from "react-router";
import { motion, AnimatePresence } from "motion/react";

const navLinks = [
  { name: "Home", href: "/mainpage" },
  { name: "Search", href: "/search" },
  { name: "Genres", href: "/genres" },
  { name: "Profile", href: "/profile" },
];

/*
  Liquid glass layers.
  - Browsers that support url() in backdrop-filter (Chrome / Edge) get real
    refraction. Others ignore the last declaration and keep the blur fallback.
*/
const glassCSS = `
  .lg-distort {
    position: absolute;
    inset: 0;
    border-radius: inherit;
    z-index: 0;
    pointer-events: none;
    -webkit-backdrop-filter: blur(10px) saturate(190%) brightness(1.1);
    backdrop-filter: blur(10px) saturate(190%) brightness(1.1);
    backdrop-filter: blur(5px) url(#nav-liquid-glass) saturate(190%) brightness(1.12);
  }

  .lg-pill {
    -webkit-backdrop-filter: blur(3px) saturate(170%) brightness(1.3);
    backdrop-filter: blur(3px) saturate(170%) brightness(1.3);
  }
`;

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [hoveredLink, setHoveredLink] = useState(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      aria-label="Main navigation"
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      style={{
        position: "sticky",
        top: "20px",
        zIndex: 100,
        width: "max-content",
        maxWidth: "calc(100% - 32px)",
        margin: "20px auto -68px",
      }}
    >
      <style>{glassCSS}</style>

      {/* SVG filter that bends the background behind the glass */}
      <svg
        aria-hidden="true"
        width="0"
        height="0"
        style={{ position: "absolute" }}
      >
        <filter
          id="nav-liquid-glass"
          x="0%"
          y="0%"
          width="100%"
          height="100%"
          colorInterpolationFilters="sRGB"
        >
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.012 0.03"
            numOctaves="2"
            seed="7"
            result="noise"
          />
          <feGaussianBlur in="noise" stdDeviation="3" result="softNoise" />
          <feDisplacementMap
            in="SourceGraphic"
            in2="softNoise"
            scale="38"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </svg>

      {/* Liquid glass navbar */}
      <div
        onMouseLeave={() => setHoveredLink(null)}
        style={{
          position: "relative",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "22px",
          padding: "10px 24px",
          minHeight: "48px",
          boxSizing: "border-box",
          borderRadius: "100px",
          boxShadow: "0 10px 32px rgba(0,0,0,0.28)",
        }}
      >
        {/* 1. Refraction + blur layer (kept separate so the hover pill can blur too) */}
        <div className="lg-distort" aria-hidden="true" />

        {/* 2. Barely-there tint */}
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            borderRadius: "inherit",
            zIndex: 1,
            pointerEvents: "none",
            background: scrolled
              ? "rgba(255,255,255,0.05)"
              : "rgba(255,255,255,0.09)",
            transition: "background 0.4s ease",
          }}
        />

        {/* 3. Rim lighting + top sheen */}
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            borderRadius: "inherit",
            zIndex: 2,
            pointerEvents: "none",
            background:
              "linear-gradient(180deg, rgba(255,255,255,0.2) 0%, rgba(255,255,255,0.04) 40%, rgba(255,255,255,0) 100%)",
            boxShadow: `
              inset 2px 2px 1px -1px rgba(255,255,255,0.7),
              inset -2px -2px 1px -1px rgba(255,255,255,0.35),
              inset 0 0 16px 3px rgba(255,255,255,0.1),
              inset 0 -6px 12px -6px rgba(255,255,255,0.18)
            `,
          }}
        />

        {/* Individual navigation links */}
        {navLinks.map((link) => {
          const isHovered = hoveredLink === link.name;

          return (
            <motion.div
              key={link.name}
              onHoverStart={() => setHoveredLink(link.name)}
              whileTap={{ scale: 0.96 }}
              transition={{
                type: "spring",
                stiffness: 350,
                damping: 22,
              }}
              style={{
                position: "relative",
                zIndex: 3,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: "5px 7px",
                cursor: "pointer",
              }}
            >
              {/* One shared liquid glass pill that glides between links */}
              <AnimatePresence>
                {isHovered && (
                  <motion.div
                    layoutId="nav-hover-pill"
                    className="lg-pill"
                    aria-hidden="true"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{
                      layout: {
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      },
                      opacity: { duration: 0.2 },
                    }}
                    style={{
                      position: "absolute",
                      inset: "-5px -9px",
                      borderRadius: "30px",
                      background:
                        "linear-gradient(180deg, rgba(255,255,255,0.3) 0%, rgba(255,255,255,0.1) 55%, rgba(255,255,255,0.16) 100%)",
                      boxShadow: `
                        inset 1.5px 1.5px 1px -0.5px rgba(255,255,255,0.85),
                        inset -1.5px -1.5px 1px -0.5px rgba(255,255,255,0.4),
                        inset 0 0 10px 2px rgba(255,255,255,0.12),
                        0 4px 14px rgba(0,0,0,0.22)
                      `,
                      pointerEvents: "none",
                    }}
                  />
                )}
              </AnimatePresence>

              <NavLink
                to={link.href}
                onFocus={() => setHoveredLink(link.name)}
                onBlur={() => setHoveredLink(null)}
                className={({ isActive }) =>
                  `relative z-10 whitespace-nowrap font-dm-sans text-xs transition-colors duration-200 ${
                    isActive || isHovered
                      ? "text-white"
                      : "text-white/70"
                  }`
                }
                style={{
                  textDecoration: "none",
                  lineHeight: 1.5,
                }}
              >
                {link.name}
              </NavLink>
            </motion.div>
          );
        })}
      </div>
    </motion.nav>
  );
}

export default Navbar;