import { Link } from 'react-router';
import { GiftIcon } from './icons';

// Green gift box + "FreeFinds". Click opens All items.
export default function Logo() {
  return (
    <Link to="/" className="flex items-center gap-3 text-xl font-bold text-ink">
      <span className="flex size-9 items-center justify-center rounded-lg bg-brand text-white">
        <GiftIcon className="size-5" />
      </span>
      FreeFinds
    </Link>
  );
}
