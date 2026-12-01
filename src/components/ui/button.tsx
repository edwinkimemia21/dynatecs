import * as React from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "brand" | "outline" | "ghost";
  size?: "sm" | "default" | "lg" | "icon";
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "default", ...props }, ref) => {
    const base = "inline-flex items-center justify-center rounded-lg font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50";
    const variants: Record<string, string> = {
      default: "bg-slate-900 text-white hover:bg-slate-800 shadow-sm",
      brand: "bg-brand text-white hover:brightness-110 shadow-sm shadow-brand/25",
      outline: "border border-slate-300 bg-white hover:bg-slate-50 text-steel",
      ghost: "hover:bg-slate-100 text-steel",
    };
    const sizes: Record<string, string> = {
      default: "px-5 py-2.5 text-sm",
      sm: "px-3 py-1.5 text-xs",
      lg: "px-8 py-4 text-base",
      icon: "h-9 w-9 p-0",
    };
    return (
      <button ref={ref} className={cn(base, variants[variant], sizes[size], className)} {...props} />
    );
  }
);
Button.displayName = "Button";
export { Button };
