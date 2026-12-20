
import "./GlassAlert.scss";

function GlassAlert({
  title,
  message,
  variant = "info",
  onClose,
  className = "",
}) {
  return (
    <div
      className={`rose-alert rose-alert--${variant} ${className}`}
      role="alert"
    >
      <div className="rose-alert__content">
        {title && <strong className="rose-alert__title">{title}</strong>}
        <p className="rose-alert__message">{message}</p>
      </div>

      {onClose && (
        <button
          type="button"
          className="rose-alert__close"
          onClick={onClose}
          aria-label="Close alert"
        >
          ×
        </button>
      )}
    </div>
  );
}

export default GlassAlert;
