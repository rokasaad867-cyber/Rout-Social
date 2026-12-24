import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import {
  Home,
  UserRound,
  Settings,
  LogOut,
  Sparkles,
  Plus,
  MessageCircle,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import Avatar from "./Avatar";
const links = [
  { to: "/", label: "Home feed", icon: Home },
  { to: "/profile", label: "My profile", icon: UserRound },
  { to: "/settings", label: "Settings", icon: Settings },
];
function Logo() {
  return (
    <Link
      to="/"
      className="flex items-center gap-3 font-display text-xl font-extrabold tracking-tight text-[#2b1845]"
    >
      <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#6935ad] text-white shadow-lg shadow-purple-200">
        <MessageCircle size={22} fill="currentColor" strokeWidth={1.5} />
      </span>
      <span>
        social<span className="text-[#7944ba]">connect.</span>
      </span>
    </Link>
  );
}
export default function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const leave = () => {
    logout();
    navigate("/login");
  };
  return (
    <div className="min-h-screen pb-20 md:pb-0">
      <header className="sticky top-0 z-30 border-b border-[#eee8f4] bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
          <Logo />
          <div className="hidden items-center gap-2 text-sm text-[#887b99] sm:flex">
            <Sparkles size={16} className="text-[#9a75ce]" /> A little space for
            your big moments
          </div>
          <Link
            to="/profile"
            className="flex items-center gap-2 rounded-full p-1 pr-3 hover:bg-[#f7f3fc]"
          >
            <Avatar user={user} size="sm" />
            <span className="hidden max-w-32 truncate text-sm font-bold sm:inline">
              {user?.name || "My profile"}
            </span>
          </Link>
        </div>
      </header>
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-7 px-4 py-7 sm:px-6 lg:grid-cols-[230px_minmax(0,650px)_260px] lg:gap-8">
        <aside className="hidden lg:block">
          <div className="sticky top-25 space-y-5">
            <nav className="card p-3" aria-label="Main navigation">
              {links.map(({ to, label, icon: Icon }) => (
                <NavLink
                  key={to}
                  to={to}
                  end={to === "/"}
                  className={({ isActive }) =>
                    `mb-1 flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-bold ${isActive ? "bg-[#eee6fa] text-[#6534a7]" : "text-[#6c607b] hover:bg-[#f8f5fc]"}`
                  }
                >
                  <Icon size={19} />
                  {label}
                </NavLink>
              ))}
              <button
                onClick={leave}
                className="flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left text-sm font-bold text-[#6c607b] hover:bg-[#f8f5fc]"
              >
                <LogOut size={19} />
                Log out
              </button>
            </nav>
            <p className="px-4 text-xs leading-5 text-[#aaa1b5]">
              Made for meaningful connections.
              <br />© 2026 Social Connect
            </p>
          </div>
        </aside>
        <main className="min-w-0">
          <Outlet />
        </main>
        <aside className="hidden lg:block">
          <div className="sticky top-25 space-y-5">
            <div className="card overflow-hidden">
              <div className="h-18 bg-gradient-to-r from-[#d6c1f2] via-[#a885dc] to-[#6f43ad]" />
              <div className="px-5 pb-5">
                <div className="-mt-6 mb-2">
                  <Avatar user={user} />
                </div>
                <h3 className="font-display text-lg font-bold">{user?.name}</h3>
                <p className="text-sm text-[#8c7e9e]">
                  @{user?.username || "member"}
                </p>
                <Link
                  to="/profile"
                  className="mt-4 block rounded-xl border border-[#e9dff5] py-2 text-center text-sm font-bold text-[#6935ad] hover:bg-[#f7f2fd]"
                >
                  View profile
                </Link>
              </div>
            </div>
            <div className="rounded-[22px] bg-[#3c2068] p-6 text-white shadow-lg shadow-purple-200/50">
              <Sparkles className="mb-4 text-[#d7bbfa]" size={23} />
              <h3 className="font-display text-xl font-bold">
                Your story matters.
              </h3>
              <p className="mt-2 text-sm leading-6 text-[#d9cbe9]">
                Share a thought, celebrate a moment, or start a conversation
                today.
              </p>
              <Link
                to="/?compose=1"
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2 text-sm font-bold text-[#57308e]"
              >
                <Plus size={16} /> Create a post
              </Link>
            </div>
          </div>
        </aside>
      </div>
      <nav
        className="fixed inset-x-0 bottom-0 z-40 flex justify-around border-t border-[#eee7f4] bg-white/95 px-2 py-2 backdrop-blur lg:hidden"
        aria-label="Mobile navigation"
      >
        {links.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === "/"}
            className={({ isActive }) =>
              `flex min-w-20 flex-col items-center gap-1 rounded-xl px-3 py-1 text-[11px] font-bold ${isActive ? "text-[#6935ad]" : "text-[#8d819c]"}`
            }
          >
            <Icon size={20} />
            {label.replace(" feed", "")}
          </NavLink>
        ))}
        <button
          onClick={leave}
          className="flex min-w-20 flex-col items-center gap-1 px-3 py-1 text-[11px] font-bold text-[#8d819c]"
        >
          <LogOut size={20} />
          Log out
        </button>
      </nav>
    </div>
  );
}
