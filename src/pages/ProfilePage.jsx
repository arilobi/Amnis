
import { useEffect, useState } from "react";
import { Link } from "react-router";

import { trendingByGenre } from "../data/trendingMovies";
import { useProfileReviews } from "../hooks/useProfileReviews";
import ProfileReviewList from "../components/profile/ProfileReviewList";
import EditProfileModal from "../components/profile/EditProfileModal";
import { supabase } from "../lib/supabase";

const defaultProfile = {
  name: "New Member",
  username: "",
  bio: "",
  avatar: null,
  banner: null,
};

const allMovies = trendingByGenre.flatMap((genre) => genre.movies);

const watchlistMovies = [
  { movieId: 6, status: "Want to Watch" },
  { movieId: 7, status: "Watched" },
  { movieId: 8, status: "Watched" },
  { movieId: 9, status: "Paused" },
  { movieId: 10, status: "Dropped" },
  { movieId: 2, status: "Want to Watch" },
];

function ProfilePage() {
  const [profile, setProfile] = useState(defaultProfile);
  const [isProfileLoading, setIsProfileLoading] = useState(true);
  const [profileError, setProfileError] = useState("");
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  const { reviews, updateReview, deleteReview } = useProfileReviews();

  // Fetch the authenticated user's profile.
  useEffect(() => {
    let isMounted = true;

    async function fetchProfile() {
      try {
        setIsProfileLoading(true);
        setProfileError("");

        const {
          data: { user },
          error: authError,
        } = await supabase.auth.getUser();

        if (authError) throw authError;

        if (!user) {
          throw new Error("No authenticated user found.");
        }

        const { data, error } = await supabase
          .from("profiles")
          .select("id, username, display_name, avatar_url, banner_url, bio")
          .eq("id", user.id)
          .single();

        if (error) throw error;

        if (isMounted) {
          setProfile({
            name: data.display_name || "New Member",
            username: data.username || "",
            bio: data.bio || "",
            avatar: data.avatar_url || null,
            banner: data.banner_url || null,
          });
        }
      } catch (error) {
        console.error("Unable to fetch profile:", error);

        if (isMounted) {
          setProfileError(
            "Unable to load your profile. Please try again."
          );
        }
      } finally {
        if (isMounted) {
          setIsProfileLoading(false);
        }
      }
    }

    fetchProfile();

    return () => {
      isMounted = false;
    };
  }, []);

  // Prepare the watchlist preview.
  const previewMovies = watchlistMovies
    .map((item) => ({
      ...allMovies.find((movie) => movie.id === item.movieId),
      status: item.status,
    }))
    .filter((movie) => movie.id);

  // Update the displayed profile after the modal saves successfully.
  const handleSaveProfile = (updatedProfile) => {
    setProfile(updatedProfile);
    setIsEditModalOpen(false);
  };

  if (isProfileLoading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#100713] text-white">
        <p className="text-sm text-white/60">Loading profile...</p>
      </main>
    );
  }

  if (profileError) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-[#100713] text-white">
        <p className="text-sm text-red-400">{profileError}</p>

        <button
          type="button"
          onClick={() => window.location.reload()}
          className="rounded-md bg-[#71358a] px-5 py-2 text-sm"
        >
          Try again
        </button>
      </main>
    );
  }

  return (
    <main className="min-h-screen w-full overflow-x-clip bg-[#100713] text-white">
      {/* Profile header */}
      <section className="relative isolate min-h-[490px] w-full overflow-hidden sm:min-h-[530px]">
        {/* Cover image or empty background */}
        {profile.banner ? (
          <img
            src={profile.banner}
            alt="Profile cover"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
        ) : (
          <div className="absolute inset-0 bg-[#1b0d20]" />
        )}

        <div className="absolute inset-0 bg-black/45" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/15 via-black/30 to-[#100713]" />

        <div className="relative z-10 mx-auto grid min-h-[490px] w-full max-w-[1600px] grid-cols-[88px_minmax(0,1fr)] items-end gap-x-5 gap-y-5 px-5 pb-8 pt-32 sm:min-h-[530px] sm:grid-cols-[125px_minmax(0,1fr)] sm:gap-x-8 sm:px-8 md:grid-cols-[145px_minmax(0,1fr)] md:px-12 lg:px-16">
          {/* Profile avatar */}
          <div className="flex w-[88px] min-w-0 flex-col items-center sm:w-[125px] md:w-[145px]">
            <div className="block h-[88px] w-[88px] min-h-[88px] min-w-[88px] shrink-0 overflow-hidden rounded-full bg-[#302335] sm:h-[125px] sm:w-[125px] sm:min-h-[125px] sm:min-w-[125px] md:h-[145px] md:w-[145px] md:min-h-[145px] md:min-w-[145px]">
              {profile.avatar ? (
                <img
                  src={profile.avatar}
                  alt="Profile picture"
                  className="block h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-white/30">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    className="h-12 w-12"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="8" r="3.5" />
                    <path d="M5 21c0-4 3-6.5 7-6.5s7 2.5 7 6.5" />
                  </svg>
                </div>
              )}
            </div>
          </div>

          {/* Profile information */}
          <div className="mb-0 min-w-0 w-full pb-7">
            <div>
              <div className="flex flex-wrap items-center gap-x-7 gap-y-2">
                <h1 className="font-dm-sans text-2xl font-semibold">
                  {profile.name}
                </h1>

                <div className="flex shrink-0 flex-wrap items-center gap-5">
                  <button
                    type="button"
                    onClick={() => setIsEditModalOpen(true)}
                    className="text-sm text-white/85 transition-colors hover:text-[#a99bb9]"
                  >
                    Edit
                  </button>

                  <Link
                    to="/settings"
                    className="text-sm text-white/60 transition-colors hover:text-white"
                  >
                    Settings
                  </Link>
                </div>
              </div>

              <p className="mt-1 break-words text-base text-white/70 sm:text-lg">
                @{profile.username}
              </p>
            </div>

            <div className="mt-3 flex flex-wrap gap-x-7 gap-y-2 text-sm sm:text-base">
              <span>
                <strong className="font-medium">0</strong> followers
              </span>

              <span>
                <strong className="font-medium">0</strong> following
              </span>
            </div>

            <p className="mt-4 max-w-sm break-words text-sm leading-relaxed text-white/70">
              {profile.bio}
            </p>
          </div>
        </div>
      </section>

      {/* Want to watch */}
      <section className="w-full px-5 pb-10 pt-8 sm:px-8 md:px-12 lg:px-16">
        <div className="mb-6 flex items-center justify-between gap-4">
          <h2 className="font-dm-sans text-xl font-semibold sm:text-2xl">
            Want to watch
          </h2>

          <Link
            to="/profile/watchlist"
            aria-label="View all watchlist movies"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/10 text-xl transition-colors hover:bg-white/20"
          >
            →
          </Link>
        </div>

        <div className="flex w-full gap-4 overflow-x-auto pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:gap-5">
          {previewMovies.map((movie) => (
            <Link
              key={movie.id}
              to={`/movie/${movie.id}`}
              className="w-[110px] flex-none sm:w-[130px] md:w-[145px]"
            >
              <img
                src={movie.poster}
                alt={`${movie.title} poster`}
                className="aspect-[2/3] h-auto w-full object-cover"
              />
            </Link>
          ))}
        </div>

        {/* Watchlist categories */}
        <div className="mt-12 flex w-full gap-3 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mt-14 sm:gap-4">
          {["All", "Watched", "Dropped", "Paused"].map((category) => (
            <Link
              key={category}
              to="/profile/watchlist"
              className="min-w-[115px] flex-1 whitespace-nowrap bg-[#a99bb9] px-5 py-3 text-center text-xs text-white transition-colors hover:bg-[#743C8D] sm:min-w-[145px] sm:text-sm"
            >
              {category}
            </Link>
          ))}

          <Link
            to="/profile/watchlist"
            className="min-w-[150px] whitespace-nowrap border border-white/40 px-5 py-3 text-center text-xs text-white transition-colors hover:bg-white/10 sm:min-w-[170px] sm:text-sm"
          >
            Add a Category
          </Link>
        </div>
      </section>

      {/* Reviews */}
      <section className="w-full px-5 pb-24 pt-12 sm:px-8 sm:pt-16 md:px-12 lg:px-16">
        <div className="mb-7 flex items-center justify-between gap-4">
          <h2 className="font-dm-sans text-xl font-semibold sm:text-2xl">
            Reviews
          </h2>

          <Link
            to="/profile/reviews"
            aria-label="View all reviews"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/10 text-xl transition-colors hover:bg-white/20"
          >
            →
          </Link>
        </div>

        <ProfileReviewList
          reviews={reviews}
          onUpdate={updateReview}
          onDelete={deleteReview}
          limit={4}
        />
      </section>

      {/* Edit profile modal */}
      {isEditModalOpen && (
        <EditProfileModal
          profile={profile}
          onClose={() => setIsEditModalOpen(false)}
          onSave={handleSaveProfile}
        />
      )}
    </main>
  );
}

export default ProfilePage;
