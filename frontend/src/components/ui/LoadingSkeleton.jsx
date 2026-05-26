export default function LoadingSkeleton({ className = "h-24" }) {
  return (
    <div
      className={`animate-pulse rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface-2)] ${className}`}
    />
  );
}
