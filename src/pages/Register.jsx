import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/api";

export default function Register() {
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [first, setFirst] = useState("");
    const [last, setLast] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const register = async () => {
        setError("");
        try {
            await api.post("/auth/register", {
                email,
                first_name: first,
                last_name: last,
                password
            });
            setSuccess("Регистрация успешна! Перенаправление на вход...");
            setTimeout(() => navigate("/login"), 2000);
        } catch (err) {
            setError(err.response?.data?.error || "Ошибка регистрации");
        }
    };

    return (
        <div className="center">
            <div className="card">
                <h2>Регистрация</h2>
                <div className="form">
                    <input placeholder="Email" onChange={(e) => setEmail(e.target.value)}/>
                    <input placeholder="Имя" onChange={(e) => setFirst(e.target.value)}/>
                    <input placeholder="Фамилия" onChange={(e) => setLast(e.target.value)}/>
                    <input type="password" placeholder="Пароль" onChange={(e) => setPassword(e.target.value)}/>
                    <button onClick={register}>Зарегистрироваться</button>
                    {error && <p className="error">{error}</p>}
                    {success && <p className="success">{success}</p>}
                    <p>Есть аккаунт? <Link to="/login"> Войти</Link></p>
                </div>
            </div>
        </div>
    );
}