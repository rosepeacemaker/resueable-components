
import "./GlassAvatar.scss";

function GlassAvatar({
  src,
  alt = "User avatar",
  name,
  size = "medium",
  fallback = "U",
  className = "",
}) {
  return (
    <div
      className={`rose-avatar rose-avatar--${size} ${className}`}
      title={name || alt}
    >
      {src ? (
        <img src={src} alt={alt} />
      ) : (
        <span className="rose-avatar__fallback">
          {name ? name.charAt(0).toUpperCase() : fallback}
        </span>
      )}
    </div>
  );
}

export default GlassAvatar;
