
import "./GlassTooltip.scss";

function GlassTooltip({
  children,
  text = "Tooltip information",
  position = "top",
  className = "",
}) {
  return (
    <span className={`rose-tooltip rose-tooltip--${position} ${className}`}>
      {children}

      <span className="rose-tooltip__content" role="tooltip">
        {text}
      </span>
    </span>
  );
}

export default GlassTooltip;
