import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import api from "../api/api";

export default function ManageProducts() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();
    const fetchProducts = async () => {
        try {
            const res = await api.get("/products");
            setProducts(res.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const deleteProduct = async (id) => {
        if (!window.confirm("Удалить игру?")) return;
        try {
            await api.delete(`/products/${id}`);
            setProducts(products.filter(p => p.id !== id));
        } catch (err) {
            console.error(err);
            alert("Не удалось удалить");
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    if (loading) return <div>Загрузка...</div>;

    return (
        <div>
            <Navbar />
            <div className="container">
                <h1>Управление играми</h1>
                <button onClick={() => navigate("/products/create")}>Добавить новую игру</button>
                <div className="grid" style={{ marginTop: 20 }}>
                    {products.map(product => (
                        <div className="product" key={product.id}>
                            <h3>{product.title}</h3>
                            <p>{product.category}</p>
                            <p>{product.description}</p>
                            <b>{product.price} ₽</b>
                            <div style={{ marginTop: 12 }}>
                                <button onClick={() => deleteProduct(product.id)}    style={{ backgroundColor: "#dc2626", marginTop: 8 }}>Удалить</button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}