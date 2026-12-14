
import "./GlassSwitch.scss";

function GlassSwitch({
  checked = false,
  onChange,
  label,
  disabled = false,
  className = "",
  ...rest
}) {
  return (
    <label className={`rose-switch ${disabled ? "disabled" : ""} ${className}`}>
      <input
        type="checkbox"
        role="switch"
        checked={checked}
        onChange={onChange}
        disabled={disabled}
        {...rest}
      />

      <span className="rose-switch__track">
        <span className="rose-switch__thumb" />
      </span>

      {label && <span className="rose-switch__label">{label}</span>}
    </label>
  );
}

export default GlassSwitch;
