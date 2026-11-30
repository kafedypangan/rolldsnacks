type Props = {
  lead?: string;
  punch?: string;
  size?: "default" | "small" | "shout";
  as?: "h1" | "h2" | "h3";
  className?: string;
  id?: string;
};

// .rd-headline from components/bundle.css. `punch` is the one accent word, usually ROLL’D.
export function Headline({ lead, punch, size = "default", as: Tag = "h2", className = "", id }: Props) {
  const mod = size === "small" ? " rd-headline--small" : size === "shout" ? " rd-headline--shout" : "";
  return (
    <Tag id={id} className={`rd-headline${mod} ${className}`}>
      {lead}
      {lead && punch ? " " : null}
      {punch ? <span className="rd-punch">{punch}</span> : null}
    </Tag>
  );
}
