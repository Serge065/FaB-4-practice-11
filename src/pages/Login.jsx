import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api/api";
import { useAuth } from "../context/AuthContext";

export default function Login() {
    const navigate = useNavigate();
    const { login } = useAuth();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const handleLogin = async () => {
        try {
            const res = await api.post("/auth/login", { email, password });
            localStorage.setItem("accessToken", res.data.accessToken);
            localStorage.setItem("refreshToken", res.data.refreshToken);
            const userData = await api.get("/auth/me");
            login(userData.data);
            navigate("/profile");
        } catch {
            setError("Неверный логин или пароль");
        }
    };

    return (
        <div className="center">
            <div className="card">
                <h2>Вход</h2>
                <div className="form">
                    <input placeholder="Логин" onChange={(e) => setEmail(e.target.value)}/>
                    <input type="password" placeholder="Пароль" onChange={(e) => setPassword(e.target.value)}/>
                    <button onClick={handleLogin}>Войти</button>
                    {error && <p className="error">{error}</p>}
                    <p> Нет аккаунта? <Link to="/register"> Регистрация</Link></p>
                </div>
            </div>
        </div>
    );
}