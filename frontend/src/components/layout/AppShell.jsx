import { useMemo, useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

const titleMap = {
  "/dashboard": "Overview",
  "/events": "Events",
  "/activities": "My Activities",
  "/teams": "Teams",
  "/bookings": "Resource Booking",
  "/leaderboard": "Leaderboard",
  "/mood": "Mood Check-in",
  "/feed": "Activity Feed",
  "/certificates": "Certificates",
};

export default function AppShell({ children }) {
  const [open, setOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(
    () => localStorage.getItem("theme") === "dark",
  );
  const location = useLocation();
  const pageTitle = useMemo(
    () => titleMap[location.pathname] || "Workspace",
    [location.pathname],
  );

  const toggleDarkMode = () => {
    const next = !darkMode;
    setDarkMode(next);
    localStorage.setItem("theme", next ? "dark" : "light");
    document.documentElement.classList.toggle("dark", next);
  };

  return (
    <div className="min-h-screen bg-[var(--surface-2)] w-full overflow-x-hidden relative">
      <div className="flex min-h-screen w-full relative z-10">
        {/* Sidebar */}
        <div className="hidden md:flex flex-shrink-0">
          <Sidebar />
        </div>
        {/* Main content */}
        <div className="flex-1 flex flex-col min-w-0">
          <Navbar
            title={pageTitle}
            onMenu={() => setOpen(true)}
            darkMode={darkMode}
            toggleDarkMode={toggleDarkMode}
          />
          <main
            className="flex-1 px-4 py-6 md:px-8 md:py-8 transition-all duration-200"
          >
            {children}
          </main>
        </div>
      </div>

      {/* Mobile sidebar overlay */}
      {open ? (
        <div
          className="fixed inset-0 z-50 bg-black/60 flex md:hidden transition-opacity duration-200"
          onClick={() => setOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="h-full transform transition-transform duration-200"
          >
            <Sidebar onNavigate={() => setOpen(false)} />
          </div>
        </div>
      ) : null}
    </div>
  );
}
