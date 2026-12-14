
import "./GlassTextarea.scss";

function GlassTextarea({
  label,
  placeholder = "Enter your message...",
  value,
  onChange,
  rows = 4,
  error,
  helperText,
  disabled = false,
  className = "",
  ...rest
}) {
  return (
    <div className={`rose-textarea-group ${className}`}>
      {label && (
        <label className="rose-textarea-label">
          {label}
        </label>
      )}

      <textarea
        className={`rose-textarea ${error ? "has-error" : ""}`}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        rows={rows}
        disabled={disabled}
        aria-invalid={Boolean(error)}
        {...rest}
      />

      {(error || helperText) && (
        <span className={`rose-textarea-message ${error ? "error" : ""}`}>
          {error || helperText}
        </span>
      )}
    </div>
  );
}

export default GlassTextarea;
