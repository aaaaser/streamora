export function BrandMark() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
      className="desk-brand-mark"
    >
      <rect
        x="3"
        y="4"
        width="16"
        height="14"
        rx="3.5"
        fill="var(--st-accent-secondary)"
        fillOpacity="0.28"
        stroke="var(--st-accent-secondary)"
        strokeWidth="1.75"
      />
      <rect
        x="9"
        y="10"
        width="16"
        height="14"
        rx="3.5"
        fill="var(--st-accent-primary)"
      />
      <path
        d="M13 15.5h8M13 19h5"
        stroke="var(--st-text-on-accent)"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  );
}
