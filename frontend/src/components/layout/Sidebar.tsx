import { NavLink, useNavigate } from 'react-router';
import { LogOutIcon } from '../icons';
import Logo from '../Logo';
import { navItems, useIsActive } from './navItems';

// Desktop only: logo, menu and Log out on the left
export default function Sidebar() {
  const navigate = useNavigate();
  const isActive = useIsActive();

  function handleLogout() {
    // The real log out is added with the "Current user API" issue
    navigate('/login');
  }

  return (
    <aside className="fixed inset-y-0 left-0 hidden w-60 flex-col border-r border-gray-200 bg-white px-4 py-5 md:flex">
      <div className="px-2">
        <Logo />
      </div>

      <nav className="mt-8 flex flex-col gap-1">
        {navItems.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={`flex items-center gap-3 rounded-lg px-3 py-2.5 ${
              isActive(to)
                ? 'bg-brand-light font-semibold text-brand'
                : 'text-gray-700 hover:bg-page'
            }`}
          >
            <Icon className="size-5" />
            {label}
          </NavLink>
        ))}
      </nav>

      <button
        type="button"
        onClick={handleLogout}
        className="mt-auto flex items-center gap-3 border-t border-gray-200 px-3 pt-4 text-gray-700 hover:text-ink"
      >
        <LogOutIcon className="size-5" />
        Log out
      </button>
    </aside>
  );
}
