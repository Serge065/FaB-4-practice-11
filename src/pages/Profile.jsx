import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import api from "../api/api";

export default function Profile() {
    const [user, setUser] = useState(null);
    useEffect(() => {
        api.get("/auth/me").then(res => setUser(res.data));
    }, []);
    if (!user) return <div>Загрузка...</div>;
    return (
        <div>
            <Navbar />
            <div className="container">
                <h1>Профиль</h1>
                <p>Логин: {user.email}</p>
                <p>Имя: {user.first_name} {user.last_name}</p>
            </div>
        </div>
    );
}