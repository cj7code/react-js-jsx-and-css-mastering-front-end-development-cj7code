import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/solid";

/**
 * Navbar component
 * Displays the portal title, navigation links, and dark mode toggle
 */
const Navbar = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation(); // Track current route for active link highlight

  // Apply/remove dark mode class to <html>
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  // Common link styles with underline hover and active effects
  const linkBase =
    "relative text-sm font-semibold px-3 py-2 transition-all duration-300";
  const linkText =
    "text-white/90 hover:text-white";
  const linkActive =
    "text-white after:w-full";
  const underline =
    "after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-white after:transition-all after:duration-300 hover:after:w-full";

  // Add color accent for hover based on theme
  const hoverAccent =
    "hover:after:bg-teal-300 dark:hover:after:bg-yellow-400";

  return (
    <header className="bg-teal-600 dark:bg-gray-900 shadow-md">
      <div className="max-w-7xl mx-auto py-4 px-6 flex items-center justify-between">
        {/* Portal title */}
        <h1 className="text-2xl font-bold text-white tracking-wide">
          Nursing Students Portal
        </h1>

        {/* Desktop nav links + dark mode toggle */}
        <div className="hidden sm:flex items-center space-x-6">
          <nav className="flex space-x-2">
            <Link
              to="/"
              className={`${linkBase} ${linkText} ${underline} ${hoverAccent} ${
                location.pathname === "/" ? linkActive : ""
              }`}
            >
              Home
            </Link>
            <Link
              to="/students"
              className={`${linkBase} ${linkText} ${underline} ${hoverAccent} ${
                location.pathname === "/students" ? linkActive : ""
              }`}
            >
              Students
            </Link>
            <Link
              to="/tasks"
              className={`${linkBase} ${linkText} ${underline} ${hoverAccent} ${
                location.pathname === "/tasks" ? linkActive : ""
              }`}
            >
              Tasks
            </Link>
          </nav>

          {/* Dark mode toggle button */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="ml-4 p-2 bg-white/20 hover:bg-white/30 rounded transition-colors"
            aria-label="Toggle dark mode"
          >
            {darkMode ? "☀️" : "🌙"}
          </button>
        </div>

        {/* Mobile menu button */}
        <div className="sm:hidden">
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="p-2 rounded bg-white/20 hover:bg-white/30 transition-colors"
          >
            {mobileOpen ? (
              <XMarkIcon className="w-6 h-6 text-white" />
            ) : (
              <Bars3Icon className="w-6 h-6 text-white" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="sm:hidden bg-teal-600 dark:bg-gray-900 px-4 pt-2 pb-4 space-y-2">
          <Link
            to="/"
            className={`block ${linkBase} ${linkText} ${underline} ${hoverAccent} ${
              location.pathname === "/" ? linkActive : ""
            }`}
            onClick={() => setMobileOpen(false)}
          >
            Home
          </Link>
          <Link
            to="/students"
            className={`block ${linkBase} ${linkText} ${underline} ${hoverAccent} ${
              location.pathname === "/students" ? linkActive : ""
            }`}
            onClick={() => setMobileOpen(false)}
          >
            Students
          </Link>
          <Link
            to="/tasks"
            className={`block ${linkBase} ${linkText} ${underline} ${hoverAccent} ${
              location.pathname === "/tasks" ? linkActive : ""
            }`}
            onClick={() => setMobileOpen(false)}
          >
            Tasks
          </Link>

          {/* Dark mode toggle button in mobile menu */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="flex items-center space-x-2 p-2 rounded hover:bg-white/20 transition-colors"
            aria-label="Toggle dark mode"
          >
            <span>{darkMode ? "☀️" : "🌙"}</span>
            <span className="text-white text-sm">Toggle Dark</span>
          </button>
        </div>
      )}
    </header>
  );
};

export default Navbar;
