import { Link } from 'react-router';
import { authClient } from '../../lib/authClient';
import Avatar from '../Avatar';
import { ChevronDownIcon } from '../icons';
import Logo from '../Logo';

// Top bar. Desktop: picture and name of the logged-in user. Mobile: only the logo.
export default function Header() {
  const { data: session } = authClient.useSession();
  const user = session?.user;

  return (
    <header className="sticky top-0 z-10 flex h-16 items-center border-b border-gray-200 bg-white px-6">
      <div className="md:hidden">
        <Logo />
      </div>

      {user && (
        <Link
          to="/profile"
          className="ml-auto hidden items-center gap-2 font-semibold text-ink md:flex"
        >
          <Avatar name={user.name} imageUrl={user.image ?? undefined} className="size-9" />
          {user.name.split(' ')[0]}
          <ChevronDownIcon className="size-4 text-gray-500" />
        </Link>
      )}
    </header>
  );
}
