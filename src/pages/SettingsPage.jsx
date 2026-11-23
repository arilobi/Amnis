
import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { ArrowLeft, LogOut } from "lucide-react";
import { supabase } from "../lib/supabase";

function SettingsPage() {
  const navigate = useNavigate();
  const [loggingOut, setLoggingOut] = useState(false);
  const [error, setError] = useState("");

  const handleLogout = async () => {
    if (loggingOut) return;

    setLoggingOut(true);
    setError("");

    try {
      const { error: signOutError } = await supabase.auth.signOut();

      if (signOutError) throw signOutError;

      navigate("/login", { replace: true });
    } catch (err) {
      console.error("Logout failed:", err);
      setError(err.message || "Unable to log out. Please try again.");
      setLoggingOut(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#100713] px-6 pb-16 pt-52 text-white sm:px-12">
      <div className="mx-auto w-full max-w-[1188px]">
        <section className="max-w-[710px]">

          <Link
            to="/profile"
            className="mb-7 inline-flex items-center gap-2 text-sm text-white/65 transition-colors hover:text-white"
          >
            <ArrowLeft size={17} strokeWidth={1.5} />
            Back to Profile
          </Link>

          <h1 className="mb-7 font-dm-sans text-3xl font-semibold sm:text-[42px]">
            Settings
          </h1>

          <div className="border-b border-white/20 py-6">
            <Link
              to="/settings/change-password"
              className="text-base transition-colors hover:text-[#a99bb9] sm:text-xl"
            >
              Change password
            </Link>
          </div>

          <div className="border-b border-white/20 py-6">
            <a
              href="mailto:developer@example.com"
              className="text-base transition-colors hover:text-[#a99bb9] sm:text-xl"
            >
              Email the developer
            </a>
          </div>

          <div className="border-b border-white/20 py-6">
            <button
              type="button"
              onClick={handleLogout}
              disabled={loggingOut}
              className="flex items-center gap-5 text-base transition-colors hover:text-[#a99bb9] disabled:cursor-not-allowed disabled:opacity-50 sm:text-xl"
            >
              {loggingOut ? "Logging out..." : "Log out"}
              <LogOut size={19} strokeWidth={1.5} />
            </button>
          </div>

          {error && (
            <p className="mt-4 text-sm text-red-400">
              {error}
            </p>
          )}

          <div className="py-7">
            <button
              type="button"
              onClick={() => {
                console.log("Delete account clicked");
              }}
              className="text-base text-red-500 transition-colors hover:text-red-400 sm:text-xl"
            >
              Delete Account
            </button>
          </div>

        </section>
      </div>
    </main>
  );
}

export default SettingsPage;
