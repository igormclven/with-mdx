"use client";

import type { ButtonHTMLAttributes } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost";
};

const variants = {
  primary: "button-primary",
  secondary: "button-secondary",
  ghost: "button-ghost",
};

export function Button({
  variant = "primary",
  className = "",
  type = "button",
  ...props
}: ButtonProps) {
  const safeVariant = variant === "secondary" || variant === "ghost" ? variant : "primary";
  const safeType = type === "submit" || type === "reset" ? type : "button";
  return (
    <button type={safeType} className={`${variants[safeVariant]} ${className}`.trim()} {...props} />
  );
}
