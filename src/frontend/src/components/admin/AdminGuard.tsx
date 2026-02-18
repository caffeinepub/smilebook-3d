import { ReactNode } from 'react';
import { useInternetIdentity } from '../../hooks/useInternetIdentity';
import { useIsCallerAdmin } from '../../hooks/useQueries';
import AccessDeniedScreen from './AccessDeniedScreen';

interface AdminGuardProps {
  children: ReactNode;
}

export default function AdminGuard({ children }: AdminGuardProps) {
  const { identity, loginStatus } = useInternetIdentity();
  const { data: isAdmin, isLoading } = useIsCallerAdmin();

  const isAuthenticated = !!identity;

  if (loginStatus === 'initializing' || isLoading) {
    return (
      <div className="container py-20 text-center">
        <p className="text-muted-foreground">Loading...</p>
      </div>
    );
  }

  if (!isAuthenticated || !isAdmin) {
    return <AccessDeniedScreen isAuthenticated={isAuthenticated} />;
  }

  return <>{children}</>;
}
