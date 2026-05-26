export default function ProgressCard({ title, value, max, helper }) {
  const percent = Math.min(Math.round((value / max) * 100), 100);
  return (
    <div className="card card-default flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
      <span className="text-xs uppercase tracking-widest text-nature-text-secondary font-semibold mb-3 block">
        Progress
      </span>
      <p className="text-base font-heading font-800 text-nature-text mb-3">
        {title}
      </p>
      <div className="progress-bar mb-3">
        <div
          className="progress-fill transition-all duration-500"
          style={{ width: `${percent}%` }}
        />
      </div>
      <div className="flex items-center justify-between text-xs">
        <span className="font-semibold text-nature-text">{percent}%</span>
        <span className="text-nature-text-secondary">{helper}</span>
      </div>
    </div>
  );
}
