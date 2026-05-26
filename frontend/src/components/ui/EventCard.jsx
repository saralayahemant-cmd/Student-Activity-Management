import { CalendarDays, MapPin, Zap } from "lucide-react";
import { formatDate } from "../../utils/helpers";

export default function EventCard({
  event,
  isRegistered,
  onAction,
  actionDisabled,
}) {
  const capacity = event?.maxCapacity || 1;
  const progress = Math.min(
    Math.round(((event?.registeredCount || 0) / capacity) * 100),
    100,
  );

  // Category badge color mapping - updated for Nature theme
  const categoryColors = {
    hackathon: "bg-blue-100 text-blue-700",
    cultural: "bg-purple-100 text-purple-700",
    sports: "bg-nature-success/10 text-nature-primary",
    seminar: "bg-orange-100 text-orange-700",
    academic: "bg-blue-100 text-blue-700",
    workshop: "bg-nature-warm-light text-nature-warm",
  };
  const cat = (event?.category || "").toLowerCase();
  const badgeClass =
    categoryColors[cat] || "bg-nature-surface-alt text-nature-text-secondary";

  return (
    <article className="group relative card card-default flex flex-col overflow-hidden transition-all duration-200 hover:shadow-md hover:-translate-y-1">
      {/* Teal accent strip on top */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-nature-accent"></div>

      <div className="pt-4">
        {/* Category badge */}
        <span
          className={`inline-flex px-3 py-1 rounded-full text-xs font-semibold capitalize ${badgeClass}`}
        >
          {event?.category || "event"}
        </span>

        <h3 className="text-lg font-heading font-800 text-nature-text mb-1 line-clamp-1 mt-3">
          {event?.title}
        </h3>
        <p className="text-sm text-nature-text-secondary line-clamp-2 mb-4">
          {event?.description || "No details yet."}
        </p>

        <div className="flex items-center gap-2 text-xs text-nature-text-secondary mb-2">
          <MapPin className="w-4 h-4 text-nature-primary" /> {event?.venue}
        </div>
        <div className="flex items-center gap-2 text-xs text-nature-text-secondary mb-4">
          <CalendarDays className="w-4 h-4 text-nature-primary" />{" "}
          {formatDate(event?.startDate)}
        </div>

        {/* Progress bar */}
        <div className="mb-4">
          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          <p className="text-xs text-nature-text-secondary mt-1">
            {event?.registeredCount || 0}/{capacity} registered
          </p>
        </div>

        <div className="flex items-center justify-between mb-4">
          <span className="badge badge-success flex items-center gap-1">
            <Zap size={12} />+{event?.xpReward || 0} XP
          </span>
        </div>

        <button
          onClick={onAction}
          disabled={actionDisabled}
          className={`w-full font-semibold py-2 rounded-md transition-all duration-200 
            ${
              isRegistered
                ? "btn-ghost"
                : actionDisabled
                  ? "bg-nature-border text-nature-text-secondary cursor-not-allowed"
                  : "btn-primary"
            }
          `}
        >
          {isRegistered
            ? "Cancel Registration"
            : actionDisabled
              ? "Event Full"
              : "Register Now"}
        </button>
      </div>
    </article>
  );
}
