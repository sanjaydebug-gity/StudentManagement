import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Building2,
  CalendarDays,
  GraduationCap,
  LockKeyhole,
  Mail,
  UserRound,
} from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { registerStudent } from "../services/StudentApi";

function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    department: "",
    age: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (event) => {
    setForm((currentForm) => ({
      ...currentForm,
      [event.target.name]: event.target.value,
    }));
    setError("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      const response = await registerStudent({
        ...form,
        age: Number(form.age),
      });
      navigate("/login", {
        replace: true,
        state: { registrationSuccess: response.message || "Your account has been created." },
      });
    } catch (requestError) {
      setError(requestError.response?.data?.message || requestError.message || "Registration failed");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="grid min-h-screen bg-white lg:grid-cols-[0.9fr_1.1fr]">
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
            Start your campus journey
          </p>
          <h1 className="text-5xl font-semibold leading-tight tracking-tight xl:text-6xl">
            Make your
            <br />
            next step count.
          </h1>
          <p className="mt-6 max-w-md text-base leading-7 text-slate-300">
            Create your student account to access a simpler, more connected campus experience.
          </p>
          <div className="mt-10 flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur">
            <span className="grid size-10 place-items-center rounded-full bg-sky-400/15 text-sky-300">
              <Building2 className="size-5" />
            </span>
            <div>
              <p className="text-sm font-medium">Your student profile, all in one place</p>
              <p className="mt-0.5 text-xs text-slate-400">Get started in just a few details.</p>
            </div>
          </div>
        </div>

        <p className="relative text-xs text-slate-500">Student Management System</p>
      </section>

      <section className="flex min-h-screen items-center justify-center px-5 py-10 sm:px-8">
        <div className="w-full max-w-2xl">
          <Link to="/login" className="mb-8 flex w-fit items-center gap-2 text-sm font-semibold text-slate-800 lg:hidden">
            <span className="grid size-9 place-items-center rounded-lg bg-sky-600 text-white">
              <GraduationCap className="size-5" />
            </span>
            Campus Portal
          </Link>
          <div className="mb-7">
            <p className="text-sm font-semibold text-sky-700">STUDENT PORTAL</p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-slate-950">Create your account</h2>
            <p className="mt-2 text-sm leading-6 text-slate-500">
              Enter your details below to set up your student profile.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-x-5 gap-y-4 sm:grid-cols-2">
            {error && (
              <div role="alert" className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700 sm:col-span-2">
                {error}
              </div>
            )}

            <div className="flex flex-col gap-2">
              <Label htmlFor="register-name">Full name</Label>
              <div className="relative">
                <UserRound className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
                <Input
                  id="register-name"
                  name="name"
                  className="h-11 pl-9"
                  placeholder="Your full name"
                  value={form.name}
                  onChange={handleChange}
                  autoComplete="name"
                  required
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <Label htmlFor="register-email">Email address</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
                <Input
                  id="register-email"
                  name="email"
                  type="email"
                  className="h-11 pl-9"
                  placeholder="student@school.edu"
                  value={form.email}
                  onChange={handleChange}
                  autoComplete="email"
                  required
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <Label htmlFor="register-department">Department</Label>
              <div className="relative">
                <Building2 className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
                <Input
                  id="register-department"
                  name="department"
                  className="h-11 pl-9"
                  placeholder="e.g. Computer Science"
                  value={form.department}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <Label htmlFor="register-age">Age</Label>
              <div className="relative">
                <CalendarDays className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
                <Input
                  id="register-age"
                  name="age"
                  type="number"
                  min="18"
                  max="50"
                  className="h-11 pl-9"
                  placeholder="18–50"
                  value={form.age}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="flex flex-col gap-2 sm:col-span-2">
              <Label htmlFor="register-password">Password</Label>
              <div className="relative">
                <LockKeyhole className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
                <Input
                  id="register-password"
                  name="password"
                  type="password"
                  minLength={8}
                  className="h-11 pl-9"
                  placeholder="At least 8 characters"
                  value={form.password}
                  onChange={handleChange}
                  autoComplete="new-password"
                  required
                />
              </div>
            </div>

            <Button
              type="submit"
              className="mt-2 h-11 w-full bg-sky-600 text-white hover:bg-sky-700 sm:col-span-2"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Creating account..." : <>Create student account <ArrowRight className="ml-2 size-4" /></>}
            </Button>
          </form>

          <p className="mt-7 text-center text-sm text-slate-500">
            Already have an account?{" "}
            <Link to="/login" className="font-medium text-sky-700 hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </section>
    </div>
  );
}

export default Register;
