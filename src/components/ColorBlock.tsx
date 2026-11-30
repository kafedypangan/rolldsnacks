// .rd-block: flat, square, the layout's second color.
export function ColorBlock({ children, color, className = "" }: {
  children: React.ReactNode;
  color?: "oxblood" | "red" | "orange" | "cream";
  className?: string;
}) {
  return <div className={`rd-block${color ? ` rd-block--${color}` : ""} ${className}`}>{children}</div>;
}
