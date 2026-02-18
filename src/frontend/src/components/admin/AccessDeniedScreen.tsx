import { ShieldAlert } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useInternetIdentity } from '../../hooks/useInternetIdentity';

interface AccessDeniedScreenProps {
  isAuthenticated: boolean;
}

export default function AccessDeniedScreen({ isAuthenticated }: AccessDeniedScreenProps) {
  const { login } = useInternetIdentity();

  return (
    <div className="container py-20 flex items-center justify-center min-h-[60vh]">
      <Card className="max-w-md w-full">
        <CardHeader className="text-center">
          <div className="mx-auto mb-4 w-12 h-12 rounded-full bg-destructive/10 flex items-center justify-center">
            <ShieldAlert className="h-6 w-6 text-destructive" />
          </div>
          <CardTitle>Access Denied</CardTitle>
          <CardDescription>
            {isAuthenticated
              ? 'You do not have permission to access the admin dashboard.'
              : 'Please log in to access the admin dashboard.'}
          </CardDescription>
        </CardHeader>
        <CardContent className="text-center">
          {!isAuthenticated && (
            <Button onClick={login} className="w-full">
              Log In
            </Button>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
