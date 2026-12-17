import { useLocation } from 'react-router';
import { BoxIcon, HomeIcon, PlusCircleIcon, UserIcon } from '../icons';

// The menu, used by the Sidebar (desktop) and the BottomBar (mobile)
export const navItems = [
  { to: '/', label: 'All items', mobileLabel: 'All items', icon: HomeIcon },
  { to: '/add', label: 'Add item', mobileLabel: 'Add', icon: PlusCircleIcon },
  { to: '/my-items', label: 'My items', mobileLabel: 'My items', icon: BoxIcon },
];

// Only in the BottomBar (on desktop the Header links to the profile)
export const profileItem = { to: '/profile', mobileLabel: 'Profile', icon: UserIcon };

// Test user until the "Current user API" issue is done
export const testUser = { name: 'Ali Karimi', firstName: 'Ali' };

// Is this menu entry the current page? An item's page (/items/...) belongs to "All items".
export function useIsActive() {
  const { pathname } = useLocation();
  return (to: string) =>
    to === '/' ? pathname === '/' || pathname.startsWith('/items/') : pathname.startsWith(to);
}
