import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Profile from "./pages/Profile";
import Products from "./pages/Products";
import CreateProduct from "./pages/CreateProduct";
import ManageProducts from "./pages/ManageProducts";
import EditProduct from "./pages/EditProduct";
import UsersList from "./pages/UsersList";
import PrivateRoute from "./components/PrivateRoute";

function AppRoutes() {
  const { user, loading } = useAuth();
  if (loading) return <div>Loading...</div>;
  return (
    <Routes>
      <Route path="/" element={user ? <Navigate to="/profile" /> : <Navigate to="/login" />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/profile" element={<PrivateRoute><Profile /></PrivateRoute>} />
      <Route path="/products" element={<PrivateRoute><Products /></PrivateRoute>} />
      <Route path="/products/create" element={<PrivateRoute requiredRoles={['seller', 'admin']}><CreateProduct /></PrivateRoute>} />
      <Route path="/products/edit/:id" element={<PrivateRoute requiredRoles={['seller', 'admin']}><EditProduct /></PrivateRoute>} />
      <Route path="/admin/products" element={<PrivateRoute requiredRoles={['admin']}><ManageProducts /></PrivateRoute>} />
      <Route path="/admin/users" element={<PrivateRoute requiredRoles={['admin']}><UsersList /></PrivateRoute>} />
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  );
}