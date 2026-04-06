import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function PrivateRoute({ children, requiredRoles = [] }) {
  const { user, loading } = useAuth();
  if (loading) return <div>Загрузка...</div>;
  if (!user) return <Navigate to="/login" />;
  if (requiredRoles.length && !requiredRoles.includes(user.role)) {
    return <Navigate to="/" />;
  }
  return children;
}