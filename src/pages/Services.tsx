import { useEffect } from "react";
import Button from "../components/Button";
import Card from "../components/Card";

const services = [
  {
    title: "Data Science & Analytics",
    body: "Exploratory analysis, statistical modeling, and machine learning that answer real business questions. We focus on results you can interpret and trust, not black boxes.",
    points: [
      "Predictive modeling and forecasting",
      "Experiment design and A/B analysis",
      "Dashboards and decision support",
    ],
  },
  {
    title: "Data Engineering",
    body: "The plumbing that makes analytics possible. We design and build pipelines, warehouses, and integrations that keep clean, current data flowing reliably.",
    points: [
      "ETL / ELT pipeline design",
      "Data warehouse and lake architecture",
      "Third-party and API integrations",
    ],
  },
  {
    title: "Web Development",
    body: "Modern, accessible web applications built with maintainable tooling. We ship fast front ends and dependable back ends, with performance and accessibility built in.",
    points: [
      "React and TypeScript applications",
      "APIs and back-end services",
      "Accessibility and performance audits",
    ],
  },
  {
    title: "Advisory & Architecture",
    body: "Sometimes you need a second set of experienced eyes before committing to a direction. We review architectures, weigh trade-offs, and help teams avoid expensive rework.",
    points: [
      "Technical strategy and roadmaps",
      "Architecture and code review",
      "Hands-on team mentoring",
    ],
  },
];

export default function Services() {
  useEffect(() => {
    document.title = "Services — Clever Crow Consulting LLC";
  }, []);

  return (
    <section
      aria-labelledby="services-heading"
      className="mx-auto max-w-content px-4 py-16 sm:px-6 lg:px-8 lg:py-20"
    >
      <div className="max-w-3xl">
        <h1
          id="services-heading"
          className="text-4xl font-extrabold tracking-tight text-ink-900 dark:text-white"
        >
          Services
        </h1>
        <p className="mt-4 text-lg text-ink-700 dark:text-ink-200">
          We work across the full data and software lifecycle. Engage us for a
          single project or as an ongoing partner.
        </p>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {services.map((service) => (
          <Card key={service.title} title={service.title}>
            <p>{service.body}</p>
            <ul className="mt-4 space-y-2">
              {service.points.map((point) => (
                <li key={point} className="flex items-start gap-2">
                  <svg
                    className="mt-1 h-4 w-4 flex-shrink-0 text-crow-600 dark:text-crow-400"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.7 5.3a1 1 0 0 1 0 1.4l-8 8a1 1 0 0 1-1.4 0l-4-4a1 1 0 1 1 1.4-1.4L8 12.6l7.3-7.3a1 1 0 0 1 1.4 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </Card>
        ))}
      </div>

      <div className="mt-14 rounded-2xl bg-crow-600 px-6 py-10 text-center dark:bg-crow-700">
        <h2 className="text-2xl font-bold text-white">
          Not sure where to start?
        </h2>
        <p className="mx-auto mt-2 max-w-xl text-crow-50">
          Tell us about your problem and we will point you toward the right
          approach, even if it is not us.
        </p>
        <div className="mt-6">
          <Button
            to="/contact"
            variant="outline"
            className="border-white text-white hover:bg-white hover:text-crow-700 dark:border-white dark:text-white dark:hover:bg-white dark:hover:text-crow-700"
          >
            Get in touch
          </Button>
        </div>
      </div>
    </section>
  );
}
