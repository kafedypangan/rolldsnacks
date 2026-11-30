// .rd-ticks / .rd-tick from components/bundle.css: the brand's only indicator.
export function TickBox() {
  return (
    <span className="rd-tick__box">
      <svg viewBox="0 0 22 22" aria-hidden="true">
        <path d="M3 12l6 6 10-14" />
      </svg>
    </span>
  );
}
