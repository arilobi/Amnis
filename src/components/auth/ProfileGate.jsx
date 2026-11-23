
import { useEffect, useState } from "react";
import { Link } from "react-router";
import { supabase } from "../../lib/supabase";
import ProfilePage from "../../pages/ProfilePage";

function ProfileGate() {
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    supabase.auth.getSession().then(({ data, error }) => {
      if (!mounted) return;

      if (error) {
        console.error("Session error:", error.message);
      }

      setSession(data?.session ?? null);
      setLoading(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (mounted) {
        setSession(session);
        setLoading(false);
      }
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#100713] text-white">
        <p className="text-sm text-white/60">Loading profile...</p>
      </main>
    );
  }

  if (session) {
    return <ProfilePage />;
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#100713] px-6 text-white">
      <div className="w-full max-w-md rounded-xl border border-white/10 bg-[#1b0d20] p-10 text-center">
        {/* <p className="mb-3 font-display text-sm uppercase tracking-[0.3em] text-[#e5a51c]">
          AMNIS
        </p> */}

        <h1 className="mb-3 text-3xl font-semibold">
          Sign in
        </h1>

        <p className="mb-8 text-sm leading-relaxed text-white/60">
          To access your profile, manage your watchlists,
          write reviews and connect with other movie lovers.
        </p>

        <div className="flex flex-col gap-3">
          <Link
            to="/login"
            className="rounded-full border border-white/40 px-6 py-3 text-sm transition hover:bg-white/10"
          >
            Sign In
          </Link>

          <Link
            to="/register"
            className="rounded-full bg-[#71358a] px-6 py-3 text-sm transition hover:bg-[#82429b]"
          >
            Create an Account
          </Link>
        </div>
      </div>
    </main>
  );
}

export default ProfileGate;
