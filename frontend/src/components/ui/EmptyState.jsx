import { Sparkles } from "lucide-react";

export default function EmptyState({
  title = "No data found",
  description = "Try changing filters or come back later.",
  action,
}) {
  return (
    <div className="card card-large text-center flex flex-col items-center">
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-nature-primary/10 text-nature-primary">
        <Sparkles size={24} />
      </div>
      <h3 className="text-lg font-heading font-800 text-nature-text">
        {title}
      </h3>
      <p className="mt-2 text-sm text-nature-text-secondary">{description}</p>
      {action ? <div className="mt-4">{action}</div> : null}
    </div>
  );
}
