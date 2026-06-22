import { cn } from "@/lib/utils";
import { ArrowRight } from "lucide-react";

interface ButtonProps {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost" | "white";
  href?: string;
  onClick?: () => void;
  className?: string;
  type?: "button" | "submit";
  disabled?: boolean;
  showArrow?: boolean;
  ariaLabel?: string;
}

export default function Button({
  children,
  variant = "primary",
  href,
  onClick,
  className,
  type = "button",
  disabled = false,
  showArrow = false,
  ariaLabel,
}: ButtonProps) {
  const variantClasses = {
    primary: "btn-primary",
    secondary: "btn-secondary",
    ghost: "btn-ghost",
    white: "btn-white",
  };

  const content = (
    <>
      {children}
      {showArrow && <ArrowRight size={18} />}
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        className={cn(variantClasses[variant], className)}
        aria-label={ariaLabel}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={cn(variantClasses[variant], className)}
      aria-label={ariaLabel}
    >
      {content}
    </button>
  );
}
