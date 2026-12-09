import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { loginStudent } from "../services/StudentApi";
import { ArrowRight, GraduationCap, LockKeyhole, Mail } from "lucide-react";

export function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setIsSubmitting(true);
    try {
      await loginStudent({ email, password });
      onLogin();
      navigate("/", { replace: true });
    } catch (error) {
      setError(error.response?.data?.message || error.message || "Login failed");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="grid min-h-screen bg-white lg:grid-cols-2">
      <section className="relative hidden overflow-hidden bg-slate-950 px-12 py-14 text-white lg:flex lg:flex-col lg:justify-between xl:px-20">
        <div className="absolute -right-32 -top-32 size-96 rounded-full bg-sky-500/20 blur-3xl" />
        <div className="absolute -bottom-40 -left-20 size-96 rounded-full bg-indigo-500/20 blur-3xl" />
        <Link to="/login" className="relative flex w-fit items-center gap-3">
          <span className="grid size-11 place-items-center rounded-xl bg-sky-500">
            <GraduationCap className="size-6" />
          </span>
          <span className="text-lg font-semibold tracking-tight">Campus Portal</span>
        </Link>

        <div className="relative max-w-lg">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-sky-300">
            Student management, simplified
          </p>
          <h1 className="text-5xl font-semibold leading-tight tracking-tight xl:text-6xl">
            Your campus.
            <br />
            All in one place.
          </h1>
          <p className="mt-6 max-w-md text-base leading-7 text-slate-300">
            Sign in to manage student records, keep track of enrollment, and stay connected with your department.
          </p>
          <div className="mt-10 flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur">
            <span className="grid size-10 place-items-center rounded-full bg-emerald-400/15 text-emerald-300">
              <LockKeyhole className="size-5" />
            </span>
            <div>
              <p className="text-sm font-medium">A secure student workspace</p>
              <p className="mt-0.5 text-xs text-slate-400">Your dashboard is ready when you are.</p>
            </div>
          </div>
        </div>

        <p className="relative text-xs text-slate-500">Student Management System</p>
      </section>

      <section className="flex min-h-screen items-center justify-center px-5 py-12 sm:px-8">
        <div className="w-full max-w-md">
          <Link to="/login" className="mb-10 flex w-fit items-center gap-2 text-sm font-semibold text-slate-800 lg:hidden">
            <span className="grid size-9 place-items-center rounded-lg bg-sky-600 text-white">
              <GraduationCap className="size-5" />
            </span>
            Campus Portal
          </Link>
          <div className="mb-8">
            <p className="text-sm font-semibold text-sky-700">STUDENT PORTAL</p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-slate-950">Welcome back</h2>
            <p className="mt-2 text-sm leading-6 text-slate-500">
              Sign in with your student account to continue to your dashboard.
            </p>
          </div>

          {location.state?.registrationSuccess && (
            <div role="status" className="mb-5 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-800">
              {location.state.registrationSuccess} You can sign in now.
            </div>
          )}

          <form onSubmit={handleLogin} className="flex flex-col gap-5">
            {error && (
              <div role="alert" className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
                {error}
              </div>
            )}

            <div className="flex flex-col gap-2">
              <Label htmlFor="login-email">Email address</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
                <Input
                  id="login-email"
                  type="email"
                  className="h-11 pl-9"
                  placeholder="student@school.edu"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                  required
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <Label htmlFor="login-password">Password</Label>
              <div className="relative">
                <LockKeyhole className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
                <Input
                  id="login-password"
                  type="password"
                  className="h-11 pl-9"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                  required
                />
              </div>
            </div>

            <Button type="submit" className="mt-1 h-11 w-full bg-sky-600 text-white hover:bg-sky-700" disabled={isSubmitting}>
              {isSubmitting ? "Signing in..." : <>Sign in to dashboard <ArrowRight className="ml-2 size-4" /></>}
            </Button>
          </form>

          <p className="mt-7 text-center text-sm text-slate-500">
            New student?{" "}
            <Link to="/register" className="font-medium text-sky-700 hover:underline">
              Create an account
            </Link>
          </p>
        </div>
      </section>
    </div>
  );
}

export default Login;