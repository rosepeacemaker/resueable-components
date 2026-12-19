
import "./GlassText.scss";

function GlassText({
  children,
  as: Tag = "p",
  variant = "body",
  weight = "regular",
  color,
  className = "",
  ...rest
}) {
  return (
    <Tag
      className={`rose-text rose-text--${variant} rose-text--${weight} ${className}`}
      style={color ? { color } : undefined}
      {...rest}
    >
      {children}
    </Tag>
  );
}

export default GlassText;
