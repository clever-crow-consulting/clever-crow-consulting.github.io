import { useEffect } from "react";
import Button from "../components/Button";

export default function NotFound() {
  useEffect(() => {
    document.title = "Page not found — Clever Crow Consulting LLC";
  }, []);

  return (
    <section
      aria-labelledby="notfound-heading"
      className="mx-auto flex max-w-content flex-col items-center px-4 py-24 text-center sm:px-6 lg:px-8"
    >
      <p className="text-sm font-semibold uppercase tracking-wide text-crow-700 dark:text-crow-300">
        404
      </p>
      <h1
        id="notfound-heading"
        className="mt-2 text-4xl font-extrabold tracking-tight text-ink-900 dark:text-white"
      >
        Page not found
      </h1>
      <p className="mt-4 max-w-md text-ink-700 dark:text-ink-200">
        The page you were looking for does not exist or may have moved.
      </p>
      <div className="mt-8">
        <Button to="/">Back to home</Button>
      </div>
    </section>
  );
}
