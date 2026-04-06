import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
    const navigate = useNavigate();
    const { user, logout } = useAuth();

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    return (
        <div className="navbar">
            <div className="logo">Магазин игр</div>
            <div className="nav-links">
                <Link to="/products">Каталог</Link>
                {(user?.role === 'seller' || user?.role === 'admin') && (
                    <Link to="/products/create">Добавить игру</Link>
                )}
                {user?.role === 'admin' && (
                    <>
                        <Link to="/admin/products">Управление играми</Link>
                        <Link to="/admin/users">Пользователи</Link>
                    </>
                )}
                <Link to="/profile">Профиль</Link>
                <button onClick={handleLogout} className="logout-btn">Выйти</button>
            </div>
        </div>
    );
}