type AvatarProps = {
  name: string;
  // Profile picture URL. Without it, the initials are shown.
  imageUrl?: string;
  className?: string;
};

// "Ali Karimi" -> "AK"
function getInitials(name: string) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('');
}

// Round profile picture or initials (header, comments, items, profile)
export default function Avatar({ name, imageUrl, className = 'size-10' }: AvatarProps) {
  if (imageUrl) {
    return <img src={imageUrl} alt={name} className={`rounded-full object-cover ${className}`} />;
  }

  return (
    <span
      className={`flex items-center justify-center rounded-full bg-brand-light text-sm font-bold text-brand ${className}`}
      aria-hidden="true"
    >
      {getInitials(name)}
    </span>
  );
}
