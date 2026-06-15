import { Link } from "react-router-dom";

const year = new Date().getFullYear();

const footerLinks = [
  { to: "/services", label: "Services" },
  { to: "/portfolio", label: "Portfolio" },
  { to: "/about", label: "About" },
];

export default function Footer() {
  return (
    <footer className="border-t border-ink-200 bg-ink-50 transition-theme duration-300 dark:border-ink-800 dark:bg-ink-900">
      <div className="mx-auto max-w-content px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <div className="flex items-center gap-3">
              <img
                src="/img/clevercrow-logo.png"
                alt=""
                width={36}
                height={36}
                className="h-9 w-9 dark:rounded-md dark:bg-white dark:p-0.5"
              />
              <span className="text-lg font-bold text-ink-900 dark:text-white">
                Clever Crow Consulting
              </span>
            </div>
            <p className="mt-3 max-w-sm text-sm text-ink-600 dark:text-ink-300">
              Data science, data engineering, and web development for teams that
              need work done right.
            </p>
          </div>

          <nav aria-label="Footer">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-ink-900 dark:text-white">
              Explore
            </h2>
            <ul className="mt-3 space-y-2">
              {footerLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-ink-600 transition-theme duration-200 hover:text-crow-700 dark:text-ink-300 dark:hover:text-crow-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wide text-ink-900 dark:text-white">
              Locations
            </h2>
            <address className="mt-3 space-y-1 text-sm not-italic text-ink-600 dark:text-ink-300">
              <p>Tampa, Florida</p>
              <p>Nokia, Finland</p>
              <p className="pt-2">
                <a
                  href="mailto:hello@clevercrowconsulting.com"
                  className="text-crow-700 underline-offset-2 hover:underline dark:text-crow-300"
                >
                  hello@clevercrowconsulting.com
                </a>
              </p>
            </address>
          </div>
        </div>

        <div className="mt-10 border-t border-ink-200 pt-6 dark:border-ink-800">
          <p className="text-sm text-ink-600 dark:text-ink-400">
            &copy; {year} Clever Crow Consulting LLC. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
