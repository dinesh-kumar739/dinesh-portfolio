function Card({ children, className = "", as: Component = "article", ...props }) {
  return (
    <Component className={`ui-card ${className}`.trim()} {...props}>
      {children}
    </Component>
  );
}

export default Card;
