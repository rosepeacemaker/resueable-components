
import "./GlassInput.scss";

function GlassInput({
  label,
  placeholder = "Enter text...",
  type = "text",
  value,
  onChange,
  error,
  helperText,
  size = "medium",
  disabled = false,
  className = "",
  ...rest
}) {
  return (
    <div className={`rose-input-group ${className}`}>
      {label && (
        <label className="rose-input-label">
          {label}
        </label>
      )}

      <input
        className={`rose-input ${size} ${error ? "has-error" : ""}`}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        disabled={disabled}
        aria-invalid={Boolean(error)}
        {...rest}
      />

      {(error || helperText) && (
        <span className={`rose-input-message ${error ? "error" : ""}`}>
          {error || helperText}
        </span>
      )}
    </div>
  );
}

export default GlassInput;
