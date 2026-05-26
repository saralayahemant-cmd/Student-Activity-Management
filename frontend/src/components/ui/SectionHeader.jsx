export default function SectionHeader({ title, subtitle, action }) {
  return (
    <div className="mb-6 flex items-center justify-between gap-3">
      <div>
        <span className="text-xs uppercase tracking-widest text-nature-text-secondary font-semibold mb-1 block">
          Section
        </span>
        <h2 className="text-2xl font-heading font-800 text-nature-text leading-tight">
          {title}
        </h2>
        {subtitle ? (
          <p className="mt-2 text-sm text-nature-text-secondary">{subtitle}</p>
        ) : null}
      </div>
      {action}
    </div>
  );
}
