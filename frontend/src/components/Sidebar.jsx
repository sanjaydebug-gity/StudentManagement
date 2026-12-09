import {
  CircleHelp,
  LayoutDashboard,
  Settings2,
  ShieldCheck,
  Sparkles,
  UserRound,
  UsersRound,
  Info,
} from "lucide-react";
import { NavLink } from "react-router-dom";

const navigation = [
  { to: "/", label: "Overview", icon: LayoutDashboard, end: true },
  { to: "/students", label: "Students", icon: UsersRound },
  { to: "/ai", label: "AI assistant", icon: Sparkles },
  { to: "/profile", label: "My profile", icon: UserRound },
  { to: "/about", label: "About", icon: Info },
  { to: "/settings", label: "Settings", icon: Settings2 },
  { to: "/help", label: "Help & support", icon: CircleHelp },
];

function Sidebar() {
  return (
    <aside className="shrink-0 border-b border-slate-200 bg-white px-3 py-3 lg:min-h-[calc(100vh-72px)] lg:w-64 lg:border-b-0 lg:border-r lg:px-4 lg:py-7">
      <div className="mb-4 hidden px-3 lg:block">
        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-slate-400">
          Workspace
        </p>
        <p className="mt-1 text-sm text-slate-500">Your student community</p>
      </div>
      <nav
        aria-label="Main navigation"
        className="flex gap-1 overflow-x-auto lg:flex-col lg:overflow-visible"
      >
        {navigation.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            className={({ isActive }) =>
              `group flex shrink-0 items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                isActive
                  ? "bg-indigo-50 text-indigo-700"
                  : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
              }`
            }
            end={end}
            key={to}
            to={to}
          >
            <Icon className="size-[18px] shrink-0" />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>
      <div className="mt-8 hidden rounded-2xl border border-emerald-100 bg-emerald-50/70 p-4 lg:block">
        <div className="flex items-center gap-2 text-emerald-800">
          <ShieldCheck className="size-4" />
          <span className="text-xs font-semibold">Secure workspace</span>
        </div>
        <p className="mt-2 text-xs leading-5 text-emerald-700/80">
          Your account is protected with a private sign-in session.
        </p>
      </div>
    </aside>
  );
}

export default Sidebar;
