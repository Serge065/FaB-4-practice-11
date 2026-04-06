import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import api from "../api/api";

export default function CreateProduct() {
    const navigate = useNavigate();
    const [title, setTitle] = useState("");
    const [category, setCategory] = useState("");
    const [description, setDescription] = useState("");
    const [price, setPrice] = useState("");
    const [error, setError] = useState("");

    const create = async () => {
        setError("");
        if (!title || !category || !description || !price) {
            setError("Заполните все поля");
            return;
        }
        const priceNum = parseFloat(price);
        if (isNaN(priceNum) || priceNum <= 0) {
            setError("Цена должна быть положительным числом");
            return;
        }

        try {
            await api.post("/products", {
                title,
                category,
                description,
                price: priceNum
            });
            navigate("/products");
        } catch (err) {
            console.error(err);
            setError("Ошибка при добавлении товара");
        }
    };

    return (
        <div>
            <Navbar />
            <div className="container">
                <div className="card" style={{ maxWidth: "500px", margin: "0 auto" }}>
                    <h2>Добавление игры</h2>
                    <div className="form">
                        <input
                            type="text"
                            placeholder="Название игры"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                        />
                        <input
                            type="text"
                            placeholder="Категория (RPG, Shooter, Simulation...)"
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                        />
                        <textarea
                            placeholder="Описание"
                            rows="4"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            style={{ padding: "12px", borderRadius: "6px", border: "1px solid #cbd5e1", fontFamily: "inherit" }}
                        />
                        <input
                            type="number"
                            step="0.01"
                            placeholder="Цена в рублях"
                            value={price}
                            onChange={(e) => setPrice(e.target.value)}
                        />
                        {error && <p className="error">{error}</p>}
                        <button onClick={create}>Добавить игру</button>
                    </div>
                </div>
            </div>
        </div>
    );
}