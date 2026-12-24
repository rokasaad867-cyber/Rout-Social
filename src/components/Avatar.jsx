export default function Avatar({ user, size = "md" }) {
  const initial = (user?.name || user?.username || "?")
    .trim()
    .charAt(0)
    .toUpperCase();
  const sizes = {
    sm: "h-9 w-9 text-sm",
    md: "h-11 w-11 text-base",
    lg: "h-20 w-20 text-2xl",
    xl: "h-28 w-28 text-4xl",
  };
  return user?.photo ? (
    <img
      className={`${sizes[size]} shrink-0 rounded-full border-2 border-white object-cover shadow-sm`}
      src={user.photo}
      alt={`${user.name || "User"} avatar`}
    />
  ) : (
    <div
      aria-label={`${user?.name || "User"} avatar`}
      className={`${sizes[size]} flex shrink-0 items-center justify-center rounded-full border-2 border-white bg-gradient-to-br from-[#a680df] to-[#57308e] font-display font-bold text-white shadow-sm`}
    >
      {initial}
    </div>
  );
}
