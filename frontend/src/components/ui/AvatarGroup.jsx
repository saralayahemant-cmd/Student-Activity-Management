export default function AvatarGroup({ users = [] }) {
  return (
    <div className="flex items-center">
      {users.slice(0, 4).map((user, index) => (
        <img
          key={user?._id || index}
          src={user?.avatar}
          alt={user?.name || "avatar"}
          className="-ml-2 h-8 w-8 rounded-full border-2 border-white first:ml-0"
        />
      ))}
      {users.length > 4 ? (
        <span className="-ml-2 inline-flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-[var(--surface-2)] text-xs font-semibold text-[var(--text-muted)]">
          +{users.length - 4}
        </span>
      ) : null}
    </div>
  );
}
