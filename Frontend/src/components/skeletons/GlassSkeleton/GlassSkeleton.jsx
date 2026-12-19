
import "./GlassSkeleton.scss";

function GlassSkeleton({
  variant = "text",
  width,
  height,
  count = 1,
  animated = true,
  className = "",
}) {
  return (
    <div className={`rose-skeleton-group ${className}`}>
      {Array.from({ length: count }, (_, index) => (
        <span
          key={index}
          className={`rose-skeleton rose-skeleton--${variant} ${
            animated ? "is-animated" : ""
          }`}
          style={{ width, height }}
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

export default GlassSkeleton;


