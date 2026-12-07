
import "./GlassButton.scss";

function GlassButton({
  children,
  variant = "primary",
  size = "medium",
  type = "button",
  onClick,
  disabled = false,
  loading = false,
  className = "",
  ...rest
}) {
  const buttonClasses = [
    "rose-button",
    variant,
    size,
    loading ? "is-loading" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      className={buttonClasses}
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      aria-busy={loading}
      {...rest}
    >
      {loading && <span className="rose-button-spinner" aria-hidden="true" />}
      <span>{children}</span>
    </button>
  );
}

export default GlassButton;
