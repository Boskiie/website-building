interface FeatureIconProps {
  children: React.ReactNode;
  ringColor?: string;
  className?: string;
}

export default function FeatureIcon({
  children,
  ringColor,
  className = "",
}: FeatureIconProps) {
  return (
    <div
      className={`feature-icon flex-shrink-0 ${className}`}
      style={ringColor ? { ["--ring-color" as string]: ringColor } : undefined}
    >
      {children}
    </div>
  );
}
