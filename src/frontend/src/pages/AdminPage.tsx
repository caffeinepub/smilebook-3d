import { usePageMeta } from '../hooks/usePageMeta';
import AdminGuard from '../components/admin/AdminGuard';
import AdminDashboard from '../components/admin/AdminDashboard';

export default function AdminPage() {
  usePageMeta('Admin Dashboard', 'Manage appointments, services, and testimonials');

  return (
    <AdminGuard>
      <AdminDashboard />
    </AdminGuard>
  );
}
