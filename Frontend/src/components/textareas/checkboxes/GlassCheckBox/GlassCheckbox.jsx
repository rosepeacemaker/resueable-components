
import "./GlassCheckbox.scss";

function GlassCheckbox({
  label = "Accept terms and conditions",
  checked = false,
  onChange,
  disabled = false,
  className = "",
  ...rest
}) {
  return (
    <label
      className={`rose-checkbox ${disabled ? "disabled" : ""} ${className}`}
    >
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        disabled={disabled}
        {...rest}
      />

      <span className="rose-checkbox__box">
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <path d="M3 8l3 3 7-7" />
        </svg>
      </span>

      {label && (
        <span className="rose-checkbox__label">{label}</span>
      )}
    </label>
  );
}

export default GlassCheckbox;
