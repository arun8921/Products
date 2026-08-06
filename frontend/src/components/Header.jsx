import { useState } from "react";
import { NavLink } from "react-router-dom";
import { useTheme } from "./context/ThemeContext";

const navLinks = [
  { to: "/", label: "Home", end: true },
  { to: "/products", label: "Products" },
  { to: "/categories", label: "Categories" },
];

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  const linkClasses = ({ isActive }) =>
    `text-sm font-medium transition ${
      isActive
        ? "text-blue-600"
        : "text-gray-700 dark:text-gray-300 hover:text-blue-600"
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white shadow-sm dark:bg-slate-900 dark:border-slate-700">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

        <NavLink
          to="/"
          className="text-xl font-bold text-gray-900 dark:text-white"
        >
          Shop<span className="text-blue-600">Ease</span>
        </NavLink>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={linkClasses}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <button
          onClick={toggleTheme}
          className="rounded-lg border border-gray-300 px-3 py-2 text-sm dark:border-gray-600"
        >
          {theme === "light" ? "🌙 Dark" : "☀️ Light"}
        </button>

      </div>
    </header>
  );
}