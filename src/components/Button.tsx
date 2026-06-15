import { Link } from "react-router-dom";
import type { ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "outline";
type Size = "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-lg font-semibold " +
  "transition-theme duration-200 disabled:cursor-not-allowed disabled:opacity-60";

const sizes: Record<Size, string> = {
  md: "px-5 py-2.5 text-sm",
  lg: "px-7 py-3.5 text-base",
};

const variants: Record<Variant, string> = {
  primary:
    "bg-crow-600 text-white hover:bg-crow-700 active:bg-crow-800 " +
    "dark:bg-crow-500 dark:hover:bg-crow-400 dark:text-ink-950 dark:hover:text-ink-950",
  outline:
    "border-2 border-crow-600 text-crow-700 hover:bg-crow-600 hover:text-white " +
    "dark:border-crow-400 dark:text-crow-300 dark:hover:bg-crow-400 dark:hover:text-ink-950",
};

interface CommonProps {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
  className?: string;
}

interface ButtonAsButton
  extends CommonProps,
    Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children"> {
  to?: undefined;
}

interface ButtonAsLink extends CommonProps {
  /** Internal route. When set, renders a react-router Link. */
  to: string;
}

type ButtonProps = ButtonAsButton | ButtonAsLink;

export default function Button(props: ButtonProps) {
  const { variant = "primary", size = "md", children, className = "" } = props;
  const classes = `${base} ${sizes[size]} ${variants[variant]} ${className}`.trim();

  if (props.to) {
    return (
      <Link to={props.to} className={classes}>
        {children}
      </Link>
    );
  }

  // Strip link-only props so they are not forwarded to <button>.
  const { variant: _v, size: _s, children: _c, className: _cn, to: _to, ...rest } =
    props as ButtonAsButton;
  return (
    <button className={classes} {...rest}>
      {children}
    </button>
  );
}
