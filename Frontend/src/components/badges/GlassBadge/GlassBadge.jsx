
import "./GlassBadge.scss";

function GlassBadge({
  children,
  variant = "default",
  size = "medium",
  dot = false,
  className = "",
  ...rest
}) {
  return (
    <span
      className={`rose-badge ${variant} ${size} ${className}`}
      {...rest}
    >
      {dot && <span className="rose-badge-dot" />}
      {children}
    </span>
  );
}

export default GlassBadge;
