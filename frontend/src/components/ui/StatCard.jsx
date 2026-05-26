export default function StatCard({
  title,
  value,
  hint,
  icon: Icon,
  tone = "primary",
}) {
  // Solid color backgrounds for icons - Nature theme
  const toneMap = {
    primary: "bg-nature-primary text-white",
    success: "bg-nature-success text-white",
    warning: "bg-nature-warning text-white",
    danger: "bg-nature-error text-white",
  };

  return (
    <div className="card card-default flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex items-center gap-4 mb-4">
        <span
          className={`w-12 h-12 flex items-center justify-center rounded-lg text-2xl ${toneMap[tone] || toneMap.primary}`}
        >
          {Icon ? <Icon size={28} /> : null}
        </span>
        <div className="flex flex-col">
          <span className="text-2xl font-heading font-800 text-nature-text leading-tight">
            {value}
          </span>
          <span className="text-sm text-nature-text-secondary font-semibold">
            {title}
          </span>
        </div>
      </div>
      {hint ? (
        <span className="text-xs text-nature-text-secondary mt-1 font-semibold">
          {hint}
        </span>
      ) : null}
    </div>
  );
}
