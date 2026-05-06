export function SkeletonLoader({ className = "" }: { className?: string }) {
  return (
    <div
      role="status"
      aria-label="Loading 3D scene"
      className={`animate-pulse rounded-2xl bg-white/5 ${className}`}
    />
  );
}
