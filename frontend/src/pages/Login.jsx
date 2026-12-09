import { useState } from "react";
import {
  ArrowRight,
  Eye,
  EyeOff,
  GraduationCap,
  LockKeyhole,
  Mail,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { loginStudent } from "../services/StudentApi";

function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogin = async (event) => {
    event.preventDefault();
    setErrorMessage("");
    setIsSubmitting(true);

    try {
      const response = await loginStudent({ email: email.trim(), password });
      if (!response.student) {
        throw new Error("The server did not return a signed-in profile.");
      }

      onLogin(response.student);
      const requestedPath = location.state?.from?.pathname;
      navigate(
        typeof requestedPath === "string" && requestedPath !== "/login"
          ? requestedPath
          : "/",
        { replace: true },
      );
    } catch (error) {
      if ([401, 404].includes(error.response?.status)) {
        setErrorMessage("That email and password don’t match. Please try again.");
      } else {
        setErrorMessage(
          error.response?.data?.message ||
            error.message ||
            "We couldn’t sign you in. Check your connection and try again.",
        );
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="relative isolate min-h-[calc(100vh-72px)] overflow-hidden bg-[radial-gradient(ellipse_at_top_left,_#e7eaff_0%,_#f8faff_42%,_#f8fafc_100%)] px-4 py-8 sm:px-6 sm:py-12">
      <div className="pointer-events-none absolute -left-24 top-20 size-72 rounded-full bg-indigo-200/30 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 bottom-0 size-80 rounded-full bg-violet-200/30 blur-3xl" />
      <div className="relative mx-auto grid min-h-[620px] max-w-6xl overflow-hidden rounded-[2rem] border border-white/80 bg-white shadow-[0_32px_100px_-44px_rgba(30,41,95,0.35)] lg:grid-cols-[1.05fr_0.95fr]">
        <section className="relative hidden flex-col justify-between overflow-hidden bg-gradient-to-br from-indigo-950 via-indigo-900 to-violet-900 p-10 text-white lg:flex xl:p-14">
          <div className="pointer-events-none absolute -right-24 -top-20 size-80 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -right-8 -top-4 size-48 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -bottom-36 -left-24 size-96 rounded-full bg-violet-500/20 blur-2xl" />
          <div className="relative">
            <div className="mb-12 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-medium text-indigo-100">
              <Sparkles className="size-3.5" />
              A clearer way to manage student life
            </div>
            <h1 className="max-w-lg text-4xl font-semibold leading-[1.15] tracking-tight xl:text-5xl">
              Your campus,
              <br />
              all in one place.
            </h1>
            <p className="mt-5 max-w-md text-base leading-7 text-indigo-100/80">
              Keep your student information organized, get support when you need
              it, and make every next step feel simple.
            </p>
          </div>
          <div className="relative space-y-4">
            {[
              "A secure home for your student profile",
              "Quick access to records and support",
              "Tools designed to keep you moving",
            ].map((item) => (
              <div className="flex items-center gap-3 text-sm text-indigo-50" key={item}>
                <span className="flex size-6 items-center justify-center rounded-full bg-emerald-300/15 text-emerald-200">
                  <ShieldCheck className="size-4" />
                </span>
                {item}
              </div>
            ))}
            <p className="pt-8 text-xs text-indigo-200/60">
              STUDENT HUB · YOUR SPACE TO SUCCEED
            </p>
          </div>
        </section>

        <section className="flex items-center justify-center px-6 py-10 sm:px-10 lg:px-12">
          <div className="w-full max-w-md">
            <div className="mb-8 flex size-12 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-700 lg:hidden">
              <GraduationCap className="size-6" />
            </div>
            <div className="mb-8">
              <p className="mb-3 text-sm font-semibold text-indigo-600">WELCOME BACK</p>
              <h2 className="text-3xl font-semibold tracking-tight text-slate-950">
                Sign in to your account
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate-500">
                Enter your details to continue to your student workspace.
              </p>
            </div>

            {location.state?.notice && (
              <p className="mb-5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
                {location.state.notice}
              </p>
            )}
            {errorMessage && (
              <p
                className="mb-5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm leading-5 text-rose-700"
                role="alert"
              >
                {errorMessage}
              </p>
            )}

            <form className="space-y-5" onSubmit={handleLogin}>
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700" htmlFor="email">
                  Email address
                </label>
                <div className="relative">
                  <Mail className="pointer-events-none absolute left-4 top-1/2 size-[18px] -translate-y-1/2 text-slate-400" />
                  <Input
                    autoComplete="email"
                    className="h-12 rounded-xl border-slate-200 bg-slate-50/60 pl-11 text-sm focus-visible:bg-white"
                    id="email"
                    name="email"
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="you@school.edu"
                    required
                    type="email"
                    value={email}
                  />
                </div>
              </div>

              <div>
                <div className="mb-2 flex items-center justify-between">
                  <label className="text-sm font-medium text-slate-700" htmlFor="password">
                    Password
                  </label>
                </div>
                <div className="relative">
                  <LockKeyhole className="pointer-events-none absolute left-4 top-1/2 size-[18px] -translate-y-1/2 text-slate-400" />
                  <Input
                    autoComplete="current-password"
                    className="h-12 rounded-xl border-slate-200 bg-slate-50/60 pl-11 pr-12 text-sm focus-visible:bg-white"
                    id="password"
                    name="password"
                    onChange={(event) => setPassword(event.target.value)}
                    placeholder="Enter your password"
                    required
                    type={showPassword ? "text" : "password"}
                    value={password}
                  />
                  <button
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute right-3 top-1/2 flex size-8 -translate-y-1/2 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
                    onClick={() => setShowPassword((visible) => !visible)}
                    type="button"
                  >
                    {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                  </button>
                </div>
              </div>

              <Button
                className="h-12 w-full justify-center gap-2 rounded-xl bg-indigo-600 text-sm font-semibold text-white shadow-lg shadow-indigo-200/70 hover:bg-indigo-700"
                disabled={isSubmitting}
                type="submit"
              >
                {isSubmitting ? "Signing you in…" : "Sign in"}
                {!isSubmitting && <ArrowRight className="size-4" />}
              </Button>
            </form>

            <p className="mt-7 text-center text-sm text-slate-500">
              New to Student Hub?{" "}
              <Link className="font-semibold text-indigo-700 hover:text-indigo-800" to="/register">
                Create an account
              </Link>
            </p>
            <p className="mt-8 flex items-center justify-center gap-2 text-xs text-slate-400">
              <ShieldCheck className="size-4 text-emerald-600" />
              Your sign-in is protected with a secure session.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}

export default Login;
