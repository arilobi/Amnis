
import { NavLink } from "react-router";

const navItems = [
  { label: "Home", path: "/mainpage" },
  { label: "Search", path: "/search" },
  { label: "Genres", path: "/genres" },
  { label: "Profile", path: "/profile" },
];

function Navbar() {
  return (
    <nav className="fixed left-1/2 top-5 z-[100] w-[calc(100%-2rem)] max-w-[370px] -translate-x-1/2 sm:top-6 sm:max-w-[400px]">
      <div className="relative isolate overflow-hidden rounded-full border border-white/25 bg-white/[0.08] shadow-[0_8px_32px_rgba(0,0,0,0.35)] backdrop-blur-xl">
        <div className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-b from-white/15 via-white/[0.04] to-transparent" />

        <div className="relative z-10 flex items-center justify-around gap-1 px-3 py-3 sm:px-5">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onMouseDown={(event) => event.preventDefault()}
              style={{
                outline: "none",
                boxShadow: "none",
                WebkitTapHighlightColor: "transparent",
              }}
              className={({ isActive }) =>
                `rounded-full px-3 py-2 font-dm-sans text-xs transition-all duration-300 sm:px-4 sm:text-sm ${
                  isActive
                    ? "bg-transparent text-white"
                    : "bg-transparent text-white/65 hover:bg-white/10 hover:text-white"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
