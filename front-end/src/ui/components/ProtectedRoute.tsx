import { Navigate, Outlet } from 'react-router';
import { useAuthStore } from '../../store/useAuthStore';

export function ProtectedRoute() {
  const user = useAuthStore((state) => state.user);

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}