import type { ComponentProps } from "react";
import styles from "./pixel-button.module.css";

export type Tone = "ink" | "cream";
type LinkProps = { href: string; tone?: Tone } & ComponentProps<"a">;
type ButtonProps = { href?: undefined; tone?: Tone } & ComponentProps<"button">;

/** A chunky button. It renders a link when given an href. */
export function PixelButton({ tone = "ink", className = "", ...props }: LinkProps | ButtonProps) {
  const shared = { className: `${styles.button} ${className}`, "data-tone": tone };
  if (props.href !== undefined) return <a {...props} {...shared} />;
  return <button type="button" {...props} {...shared} />;
}
