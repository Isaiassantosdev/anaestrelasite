export function Star({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <path
        d="M16 3.2 18.2 13.8 28.8 16 18.2 18.2 16 28.8 13.8 18.2 3.2 16 13.8 13.8Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}
