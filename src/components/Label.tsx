// .rd-label: bold plain capitals, no shape around them.
export function Label({ children, accent, as: Tag = "p", className = "" }: {
  children: React.ReactNode;
  accent?: boolean;
  as?: "p" | "span" | "h2" | "h3";
  className?: string;
}) {
  return <Tag className={`rd-label${accent ? " rd-label--accent" : ""} ${className}`}>{children}</Tag>;
}
