import { useEffect } from "react";

const values = [
  {
    title: "Practical over fashionable",
    body: "We reach for the simplest tool that solves the problem and ages well, not the newest thing on the conference circuit.",
  },
  {
    title: "Clear communication",
    body: "We explain trade-offs in plain language so you can make informed decisions about your own systems.",
  },
  {
    title: "Built to last",
    body: "We have rebuilt enough systems to know what breaks at scale. We design with the next five years in mind, not just the next sprint.",
  },
];

export default function About() {
  useEffect(() => {
    document.title = "About — Clever Crow Consulting LLC";
  }, []);

  return (
    <section
      aria-labelledby="about-heading"
      className="mx-auto max-w-content px-4 py-16 sm:px-6 lg:px-8 lg:py-20"
    >
      <div className="max-w-3xl">
        <h1
          id="about-heading"
          className="text-4xl font-extrabold tracking-tight text-ink-900 dark:text-white"
        >
          About us
        </h1>
        <p className="mt-6 text-lg text-ink-700 dark:text-ink-200">
          Clever Crow Consulting is a small, senior team working at the
          intersection of data and software. We have spent years building
          analytics, data pipelines, and web applications for organizations that
          depend on getting the details right.
        </p>
        <p className="mt-4 text-lg text-ink-700 dark:text-ink-200">
          We work across two time zones — Tampa, Florida and Nokia, Finland —
          which lets us cover more of the day and bring a genuinely
          international perspective to our work. We take on a deliberately small
          number of engagements so each client gets real attention.
        </p>
        <p className="mt-4 text-lg text-ink-700 dark:text-ink-200">
          The crow in our name is no accident. Crows are resourceful,
          relentlessly curious, and good at using whatever tools the moment
          requires. That is exactly how we like to work.
        </p>
      </div>

      <div className="mt-14">
        <h2 className="text-2xl font-bold text-ink-900 dark:text-white">
          How we work
        </h2>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {values.map((value) => (
            <article
              key={value.title}
              className="rounded-2xl border border-ink-200 bg-white p-6 transition-theme duration-300 dark:border-ink-700 dark:bg-ink-900"
            >
              <h3 className="text-lg font-bold text-ink-900 dark:text-white">
                {value.title}
              </h3>
              <p className="mt-2 text-ink-700 dark:text-ink-200">
                {value.body}
              </p>
            </article>
          ))}
        </div>
      </div>

    </section>
  );
}
