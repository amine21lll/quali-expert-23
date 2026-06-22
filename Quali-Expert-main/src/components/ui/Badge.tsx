import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "emerald" | "gold" | "navy" | "subtle";
  className?: string;
}

export default function Badge({ children, variant = "emerald", className }: BadgeProps) {
  const variants = {
    emerald: "bg-emerald/10 text-emerald border-emerald/20",
    gold: "bg-gold/10 text-gold border-gold/30",
    navy: "bg-navy/10 text-navy border-navy/20",
    subtle: "bg-surface-subtle text-text-secondary border-gray-200",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-pill border",
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
