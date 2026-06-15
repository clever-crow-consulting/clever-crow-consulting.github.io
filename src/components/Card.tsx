import type { ReactNode } from "react";

interface CardProps {
  /** Optional heading rendered as an <h3> at the top of the card. */
  title?: string;
  children: ReactNode;
  /** Optional element shown above the title (icon, image, badge). */
  media?: ReactNode;
  className?: string;
  /** Render the card as an <article> for self-contained content. Default true. */
  asArticle?: boolean;
}

export default function Card({
  title,
  children,
  media,
  className = "",
  asArticle = true,
}: CardProps) {
  const Wrapper = asArticle ? "article" : "div";
  return (
    <Wrapper
      className={
        "flex h-full flex-col rounded-2xl border border-ink-200 bg-white p-6 " +
        "shadow-sm transition-theme duration-300 hover:shadow-md " +
        "dark:border-ink-700 dark:bg-ink-900 " +
        className
      }
    >
      {media && <div className="mb-4">{media}</div>}
      {title && (
        <h3 className="mb-2 text-xl font-bold text-ink-900 dark:text-white">
          {title}
        </h3>
      )}
      <div className="flex-1 text-ink-700 dark:text-ink-200">{children}</div>
    </Wrapper>
  );
}
