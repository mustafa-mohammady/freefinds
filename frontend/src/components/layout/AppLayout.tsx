import { Outlet } from 'react-router';
import BottomBar from './BottomBar';
import Header from './Header';
import Sidebar from './Sidebar';

// The frame for every page after logging in.
// Each page only adds its own content (shown at <Outlet />).
export default function AppLayout() {
  return (
    <div className="min-h-screen bg-page font-sans text-ink">
      <Sidebar />

      {/* md:pl-60 leaves room for the sidebar, pb-24 for the bottom bar */}
      <div className="pb-24 md:pb-0 md:pl-60">
        <Header />
        <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
          <Outlet />
        </main>
      </div>

      <BottomBar />
    </div>
  );
}
