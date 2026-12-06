import { ArrowUpRight } from "lucide-react";

function Button({
  children,
  href,
  onClick,
  variant = "primary",
  external = false,
  className = "",
  icon = true,
  ...props
}) {
  const classes = `ui-button ui-button-${variant} ${className}`.trim();
  const content = (
    <>
      <span>{children}</span>
      {icon && <ArrowUpRight size={16} />}
    </>
  );

  if (href) {
    return (
      <a
        className={classes}
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noreferrer" : undefined}
        {...props}
      >
        {content}
      </a>
    );
  }

  return (
    <button type="button" className={classes} onClick={onClick} {...props}>
      {content}
    </button>
  );
}

export default Button;
