import { useEffect, useState } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";

const links = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/portfolio", label: "Portfolio" },
  { to: "/about", label: "About" },
];

function linkClasses(isActive: boolean): string {
  return [
    "rounded-md px-3 py-2 text-sm font-medium transition-theme duration-200",
    isActive
      ? "text-crow-700 dark:text-crow-300"
      : "text-ink-700 hover:text-crow-700 dark:text-ink-200 dark:hover:text-crow-300",
  ].join(" ");
}

export default function Navigation() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  // Close the mobile menu whenever the route changes.
  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  // Close the mobile menu on Escape for keyboard users.
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-ink-200 bg-white/90 backdrop-blur transition-theme duration-300 dark:border-ink-800 dark:bg-ink-950/90">
      <nav
        aria-label="Primary"
        className="mx-auto flex max-w-content items-center justify-between px-4 py-3 sm:px-6 lg:px-8"
      >
        <Link
          to="/"
          className="flex items-center gap-3 rounded-md"
          aria-label="Clever Crow Consulting — home"
        >
          <img
            src="/img/clevercrow-logo.png"
            alt=""
            width={40}
            height={40}
            className="h-10 w-10 dark:rounded-md dark:bg-white dark:p-0.5"
          />
          <span className="text-base font-bold text-ink-900 dark:text-white sm:text-lg">
            Clever Crow Consulting
          </span>
        </Link>

        {/* Desktop links */}
        <div className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              className={({ isActive }) => linkClasses(isActive)}
            >
              {link.label}
            </NavLink>
          ))}
          <span className="ml-2">
            <ThemeToggle />
          </span>
        </div>

        {/* Mobile controls */}
        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-ink-200 text-ink-700 transition-theme duration-200 hover:bg-ink-100 dark:border-ink-700 dark:text-ink-200 dark:hover:bg-ink-800"
          >
            {open ? (
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            ) : (
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M3 6h18M3 12h18M3 18h18" />
              </svg>
            )}
          </button>
        </div>
      </nav>

      {/* Mobile menu panel */}
      {open && (
        <div
          id="mobile-menu"
          className="border-t border-ink-200 bg-white px-4 pb-4 pt-2 md:hidden dark:border-ink-800 dark:bg-ink-950"
        >
          <ul className="flex flex-col gap-1">
            {links.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  end={link.to === "/"}
                  className={({ isActive }) =>
                    "block rounded-md px-3 py-3 text-base font-medium transition-theme duration-200 " +
                    (isActive
                      ? "bg-crow-50 text-crow-700 dark:bg-ink-800 dark:text-crow-300"
                      : "text-ink-700 hover:bg-ink-100 dark:text-ink-200 dark:hover:bg-ink-800")
                  }
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
