import { Link, useLocation } from "react-router-dom";
import {
  Home,
  Calendar,
  BookOpen,
  Users,
  LayoutGrid,
  Trophy,
  Heart,
  MessageCircle,
  Award,
  LogOut,
  Leaf,
  Settings,
} from "lucide-react";
import { useAuthStore } from "../../context/store";

const items = [
  { name: "Dashboard", href: "/dashboard", icon: Home },
  { name: "Events", href: "/events", icon: Calendar },
  { name: "My Activities", href: "/activities", icon: BookOpen },
  { name: "Teams", href: "/teams", icon: Users },
  { name: "Bookings", href: "/bookings", icon: LayoutGrid },
  { name: "Leaderboard", href: "/leaderboard", icon: Trophy },
  { name: "Mood", href: "/mood", icon: Heart },
  { name: "Feed", href: "/feed", icon: MessageCircle },
  { name: "Certificates", href: "/certificates", icon: Award },
];

const adminItems = [
  { name: "Admin Dashboard", href: "/admin", icon: Settings },
];

export default function Sidebar({ onNavigate }) {
  const { user, logout } = useAuthStore();
  const location = useLocation();

  return (
    <aside className="flex h-full w-[64px] md:w-[64px] lg:w-[240px] flex-col bg-nature-bg border-r border-nature-border transition-all duration-200">
      {/* Logo area */}
      <div className="flex flex-col items-center lg:items-start gap-1 px-2 lg:px-6 pt-6 pb-4">
        <div className="flex items-center gap-2">
          <Leaf size={24} className="text-nature-primary" />
          <span className="font-heading font-800 text-2xl tracking-tight hidden lg:block text-nature-primary">
            StuAct
          </span>
        </div>
        <span className="text-xs text-nature-text-secondary font-semibold hidden lg:block">
          Student Activity Planner
        </span>
      </div>

      {/* User card */}
      <div className="flex flex-col items-center lg:items-start gap-2 px-2 lg:px-4 py-4 bg-nature-surface-alt rounded-lg mx-2 lg:mx-4 mb-6 transition-all duration-200">
        <div className="flex items-center justify-center w-full lg:justify-start lg:gap-3">
          {user?.avatar ? (
            <img
              src={user.avatar}
              alt={user.name}
              className="h-10 w-10 lg:h-12 lg:w-12 rounded-full border-2 border-nature-primary bg-nature-bg object-cover"
            />
          ) : (
            <div className="h-10 w-10 lg:h-12 lg:w-12 rounded-full border-2 border-nature-primary bg-nature-primary flex items-center justify-center text-sm lg:text-lg font-bold text-white">
              {user?.name
                ? user.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")
                    .slice(0, 2)
                    .toUpperCase()
                : "ST"}
            </div>
          )}
          <div className="hidden lg:flex lg:flex-col">
            <span className="font-heading font-800 text-base text-nature-text truncate max-w-[120px]">
              {user?.name || "Student"}
            </span>
            <span className="text-xs bg-nature-primary text-white px-2 py-0.5 rounded-full uppercase font-semibold inline-block w-fit mt-1">
              {user?.role || "student"}
            </span>
          </div>
        </div>
        <div className="hidden lg:flex w-full mt-2">
          <span className="bg-nature-warning text-nature-warm text-xs font-semibold px-2 py-1 rounded-md w-full text-center">
            {user?.totalXP || 0} XP
          </span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 flex flex-col gap-1 px-2">
        {items.map((item) => {
          const Icon = item.icon;
          const active = location.pathname === item.href;
          return (
            <Link
              key={item.name}
              to={item.href}
              onClick={onNavigate}
              className={`group relative flex items-center justify-center lg:justify-start gap-3 rounded-md px-2 lg:px-4 py-2.5 font-semibold text-sm transition-all duration-200 cursor-pointer
                ${
                  active
                    ? "border-l-4 border-nature-primary bg-nature-surface-alt text-nature-primary"
                    : "border-l-4 border-transparent text-nature-text-secondary hover:bg-nature-surface-alt hover:text-nature-text"
                }
              `}
              title={item.name}
            >
              <Icon className="w-5 h-5 flex-shrink-0" />
              <span className="hidden lg:inline-block transition-all duration-200 whitespace-nowrap">
                {item.name}
              </span>
            </Link>
          );
        })}

        {/* Admin Section */}
        {user && ["admin", "organizer"].includes(user.role) && (
          <>
            <div className="border-t border-nature-border my-2"></div>
            {adminItems.map((item) => {
              const Icon = item.icon;
              const active = location.pathname === item.href;
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  onClick={onNavigate}
                  className={`group relative flex items-center justify-center lg:justify-start gap-3 rounded-md px-2 lg:px-4 py-2.5 font-semibold text-sm transition-all duration-200 cursor-pointer
                    ${
                      active
                        ? "border-l-4 border-nature-primary bg-nature-surface-alt text-nature-primary"
                        : "border-l-4 border-transparent text-nature-text-secondary hover:bg-nature-surface-alt hover:text-nature-text"
                    }
                  `}
                  title={item.name}
                >
                  <Icon className="w-5 h-5 flex-shrink-0" />
                  <span className="hidden lg:inline-block transition-all duration-200 whitespace-nowrap">
                    {item.name}
                  </span>
                </Link>
              );
            })}
          </>
        )}
      </nav>

      {/* Logout at bottom */}
      <div className="mt-auto px-2 pb-6">
        <button
          onClick={() => {
            logout();
            window.location.href = "/login";
          }}
          className="flex items-center justify-center lg:justify-start gap-3 w-full px-2 lg:px-4 py-2.5 rounded-md font-semibold text-nature-error hover:bg-red-50 hover:text-nature-error transition-all duration-200 border-l-4 border-transparent"
          title="Logout"
        >
          <LogOut className="w-5 h-5 flex-shrink-0" />
          <span className="hidden lg:inline-block whitespace-nowrap">
            Logout
          </span>
        </button>
      </div>
    </aside>
  );
}
