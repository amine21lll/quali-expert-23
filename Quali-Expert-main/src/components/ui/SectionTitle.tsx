interface SectionTitleProps {
  badge: string;
  title: string;
  subtitle?: string;
  centered?: boolean;
  dark?: boolean;
  goldBadge?: boolean;
}

export default function SectionTitle({
  badge,
  title,
  subtitle,
  centered = true,
  dark = false,
  goldBadge = false,
}: SectionTitleProps) {
  return (
    <div className={`${centered ? "text-center" : ""} max-w-3xl ${centered ? "mx-auto" : ""} mb-16`}>
      <span className={goldBadge ? "section-badge-gold" : "section-badge"}>
        {badge}
      </span>
      <h2 className={dark ? "section-title-white mb-5" : "section-title mb-5"}>
        {title}
      </h2>
      {subtitle && (
        <p className={`text-lg leading-body ${dark ? "text-gray-400" : "text-text-secondary"}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
