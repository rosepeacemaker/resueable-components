
import * as Icons from "lucide-react";
import "./GlassIcon.scss";

function GlassIcon({
  name = "Star",
  size = 20,
  color = "currentColor",
  strokeWidth = 2,
  className = "",
  ...rest
}) {
  const IconComponent = Icons[name];

  if (!IconComponent) {
    console.warn(`GlassIcon: "${name}" icon not found.`);
    return null;
  }

  return (
    <span className={`rose-icon ${className}`}>
      <IconComponent
        size={size}
        color={color}
        strokeWidth={strokeWidth}
        {...rest}
      />
    </span>
  );
}

export default GlassIcon;
