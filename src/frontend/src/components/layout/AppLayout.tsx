import { Outlet } from '@tanstack/react-router';
import SiteHeader from './SiteHeader';
import SiteFooter from './SiteFooter';
import SkipToContentLink from '../a11y/SkipToContentLink';

export default function AppLayout() {
  return (
    <div className="min-h-screen flex flex-col">
      <SkipToContentLink />
      <SiteHeader />
      <main id="main-content" className="flex-1">
        <Outlet />
      </main>
      <SiteFooter />
    </div>
  );
}
