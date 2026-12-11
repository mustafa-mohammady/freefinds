import { Link } from 'react-router';
import Avatar from '../Avatar';
import { ChevronDownIcon } from '../icons';
import Logo from '../Logo';
import { testUser } from './navItems';

// Top bar. Desktop: picture and name on the right. Mobile: only the logo.
export default function Header() {
  return (
    <header className="sticky top-0 z-10 flex h-16 items-center border-b border-gray-200 bg-white px-6">
      <div className="md:hidden">
        <Logo />
      </div>

      <Link
        to="/profile"
        className="ml-auto hidden items-center gap-2 font-semibold text-ink md:flex"
      >
        <Avatar name={testUser.name} className="size-9" />
        {testUser.firstName}
        <ChevronDownIcon className="size-4 text-gray-500" />
      </Link>
    </header>
  );
}
