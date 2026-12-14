import { NavLink } from 'react-router';
import { navItems, profileItem } from './navItems';

const items = [...navItems, profileItem];

// Mobile only: the bar at the bottom with four icons
export default function BottomBar() {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-10 grid grid-cols-4 border-t border-gray-200 bg-white py-2 md:hidden">
      {items.map(({ to, mobileLabel, icon: Icon }) => (
        <NavLink
          key={to}
          to={to}
          end={to === '/'}
          className={({ isActive }) =>
            `flex flex-col items-center gap-1 text-xs ${
              isActive ? 'font-semibold text-brand' : 'text-gray-600'
            }`
          }
        >
          {({ isActive }) => (
            <>
              {/* The light green pill behind the icon of the current page */}
              <span className={`rounded-full px-5 py-1 ${isActive ? 'bg-brand-light' : ''}`}>
                <Icon className="size-6" />
              </span>
              {mobileLabel}
            </>
          )}
        </NavLink>
      ))}
    </nav>
  );
}
