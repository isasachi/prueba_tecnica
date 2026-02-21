import { Navigate, Outlet } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuthStore } from '../stores/auth.store';

export function PrivateRoute() {
  const { isAuthenticated } = useAuthStore();
  
  if (!isAuthenticated) {
    return <Navigate to="/signin" replace />;
  }
  
  return <Outlet />;
}

export function AdminRoute() {
  const { isAuthenticated, user } = useAuthStore();
  
  if (!isAuthenticated) {
    return <Navigate to="/signin" replace />;
  }
  
  if (user?.rol !== 0) {
    toast.error('No autorizado');
    return <Navigate to="/" replace />;
  }
  
  return <Outlet />;
}

export function PublicRoute() {
  const { isAuthenticated, user } = useAuthStore();
  
  if (isAuthenticated) {
    if (user?.rol === 0) {
      return <Navigate to="/dashboard" replace />;
    }
    return <Navigate to="/" replace />;
  }
  
  return <Outlet />;
}
