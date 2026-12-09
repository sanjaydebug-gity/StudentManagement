import {
  ArrowUpRight,
  BookOpenCheck,
  CalendarDays,
  CheckCircle2,
  CircleHelp,
  Clock3,
  GraduationCap,
  Sparkles,
  UserRound,
  UsersRound,
} from "lucide-react";
import { Link } from "react-router-dom";

const shortcuts = [
  {
    to: "/profile",
    title: "Your profile",
    description: "Review your personal and academic details.",
    icon: UserRound,
    tone: "bg-indigo-50 text-indigo-700",
  },
  {
    to: "/students",
    title: "Student directory",
    description: "Find student records and browse the directory.",
    icon: UsersRound,
    tone: "bg-sky-50 text-sky-700",
  },
  {
    to: "/ai",
    title: "AI assistant",
    description: "Get a hand with your questions and next steps.",
    icon: Sparkles,
    tone: "bg-violet-50 text-violet-700",
  },
  {
    to: "/help",
    title: "Help & support",
    description: "Find answers or get help when you need it.",
    icon: CircleHelp,
    tone: "bg-emerald-50 text-emerald-700",
  },
];

function DashBoard({ user }) {
  const firstName = user?.name?.trim().split(/\s+/)[0] || "there";
  const currentDate = new Intl.DateTimeFormat("en", {
    weekday: "long",
    month: "long",
    day: "numeric",
  }).format(new Date());

  return (
    <div className="mx-auto w-full max-w-[1400px] px-4 py-6 sm:px-6 sm:py-8 lg:px-10">
      <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="mb-2 flex items-center gap-2 text-sm text-slate-500">
            <CalendarDays className="size-4" />
            {currentDate}
          </div>
          <h1 className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
            Welcome back, {firstName}
          </h1>
          <p className="mt-2 text-sm leading-6 text-slate-500 sm:text-base">
            Here’s your student space. Pick up where you left off.
          </p>
        </div>
        <Link
          className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white shadow-md shadow-indigo-200 transition hover:bg-indigo-700"
          to="/profile"
        >
          View my profile
          <ArrowUpRight className="size-4" />
        </Link>
      </div>

      <section className="relative overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-indigo-950 via-indigo-900 to-violet-800 p-6 text-white shadow-xl shadow-indigo-950/10 sm:p-9 lg:p-11">
        <div className="pointer-events-none absolute -right-20 -top-32 size-96 rounded-full border border-white/10" />
        <div className="pointer-events-none absolute -right-4 -top-16 size-64 rounded-full border border-white/10" />
        <div className="pointer-events-none absolute -bottom-36 right-1/4 size-72 rounded-full bg-violet-400/20 blur-3xl" />
        <div className="relative grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
          <div className="max-w-2xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-medium text-indigo-100">
              <Sparkles className="size-3.5" />
              YOUR STUDENT HUB
            </div>
            <h2 className="text-2xl font-semibold leading-tight tracking-tight sm:text-3xl lg:text-4xl">
              Everything you need,
              <br className="hidden sm:block" /> right where you need it.
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-6 text-indigo-100/80 sm:text-base">
              Check your profile, explore student resources, and get support
              from one simple workspace.
            </p>
            <Link
              className="mt-7 inline-flex items-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-semibold text-indigo-900 transition hover:bg-indigo-50"
              to="/students"
            >
              Explore student records
              <ArrowUpRight className="size-4" />
            </Link>
          </div>
          <div className="hidden size-36 items-center justify-center rounded-[2rem] border border-white/15 bg-white/10 shadow-inner backdrop-blur-sm md:flex lg:size-44">
            <GraduationCap className="size-20 text-indigo-100" strokeWidth={1.2} />
          </div>
        </div>
      </section>

      <section aria-label="Account overview" className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">Account status</p>
              <p className="mt-3 text-2xl font-semibold tracking-tight text-slate-950">Active</p>
            </div>
            <span className="flex size-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
              <CheckCircle2 className="size-5" />
            </span>
          </div>
          <p className="mt-4 flex items-center gap-1.5 text-xs font-medium text-emerald-700">
            <span className="size-1.5 rounded-full bg-emerald-500" />
            You’re signed in and ready to go
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
          <div className="flex items-start justify-between">
            <div className="min-w-0">
              <p className="text-sm font-medium text-slate-500">Department</p>
              <p className="mt-3 truncate text-xl font-semibold tracking-tight text-slate-950">
                {user?.department || "Not set"}
              </p>
            </div>
            <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-sky-700">
              <BookOpenCheck className="size-5" />
            </span>
          </div>
          <p className="mt-4 text-xs text-slate-500">
            Your academic home at a glance
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:col-span-2 xl:col-span-1">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">Your workspace</p>
              <p className="mt-3 text-2xl font-semibold tracking-tight text-slate-950">
                Ready when you are
              </p>
            </div>
            <span className="flex size-11 items-center justify-center rounded-xl bg-amber-50 text-amber-700">
              <Clock3 className="size-5" />
            </span>
          </div>
          <p className="mt-4 text-xs text-slate-500">
            Your profile and resources are one click away
          </p>
        </div>
      </section>

      <section className="mt-9">
        <div className="mb-4 flex items-end justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold tracking-tight text-slate-950">
              Your shortcuts
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              The places you’ll want close at hand.
            </p>
          </div>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {shortcuts.map(({ to, title, description, icon: Icon, tone }) => (
            <Link
              className="group rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-lg hover:shadow-slate-200/60"
              key={to}
              to={to}
            >
              <div className="flex items-center justify-between">
                <span className={`flex size-11 items-center justify-center rounded-xl ${tone}`}>
                  <Icon className="size-5" />
                </span>
                <ArrowUpRight className="size-4 text-slate-300 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-indigo-600" />
              </div>
              <h3 className="mt-5 text-sm font-semibold text-slate-900">{title}</h3>
              <p className="mt-1.5 text-xs leading-5 text-slate-500">{description}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

export default DashBoard;
