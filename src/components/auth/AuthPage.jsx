
import { useState } from "react";
import { Link, useNavigate } from "react-router";
import {
  Mail,
  Eye,
  EyeOff,
  ArrowRight,
} from "lucide-react";
import { supabase } from "../../lib/supabase";

const AUTH_BACKGROUND = "/images/searchBg.svg";

function AuthPage({ mode }) {
  const isRegister = mode === "register";
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  // Email and password authentication
  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setMessage("");

    if (isRegister && !acceptedTerms) {
      setError("Please accept the Terms and Conditions to continue.");
      return;
    }

    setLoading(true);

    try {
      if (isRegister) {
        // Registration
        const { data, error } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: {
            data: {
              display_name: "New Member",
            },
            emailRedirectTo: `${window.location.origin}/mainpage`,
          },
        });

        if (error) throw error;

        if (data.session) {
          navigate("/mainpage");
        } else {
          setMessage(
            "Your account has been created. Please check your email to confirm your account."
          );
        }
      } else {
        // Login
        const { error } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });

        if (error) throw error;

        navigate("/mainpage");
      }
    } catch (err) {
      setError(
        err.message || "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  // Google authentication
  const handleGoogleSignIn = async () => {
    setError("");
    setMessage("");

    if (isRegister && !acceptedTerms) {
      setError("Please accept the Terms and Conditions to continue.");
      return;
    }

    setLoading(true);

    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: `${window.location.origin}/mainpage`,
        },
      });

      if (error) throw error;
    } catch (err) {
      setError(
        err.message || "Google authentication failed. Please try again."
      );
      setLoading(false);
    }
  };

  return (
    <main
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-cover bg-center bg-no-repeat px-5 py-12 text-white md:px-10"
      style={{ backgroundImage: `url("${AUTH_BACKGROUND}")` }}
    >
      {/* Back to Amnis */}
      <Link
        to="/mainpage"
        className="absolute left-6 top-6 z-20 flex items-center gap-2 text-sm text-white/70 transition hover:text-white sm:left-10 sm:top-8"
      >
        <ArrowRight className="h-4 w-4 rotate-180" />
        Back to Amnis
      </Link>

      {/* Background overlays */}
      <div className="absolute inset-0 bg-black/30" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#100613]/70 via-[#100613]/25 to-[#100613]/65" />

      <div className="relative z-10 mx-auto grid w-full max-w-[1200px] items-center gap-12 md:grid-cols-2 md:gap-16">

        {/* Introductory text */}
        <section className="max-w-[470px]">
          <h1 className="mb-3 text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">
            {isRegister
              ? "Discover More. Watch Smarter."
              : "Welcome Back to Amnis."}
          </h1>

          <p className="max-w-[420px] text-sm leading-relaxed text-white/80 sm:text-base">
            {isRegister
              ? "Create an account to discover films, build your watchlists, share reviews and connect with fellow movie lovers."
              : "Sign in to continue discovering films, managing your watchlists and sharing your movie experiences."}
          </p>
        </section>

        {/* Form panel */}
        <section className="w-full max-w-[470px] justify-self-center rounded-xl bg-[#100613]/45 p-7 shadow-2xl backdrop-blur-xl sm:p-10 md:justify-self-end">

          <h2 className="mb-8 text-2xl font-medium">
            {isRegister ? "Sign Up" : "Sign In"}
          </h2>

          <form onSubmit={handleSubmit} className="space-y-6">

            {/* Email */}
            <div className="space-y-2">
              <label
                htmlFor="email"
                className="block text-xs text-white/80"
              >
                Email Address
              </label>

              <div className="relative border-b border-white/40 pb-3 transition-colors focus-within:border-white">
                <Mail className="absolute right-1 top-1 h-4 w-4 text-white/60" />

                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  autoComplete="email"
                  required
                  className="w-full bg-transparent pr-8 text-sm text-white outline-none placeholder:text-white/50"
                />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-2">
              <label
                htmlFor="password"
                className="block text-xs text-white/80"
              >
                Password
              </label>

              <div className="relative border-b border-white/40 pb-3 transition-colors focus-within:border-white">

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={
                    showPassword ? "Hide password" : "Show password"
                  }
                  className="absolute right-1 top-0 text-white/60 transition hover:text-white"
                >
                  {showPassword ? (
                    <Eye className="h-4 w-4" />
                  ) : (
                    <EyeOff className="h-4 w-4" />
                  )}
                </button>

                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  autoComplete={
                    isRegister ? "new-password" : "current-password"
                  }
                  minLength={6}
                  required
                  className="w-full bg-transparent pr-10 text-sm text-white outline-none placeholder:text-white/50"
                />
              </div>
            </div>

            {/* Terms and Conditions */}
            {isRegister && (
              <label className="flex cursor-pointer items-start gap-3 text-xs leading-relaxed text-white/65">
                <input
                  type="checkbox"
                  checked={acceptedTerms}
                  onChange={(e) => setAcceptedTerms(e.target.checked)}
                  className="mt-0.5 accent-[#a99bb9]"
                />

                <span>
                  I agree to the{" "}
                  <Link
                    to="/terms"
                    className="text-white underline underline-offset-2 hover:text-[#e5a51c]"
                  >
                    Terms and Conditions
                  </Link>{" "}
                  of service.
                </span>
              </label>
            )}

            {/* Error message */}
            {error && (
              <p role="alert" className="text-sm text-red-300">
                {error}
              </p>
            )}

            {/* Success message */}
            {message && (
              <p role="status" className="text-sm text-green-300">
                {message}
              </p>
            )}

            {/* Submit button */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
              <button
                type="submit"
                disabled={loading}
                className="inline-flex items-center gap-3 rounded-full border border-white/40 px-5 py-2 text-xs text-white transition hover:border-white hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {loading
                  ? "Please wait..."
                  : isRegister
                    ? "Sign Up"
                    : "Sign In"}

                <ArrowRight className="h-3.5 w-3.5" />
              </button>

              <Link
                to={isRegister ? "/login" : "/register"}
                className="text-xs text-white/65 underline underline-offset-4 transition hover:text-white"
              >
                {isRegister ? "Have an account?" : "Create an account"}
              </Link>
            </div>
          </form>

          {/* Google authentication */}
          <div className="my-6 flex items-center gap-3">
            <div className="h-px flex-1 bg-white/20" />

            <span className="text-[10px] uppercase tracking-widest text-white/50">
              Or
            </span>

            <div className="h-px flex-1 bg-white/20" />
          </div>

          <button
            type="button"
            onClick={handleGoogleSignIn}
            disabled={loading}
            className="flex w-full items-center justify-center gap-3 rounded-full border border-white/25 px-4 py-2.5 text-xs text-white/80 transition hover:border-white/60 hover:bg-white/10 disabled:opacity-50"
          >
            <span className="font-semibold">G</span>
            Continue with Google
          </button>

        </section>
      </div>
    </main>
  );
}

export default AuthPage;
