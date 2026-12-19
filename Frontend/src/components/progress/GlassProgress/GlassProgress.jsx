
import "./GlassProgress.scss";

function GlassProgress({
  value = 50,
  max = 100,
  label,
  showValue = true,
  size = "medium",
  color = "#7155A8",
  className = "",
}) {
  const percentage = Math.min(
    100,
    Math.max(0, (value / max) * 100)
  );

  return (
    <div className={`rose-progress rose-progress--${size} ${className}`}>
      {(label || showValue) && (
        <div className="rose-progress__header">
          {label && <span>{label}</span>}
          {showValue && <span>{Math.round(percentage)}%</span>}
        </div>
      )}

      <div
        className="rose-progress__track"
        role="progressbar"
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={max}
      >
        <div
          className="rose-progress__fill"
          style={{
            width: `${percentage}%`,
            background: color,
          }}
        />
      </div>
    </div>
  );
}

export default GlassProgress;
