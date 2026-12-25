"use client";

import { ReactNode } from "react";

interface TagProps {
  children: ReactNode;
  variant?: "primary" | "secondary" | "success" | "warning" | "error" | "neutral";
  size?: "sm" | "md";
}

export default function Tag({ children, variant = "primary", size = "md" }: TagProps) {
  const sizes = {
    sm: "px-2 py-0.5 text-[10px]",
    md: "px-3 py-1 text-xs",
  };

  const variants: Record<string, string> = {
    primary: "bg-primary/10 text-primary border border-primary/20",
    secondary: "bg-secondary/10 text-secondary border border-secondary/20",
    success: "bg-success/10 text-success border border-success/20",
    warning: "bg-warning/10 text-warning border border-warning/20",
    error: "bg-error/10 text-error border border-error/20",
    neutral: "bg-neutral-light text-neutral-charcoal border border-neutral-gray/30",
  };

  return (
    <span className={`rounded-full font-medium ${sizes[size]} ${variants[variant]}`}>
      {children}
    </span>
  );
}
