import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import api from '../api/api';
import { useAuth } from '../context/AuthContext';

export default function Products() {
  const [products, setProducts] = useState([]);
  const { user } = useAuth();

  useEffect(() => {
    api.get('/products').then(res => setProducts(res.data));
  }, []);

  const canEdit = user && (user.role === 'seller' || user.role === 'admin');

  return (
    <div>
      <Navbar />
      <div className="container">
        <h1>Список игр</h1>
        <div className="grid">
          {products.map(p => (
            <div className="product" key={p.id}>
              <h3>{p.title}</h3>
              <p>{p.category}</p>
              <p>{p.description}</p>
              <b>{p.price}р</b>
              {canEdit && (
                <div style={{ marginTop: 12 }}>
                  <Link to={`/products/edit/${p.id}`}>
                    <button style={{ backgroundColor: '#f59e0b' }}>Редактировать</button>
                  </Link>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}