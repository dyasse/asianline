import Link from "next/link";

type BrandLogoProps = {
  compact?: boolean;
  className?: string;
};

export function BrandLogo({ compact = false, className = "" }: BrandLogoProps) {
  return (
    <Link
      href="/"
      aria-label="Asian Beauty Shop homepage"
      className={`brand-lockup ${compact ? "brand-lockup-compact" : ""} ${className}`.trim()}
    >
      <span className="brand-main-row">
        <span className="brand-wordmark serif">
          <span className="brand-a">A</span>sian
        </span>
        <span className="brand-flower" aria-hidden="true">
          <span className="brand-petal brand-petal-1" />
          <span className="brand-petal brand-petal-2" />
          <span className="brand-petal brand-petal-3" />
          <span className="brand-petal brand-petal-4" />
          <span className="brand-pearl" />
        </span>
      </span>
      <span className="brand-subline">
        <span className="brand-rule" />
        <span>Beauty Shop</span>
        <span className="brand-rule" />
      </span>
    </Link>
  );
}
