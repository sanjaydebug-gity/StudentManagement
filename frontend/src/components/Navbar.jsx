import { GraduationCap, LogOut, UserRound } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "./ui/button";

function getInitials(name = "") {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("") || "S";
}

function Navbar({ user, onLogout }) {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl">
      <div className="mx-auto flex h-[72px] max-w-[1600px] items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          aria-label="Student Hub home"
          className="flex items-center gap-3"
          to={user ? "/" : "/login"}
        >
          <span className="flex size-11 items-center justify-center rounded-2xl bg-indigo-600 text-white shadow-lg shadow-indigo-200">
            <GraduationCap className="size-6" strokeWidth={2.2} />
          </span>
          <span className="leading-tight">
            <span className="block text-base font-bold tracking-tight text-slate-900">
              Student Hub
            </span>
            <span className="hidden text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-400 sm:block">
              Management portal
            </span>
          </span>
        </Link>

        {user ? (
          <div className="flex items-center gap-3 sm:gap-5">
            <Link
              className="hidden items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 sm:inline-flex"
              to="/profile"
            >
              <UserRound className="size-4" />
              My profile
            </Link>
            <div className="hidden items-center gap-3 border-l border-slate-200 pl-5 md:flex">
              <span className="flex size-10 items-center justify-center rounded-full bg-indigo-50 text-xs font-bold text-indigo-700 ring-1 ring-indigo-100">
                {getInitials(user.name)}
              </span>
              <span className="max-w-40">
                <span className="block truncate text-sm font-semibold text-slate-800">
                  {user.name}
                </span>
                <span className="block text-xs capitalize text-slate-500">
                  {user.role || "Student"}
                </span>
              </span>
            </div>
            <Button
              className="h-10 gap-2 rounded-xl px-3 text-slate-600 hover:bg-rose-50 hover:text-rose-700 sm:px-4"
              onClick={onLogout}
              type="button"
              variant="ghost"
            >
              <LogOut className="size-4" />
              <span className="hidden sm:inline">Sign out</span>
            </Button>
          </div>
        ) : (
          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              className="rounded-xl px-3 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 sm:px-4"
              to="/login"
            >
              Sign in
            </Link>
            <Link
              className="rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm shadow-indigo-200 transition hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
              to="/register"
            >
              Create account
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}

export default Navbar;
