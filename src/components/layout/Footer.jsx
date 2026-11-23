const socialLinks = [
  {
    name: "Instagram",
    href: "https://www.instagram.com/",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="18" cy="6" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    name: "Email",
    href: "mailto:info@amnis.com",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M13.4 21v-8h2.7l.4-3.1h-3.1V8c0-.9.3-1.6 1.6-1.6h1.7V3.6c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.1H7.2V13H10v8h3.4Z" />
      </svg>
    ),
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.2 3.6-6.2 3.6Z" />
      </svg>
    ),
  },
  {
    name: "X",
    href: "https://x.com/",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3L12 14.6 5.5 22H2.4l7.3-8.4L1.8 2h6.4l4.5 6.9L18.9 2Zm-1.1 18h1.7L7.3 3.9H5.5L17.8 20Z" />
      </svg>
    ),
  },
];

/*
  Liquid glass layers for the social buttons.
  - Chrome / Edge get real refraction through the SVG filter.
  - Other browsers ignore the url() line and keep the blur fallback.
*/
const glassCSS = `
  .lg-social-distort {
    position: absolute;
    inset: 0;
    border-radius: inherit;
    z-index: 0;
    pointer-events: none;
    -webkit-backdrop-filter: blur(10px) saturate(190%) brightness(1.1);
    backdrop-filter: blur(10px) saturate(190%) brightness(1.1);
    backdrop-filter: blur(4px) url(#footer-liquid-glass) saturate(190%) brightness(1.12);
  }

  .lg-social-tint {
    position: absolute;
    inset: 0;
    border-radius: inherit;
    z-index: 1;
    pointer-events: none;
    background: rgba(255, 255, 255, 0.09);
    transition: background 0.25s ease;
  }

  .lg-social:hover .lg-social-tint,
  .lg-social:focus-visible .lg-social-tint {
    background: rgba(255, 255, 255, 0.2);
  }

  .lg-social:focus-visible {
    outline: 2px solid rgba(255, 255, 255, 0.6);
    outline-offset: 3px;
  }

  .lg-social-icon svg {
    width: 100%;
    height: 100%;
    display: block;
  }
`;

function Footer() {
  return (
    <footer
      style={{
        width: "100%",
        backgroundColor: "#100713",
        boxSizing: "border-box",
        padding: "120px 24px 48px",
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
          id="footer-liquid-glass"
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
            scale="24"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </svg>

      <div
        style={{
          width: "100%",
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "0 24px",
          boxSizing: "border-box",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
        }}
      >
        {/* AMNIS logo */}
        <a
          href="/mainpage"
          style={{
            fontFamily: "Anton",
            fontSize: "clamp(64px, 9vw, 88px)",
            lineHeight: 1,
            color: "#81399e",
            textDecoration: "none",
          }}
        >
          AMNIS
        </a>

        {/* Description */}
        <p
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "13px",
            lineHeight: 1.6,
            color: "rgba(255,255,255,0.5)",
            maxWidth: "400px",
            margin: "28px 0 0",
            padding: "0 8px",
          }}
        >
          Amnis is a web platform that serves as a central hub for film enthusiasts to explore, log, and discuss movies and TV shows. It functions as both a searchable media database and a personal journal, allowing users to look up detailed metadata—such as plot summaries, cast lists, trailers, and streaming options—while tracking their personal viewing habits.
        </p>

        {/* Social media icons */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "12px",
            marginTop: "24px",
            padding: "4px 8px",
          }}
        >
          {socialLinks.map((social) => (
            <a
              key={social.name}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.name}
              title={social.name}
              className="lg-social"
              style={{
                position: "relative",
                width: "36px",
                height: "36px",
                minWidth: "36px",
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: "9px",
                boxSizing: "border-box",
                color: "rgba(255,255,255,0.9)",
                textDecoration: "none",
                boxShadow: "0 6px 16px rgba(0,0,0,0.35)",
              }}
            >
              {/* 1. Refraction + blur */}
              <span className="lg-social-distort" aria-hidden="true" />

              {/* 2. Barely-there tint (brightens on hover) */}
              <span className="lg-social-tint" aria-hidden="true" />

              {/* 3. Rim lighting + top sheen */}
              <span
                aria-hidden="true"
                style={{
                  position: "absolute",
                  inset: 0,
                  borderRadius: "inherit",
                  zIndex: 2,
                  pointerEvents: "none",
                  background:
                    "linear-gradient(180deg, rgba(255,255,255,0.2) 0%, rgba(255,255,255,0.04) 45%, rgba(255,255,255,0) 100%)",
                  boxShadow: `
                    inset 1.5px 1.5px 1px -0.5px rgba(255,255,255,0.7),
                    inset -1.5px -1.5px 1px -0.5px rgba(255,255,255,0.35),
                    inset 0 0 10px 2px rgba(255,255,255,0.1),
                    inset 0 -4px 8px -4px rgba(255,255,255,0.18)
                  `,
                }}
              />

              <span
                className="lg-social-icon"
                style={{
                  position: "relative",
                  zIndex: 3,
                  display: "block",
                  width: "100%",
                  height: "100%",
                }}
              >
                {social.icon}
              </span>
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}

export default Footer;