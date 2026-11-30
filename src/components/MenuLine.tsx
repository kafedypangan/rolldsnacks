// .rd-menu-line: name, one line, price. Price is left out until confirmed.
export function MenuLine({ name, note, price }: { name: string; note?: string; price?: string }) {
  return (
    <li className="rd-menu-line">
      <h3 className="rd-menu-line__name">{name}</h3>
      {price ? <p className="rd-menu-line__price">{price}</p> : null}
      {note ? <p className="rd-menu-line__note">{note}</p> : null}
    </li>
  );
}
