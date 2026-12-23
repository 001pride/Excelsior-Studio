export default function Logo() {
  return (
    <span className="flex items-center gap-2.5">
      <svg viewBox="0 0 40 40" className="h-9 w-9" aria-hidden="true">
        <rect width="40" height="40" rx="9" fill="#142245" />
        <path d="M9 31 20 8l11 23z" fill="#2B55E6" />
        <circle cx="20" cy="9" r="4.5" fill="#F5B83D" />
      </svg>
      <span className="font-display text-xl font-bold leading-none tracking-tight">Excelsior Studio</span>
    </span>
  );
}
