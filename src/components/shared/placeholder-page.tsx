export function PlaceholderPage({ title, description }: { title: string; description: string }) {
  return (
    <div className="surface-card max-w-3xl">
      <h1 className="text-xl font-semibold text-text-primary">{title}</h1>
      <p className="mt-2 text-sm text-text-secondary">{description}</p>
    </div>
  );
}
