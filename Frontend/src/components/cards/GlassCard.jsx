import "./GlassCard.scss";

function GlassCard({
  children,
  title,
  description,
  variant = "default",
  padding = "medium",
  hover = true,
  className = "",
  ...rest
}) {
  const cardClasses = [
    "rose-card",
    variant,
    padding,
    hover ? "hover-enabled" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={cardClasses} {...rest}>
      {title && <h3 className="rose-card-title">{title}</h3>}

      {description && (
        <p className="rose-card-description">{description}</p>
      )}

      {children && (
        <div className="rose-card-content">
          {children}
        </div>
      )}
    </div>
  );
}

export default GlassCard;