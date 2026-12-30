import type { User } from '../../types/forum';

export function Avatar({ user, size = 36 }: { user: User; size?: number }) {
  const initials = user.isCurrentUser
    ? 'Y'
    : user.username
        .replace(/[^a-zA-Z0-9]/g, '')
        .slice(0, 2)
        .toUpperCase();
  return (
    <span
      className="avatar"
      aria-hidden="true"
      style={{
        width: size,
        height: size,
        fontSize: Math.round(size * 0.36),
        background: `linear-gradient(145deg, ${user.avatarColor}, color-mix(in srgb, ${user.avatarColor} 60%, #000))`,
      }}
    >
      {initials}
    </span>
  );
}
