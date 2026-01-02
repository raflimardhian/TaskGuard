// src/ui/components/PublicRoute.tsx
import { Navigate, Outlet } from 'react-router';
import { useAuthStore } from '../../store/useAuthStore';

export function PublicRoute() {
    const { user} = useAuthStore();

    if (user) {
        return <Navigate to="/task" replace />; 
    }

    return <Outlet />;
}