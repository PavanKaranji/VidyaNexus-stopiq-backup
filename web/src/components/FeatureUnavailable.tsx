export default function FeatureUnavailable({ title, message }: { title: string; message?: string }) {
  return (
    <section className="py-6" aria-label={`${title} availability`}>
      <h1 className="text-2xl font-semibold text-[var(--vn-text-default)]">{title}</h1>
      <p role="status" className="mt-4 text-[var(--vn-text-muted)]">
        {message ?? `${title} is currently unavailable. This feature is not ready for use yet.`}
      </p>
    </section>
  );
}
