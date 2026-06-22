import { ArrowRight } from "lucide-react";
import Badge from "@/components/ui/Badge";

interface ServiceCardProps {
  icon: React.ReactNode;
  name: string;
  fullName: string;
  value: string;
  sectors: string[];
}

export default function ServiceCard({
  icon,
  name,
  fullName,
  value,
  sectors,
}: ServiceCardProps) {
  return (
    <div className="service-card group cursor-pointer">
      {/* Icon */}
      <div className="w-12 h-12 rounded-xl bg-surface-subtle flex items-center justify-center mb-5 group-hover:bg-emerald/10 transition-colors duration-300">
        <span className="text-text-secondary group-hover:text-emerald transition-colors duration-300">
          {icon}
        </span>
      </div>

      {/* Name */}
      <h3 className="font-display font-bold text-text-primary text-lg mb-1">
        {name}
      </h3>
      <p className="text-text-secondary text-sm mb-3">{fullName}</p>

      {/* Value proposition */}
      <p className="text-text-secondary text-sm leading-relaxed mb-5">
        {value}
      </p>

      {/* Sectors */}
      <div className="flex flex-wrap gap-1.5 mb-5">
        {sectors.map((sector) => (
          <Badge key={sector} variant="subtle">
            {sector}
          </Badge>
        ))}
      </div>

      {/* Link */}
      <a
        href="#contact"
        className="inline-flex items-center gap-2 text-emerald text-sm font-semibold group-hover:gap-3 transition-all duration-200"
      >
        En savoir plus
        <ArrowRight size={14} />
      </a>
    </div>
  );
}
