import { useState } from "react";
import { ArrowRight, GraduationCap, ShieldCheck, Sparkles } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { registerStudent } from "../services/StudentApi";

const initialForm = {
  name: "",
  email: "",
  department: "",
  age: "",
  password: "",
};

function Register() {
  const [form, setForm] = useState(initialForm);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const navigate = useNavigate();

  const handleChange = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setErrorMessage("");
    setIsSubmitting(true);

    try {
      await registerStudent({ ...form, age: Number(form.age) });
      navigate("/login", {
        replace: true,
        state: { notice: "Your account is ready. Sign in to open your dashboard." },
      });
    } catch (error) {
      setErrorMessage(
        error.response?.data?.message ||
          "We couldn’t create your account. Check your details and try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="relative isolate min-h-[calc(100vh-72px)] overflow-hidden bg-[radial-gradient(ellipse_at_top_right,_#e7eaff_0%,_#f8faff_42%,_#f8fafc_100%)] px-4 py-8 sm:px-6 sm:py-12">
      <div className="pointer-events-none absolute -left-24 bottom-0 size-72 rounded-full bg-violet-200/30 blur-3xl" />
      <div className="relative mx-auto grid min-h-[620px] max-w-6xl overflow-hidden rounded-[2rem] border border-white/80 bg-white shadow-[0_32px_100px_-44px_rgba(30,41,95,0.35)] lg:grid-cols-[0.95fr_1.05fr]">
        <section className="relative hidden flex-col justify-between overflow-hidden bg-gradient-to-br from-slate-950 via-indigo-950 to-indigo-800 p-10 text-white lg:flex xl:p-14">
          <div className="pointer-events-none absolute -right-20 top-10 size-72 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -bottom-36 -left-24 size-96 rounded-full bg-indigo-400/20 blur-2xl" />
          <div className="relative">
            <div className="mb-12 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-medium text-indigo-100">
              <Sparkles className="size-3.5" />
              Start your next chapter
            </div>
            <h1 className="max-w-lg text-4xl font-semibold leading-[1.15] tracking-tight xl:text-5xl">
              Make room for
              <br />
              what’s next.
            </h1>
            <p className="mt-5 max-w-md text-base leading-7 text-indigo-100/80">
              Create your student account and bring your profile, resources, and
              support together in one welcoming space.
            </p>
          </div>
          <div className="relative rounded-2xl border border-white/10 bg-white/10 p-5 backdrop-blur-sm">
            <div className="flex items-center gap-3">
              <span className="flex size-10 items-center justify-center rounded-xl bg-emerald-300/15 text-emerald-200">
                <ShieldCheck className="size-5" />
              </span>
              <div>
                <p className="text-sm font-semibold">Your account, your space</p>
                <p className="mt-1 text-xs text-indigo-100/70">
                  Sign in to access your private dashboard.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="flex items-center justify-center px-6 py-10 sm:px-10 lg:px-12">
          <div className="w-full max-w-lg">
            <div className="mb-7 flex size-12 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-700 lg:hidden">
              <GraduationCap className="size-6" />
            </div>
            <div className="mb-7">
              <p className="mb-3 text-sm font-semibold text-indigo-600">GET STARTED</p>
              <h2 className="text-3xl font-semibold tracking-tight text-slate-950">
                Create your account
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate-500">
                It only takes a moment. You’ll sign in before entering your dashboard.
              </p>
            </div>

            {errorMessage && (
              <p
                className="mb-5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm leading-5 text-rose-700"
                role="alert"
              >
                {errorMessage}
              </p>
            )}

            <form className="grid gap-4 sm:grid-cols-2" onSubmit={handleSubmit}>
              <div className="sm:col-span-2">
                <label className="mb-2 block text-sm font-medium text-slate-700" htmlFor="name">
                  Full name
                </label>
                <Input
                  autoComplete="name"
                  className="h-11 rounded-xl border-slate-200 bg-slate-50/60 px-4 text-sm focus-visible:bg-white"
                  id="name"
                  name="name"
                  onChange={handleChange}
                  placeholder="Your name"
                  required
                  value={form.name}
                />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-2 block text-sm font-medium text-slate-700" htmlFor="email">
                  Email address
                </label>
                <Input
                  autoComplete="email"
                  className="h-11 rounded-xl border-slate-200 bg-slate-50/60 px-4 text-sm focus-visible:bg-white"
                  id="email"
                  name="email"
                  onChange={handleChange}
                  placeholder="you@school.edu"
                  required
                  type="email"
                  value={form.email}
                />
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700" htmlFor="department">
                  Department
                </label>
                <Input
                  className="h-11 rounded-xl border-slate-200 bg-slate-50/60 px-4 text-sm focus-visible:bg-white"
                  id="department"
                  name="department"
                  onChange={handleChange}
                  placeholder="e.g. Computer Science"
                  required
                  value={form.department}
                />
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700" htmlFor="age">
                  Age
                </label>
                <Input
                  className="h-11 rounded-xl border-slate-200 bg-slate-50/60 px-4 text-sm focus-visible:bg-white"
                  id="age"
                  max="50"
                  min="18"
                  name="age"
                  onChange={handleChange}
                  placeholder="18–50"
                  required
                  type="number"
                  value={form.age}
                />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-2 block text-sm font-medium text-slate-700" htmlFor="password">
                  Password
                </label>
                <Input
                  autoComplete="new-password"
                  className="h-11 rounded-xl border-slate-200 bg-slate-50/60 px-4 text-sm focus-visible:bg-white"
                  id="password"
                  minLength={8}
                  name="password"
                  onChange={handleChange}
                  placeholder="At least 8 characters"
                  required
                  type="password"
                  value={form.password}
                />
              </div>
              <Button
                className="mt-2 h-12 justify-center gap-2 rounded-xl bg-indigo-600 text-sm font-semibold text-white shadow-lg shadow-indigo-200/70 hover:bg-indigo-700 sm:col-span-2"
                disabled={isSubmitting}
                type="submit"
              >
                {isSubmitting ? "Creating your account…" : "Create account"}
                {!isSubmitting && <ArrowRight className="size-4" />}
              </Button>
            </form>

            <p className="mt-6 text-center text-sm text-slate-500">
              Already have an account?{" "}
              <Link className="font-semibold text-indigo-700 hover:text-indigo-800" to="/login">
                Sign in
              </Link>
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}

export default Register;
