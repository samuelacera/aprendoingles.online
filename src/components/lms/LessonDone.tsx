/** The one mark for "done" everywhere: a gold disc with a tick. */
export function DoneMark({ className = "h-5 w-5", label = "Hecha" }: { className?: string; label?: string }) {
  return (
    <span className={`inline-flex shrink-0 items-center justify-center rounded-full bg-gold text-ink ${className}`}>
      <svg className="h-[70%] w-[70%]" fill="currentColor" viewBox="0 0 20 20" role="img" aria-label={label}>
        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
      </svg>
    </span>
  );
}
