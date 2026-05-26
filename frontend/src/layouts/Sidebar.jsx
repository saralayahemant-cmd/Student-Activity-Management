import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Menu,
  X,
  Home,
  Calendar,
  Users,
  Trophy,
  BookOpen,
  Heart,
  MessageCircle,
  Award,
  LogOut,
} from "lucide-react";
import { useAuthStore } from "../context/store";

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const { user, logout } = useAuthStore();

  const menuItems = [
    { name: "Dashboard", href: "/dashboard", icon: Home },
    { name: "Events", href: "/events", icon: Calendar },
    { name: "My Activities", href: "/activities", icon: BookOpen },
    { name: "Teams", href: "/teams", icon: Users },
    { name: "Resource Booking", href: "/bookings", icon: Trophy },
    { name: "Leaderboard", href: "/leaderboard", icon: Trophy },
    { name: "Mood Check-in", href: "/mood", icon: Heart },
    { name: "Activity Feed", href: "/feed", icon: MessageCircle },
    { name: "Certificates", href: "/certificates", icon: Award },
  ];

  const isActive = (href) => location.pathname === href;

  return (
    <>
      {/* Mobile menu button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed left-4 top-4 z-50 rounded-lg bg-[var(--accent)] p-2 text-white transition-all duration-200 hover:bg-[var(--accent-hover)] md:hidden"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Sidebar */}
      <div
        className={`fixed left-0 top-0 z-40 h-screen w-64 bg-[var(--sidebar-bg)] p-4 text-white transition-transform duration-300 md:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="mt-8 md:mt-0">
          {/* Logo/Header */}
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-white">StuAct</h1>
            <p className="text-xs text-slate-400">Student Activity Manager</p>
          </div>

          {/* User Info */}
          {user && (
            <div className="mb-6 rounded-lg bg-[var(--sidebar-active)] p-3">
              <div className="flex items-center gap-3">
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="w-10 h-10 rounded-full"
                />
                <div className="text-sm">
                  <p className="font-semibold">{user.name}</p>
                  <p className="text-xs text-slate-400">{user.role}</p>
                </div>
              </div>
              <p className="mt-2 text-xs text-indigo-300">XP: {user.totalXP}</p>
            </div>
          )}

          {/* Menu Items */}
          <nav className="space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`flex items-center gap-3 rounded-lg px-4 py-3 transition-all duration-200 ${
                    isActive(item.href)
                      ? "border-l-4 border-[var(--accent)] bg-[var(--sidebar-active)] text-white"
                      : "text-slate-300 hover:bg-[var(--sidebar-active)]"
                  }`}
                  onClick={() => setIsOpen(false)}
                >
                  <Icon size={20} />
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </nav>

          {/* Logout */}
          <button
            onClick={() => {
              logout();
              window.location.href = "/login";
            }}
            className="mt-8 flex w-full items-center gap-3 rounded-lg px-4 py-3 text-slate-300 transition-all duration-200 hover:bg-red-500 hover:text-white"
          >
            <LogOut size={20} />
            <span>Logout</span>
          </button>
        </div>
      </div>

      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/50 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
}
