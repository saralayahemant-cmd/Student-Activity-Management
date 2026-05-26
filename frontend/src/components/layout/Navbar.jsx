import { Bell, ChevronRight, Moon, Search, Sun, Leaf } from "lucide-react";

export default function Navbar({ title, onMenu, darkMode, toggleDarkMode }) {
  return (
    <header
      className="sticky top-0 z-30 bg-white shadow-soft flex items-center justify-between gap-4 px-4 py-4 border-b border-nature-border transition-all duration-200"
      style={{ borderTop: "3px solid #15803D" }}
    >
      <div className="flex items-center gap-3">
        <button
          onClick={onMenu}
          className="md:hidden flex items-center justify-center rounded-lg p-2 hover:bg-nature-bg transition-all duration-200"
          aria-label="Open navigation"
        >
          <ChevronRight size={20} className="text-nature-primary" />
        </button>
        <div>
          <nav className="text-xs text-nature-text-secondary mb-1">
            Home <span className="mx-1">/</span>{" "}
            <span className="text-nature-text font-semibold">{title}</span>
          </nav>
          <h1 className="text-[28px] font-heading font-800 text-nature-text leading-tight">
            {title}
          </h1>
        </div>
      </div>
      <div className="hidden md:flex flex-1 items-center justify-end gap-3">
        <label className="relative w-full max-w-xs">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-nature-text-secondary"
          />
          <input className="input pl-10" placeholder="Search..." />
        </label>
        <button
          className="flex items-center justify-center rounded-lg p-2 hover:bg-nature-surface-alt transition-all duration-200"
          aria-label="Notifications"
        >
          <Bell size={20} className="text-nature-primary" />
        </button>
        <button
          className="flex items-center justify-center rounded-lg p-2 hover:bg-nature-surface-alt transition-all duration-200"
          onClick={toggleDarkMode}
          aria-label="Toggle theme"
        >
          {darkMode ? (
            <Sun size={20} className="text-nature-warning" />
          ) : (
            <Moon size={20} className="text-nature-primary" />
          )}
        </button>
      </div>
    </header>
  );
}
