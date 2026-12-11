/** Renders a value, or a highlighted bracketed placeholder when the value is missing. */
export function Ph({ value, label }: { value: string | null | undefined; label: string }) {
  if (value) return <>{value}</>;
  return <mark className="ph" title="Placeholder: replace with real data">{label}</mark>;
}

/** Image placeholder until real photography is supplied. */
export function PhotoSlot({ label, tone = 'light' }: { label: string; tone?: 'light' | 'dark' }) {
  return (
    <div className={`photo-slot photo-slot--${tone}`} role="img" aria-label={`Photo placeholder: ${label}`}>
      <span>PHOTO · {label}</span>
    </div>
  );
}
