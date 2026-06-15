import { useEffect } from "react";
import Card from "../components/Card";

interface Project {
  name: string;
  logo: string;
  logoAlt: string;
  year: string;
  services: string;
  description: string;
}

const projects: Project[] = [
  {
    name: "Catalina Marketing",
    logo: "/img/portfolio/catalina-logo.png",
    logoAlt: "Catalina Marketing logo",
    year: "2014",
    services: "Python web application development, data science",
    description:
      "Built data-driven web tooling and analytics for a large retail marketing platform, helping turn shopper data into targeted, measurable campaigns.",
  },
  {
    name: "SEER Analytics",
    logo: "/img/portfolio/seer-logo.jpg",
    logoAlt: "SEER Analytics logo",
    year: "2014 – 2015",
    services: "Geoinformatics, cartography",
    description:
      "Developed geospatial analysis and mapping capabilities, transforming location data into clear, interactive cartographic insight.",
  },
  {
    name: "Soltra",
    logo: "/img/portfolio/soltra-logo.png",
    logoAlt: "Soltra logo",
    year: "2014",
    services: "Web development, threat intelligence",
    description:
      "Contributed to a platform that uses STIX and TAXII to receive, process, and route cyber threat intelligence — a scalable STIX store with an interface that hides the underlying protocol complexity.",
  },
];

export default function Portfolio() {
  useEffect(() => {
    document.title = "Portfolio — Clever Crow Consulting LLC";
  }, []);

  return (
    <section
      aria-labelledby="portfolio-heading"
      className="mx-auto max-w-content px-4 py-16 sm:px-6 lg:px-8 lg:py-20"
    >
      <div className="max-w-3xl">
        <h1
          id="portfolio-heading"
          className="text-4xl font-extrabold tracking-tight text-ink-900 dark:text-white"
        >
          Portfolio
        </h1>
        <p className="mt-4 text-lg text-ink-700 dark:text-ink-200">
          A selection of projects where our data and engineering work made a
          measurable difference.
        </p>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <Card
            key={project.name}
            title={project.name}
            media={
              <div className="flex h-28 items-center justify-center rounded-xl bg-white p-4 ring-1 ring-ink-200 dark:ring-ink-700">
                <img
                  src={project.logo}
                  alt={project.logoAlt}
                  loading="lazy"
                  className="max-h-20 w-auto object-contain"
                />
              </div>
            }
          >
            <p>{project.description}</p>
            <dl className="mt-4 space-y-1 text-sm">
              <div className="flex gap-2">
                <dt className="font-semibold text-ink-900 dark:text-white">
                  Year:
                </dt>
                <dd className="text-ink-600 dark:text-ink-300">
                  {project.year}
                </dd>
              </div>
              <div className="flex gap-2">
                <dt className="font-semibold text-ink-900 dark:text-white">
                  Services:
                </dt>
                <dd className="text-ink-600 dark:text-ink-300">
                  {project.services}
                </dd>
              </div>
            </dl>
          </Card>
        ))}
      </div>
    </section>
  );
}
