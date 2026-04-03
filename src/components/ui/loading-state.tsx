export function LoadingState({ label = 'Loading...' }: { label?: string }) {
  return (
    <div className="surface-card">
      <div className="animate-pulse space-y-3">
        <div className="h-4 w-32 rounded bg-white/10" />
        <div className="h-3 w-full rounded bg-white/10" />
        <div className="h-3 w-3/4 rounded bg-white/10" />
      </div>
      <p className="mt-4 text-sm text-text-secondary">{label}</p>
    </div>
  );
}
