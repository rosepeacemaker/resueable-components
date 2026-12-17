
import "./GlassNavbar.scss";

function GlassNavbar({
  logo = "ALPHA UI",
  links = [],
  activeLink = "",
  onNavigate,
  className = "",
}) {
  return (
    <nav className={`rose-navbar ${className}`}>
      <div className="rose-navbar__logo">{logo}</div>

      <div className="rose-navbar__links">
        {links.map((link) => (
          <button
            key={link.label}
            type="button"
            className={`rose-navbar__link ${
              activeLink === link.label ? "active" : ""
            }`}
            onClick={() => onNavigate?.(link)}
          >
            {link.label}
          </button>
        ))}
      </div>
    </nav>
  );
}

export default GlassNavbar;
