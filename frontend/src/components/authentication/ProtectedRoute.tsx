// hooks
import { Navigate, Outlet } from 'react-router-dom';

// user context
import { useAuth } from '../context/AuthContext';

export default function ProtectedRoute() {

  const { isAuthenticated} = useAuth();

  // render nested child routes if user is authenticated
  return isAuthenticated ? <Outlet /> : <Navigate to="/login" replace />;
}