import { useEffect } from "react";
import Button from "../components/Button";
import Card from "../components/Card";

const skills = [
  {
    title: "Data Science",
    body: "Turning messy data into models, forecasts, and decisions you can act on.",
  },
  {
    title: "Data Engineering",
    body: "Reliable pipelines and storage that keep clean data flowing where it is needed.",
  },
  {
    title: "Web Development",
    body: "Fast, accessible web applications built on modern, maintainable foundations.",
  },
];

export default function Home() {
  useEffect(() => {
    document.title =
      "Clever Crow Consulting LLC — Data Science, Engineering & Web Development";
  }, []);

  return (
    <>
      {/* Hero */}
      <section
        aria-labelledby="hero-heading"
        className="bg-gradient-to-b from-crow-50 to-white transition-theme duration-300 dark:from-ink-900 dark:to-ink-950"
      >
        <div className="mx-auto flex max-w-content flex-col items-center px-4 py-20 text-center sm:px-6 lg:py-28">
          <img
            src="/img/clevercrow-logo.png"
            alt="Clever Crow Consulting logo"
            width={120}
            height={120}
            className="h-28 w-28 dark:rounded-2xl dark:bg-white dark:p-2"
          />
          <h1
            id="hero-heading"
            className="mt-8 max-w-3xl text-4xl font-extrabold tracking-tight text-ink-900 dark:text-white sm:text-5xl"
          >
            Clever Crow Consulting
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-ink-700 dark:text-ink-200">
            We help teams make sense of their data and ship software that lasts.
            From analysis and pipelines to the web apps on top, we build
            practical solutions end to end. Based in Tampa, Florida and
            Nokia, Finland.
          </p>
          <div className="mt-9">
            <Button to="/portfolio" size="lg">
              See our work
            </Button>
          </div>
        </div>
      </section>

      {/* Skills callout */}
      <section
        aria-labelledby="skills-heading"
        className="mx-auto max-w-content px-4 py-16 sm:px-6 lg:px-8 lg:py-20"
      >
        <div className="text-center">
          <h2
            id="skills-heading"
            className="text-3xl font-bold text-ink-900 dark:text-white"
          >
            What we do
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-ink-600 dark:text-ink-300">
            Three closely related disciplines, one team that handles all of
            them.
          </p>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {skills.map((skill) => (
            <Card key={skill.title} title={skill.title}>
              <p>{skill.body}</p>
            </Card>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Button to="/services" variant="outline">
            Explore our services
          </Button>
        </div>
      </section>
    </>
  );
}
