import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import api from '../api/api';

export default function EditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    api.get(`/products/${id}`)
      .then(res => {
        setTitle(res.data.title);
        setCategory(res.data.category);
        setDescription(res.data.description);
        setPrice(res.data.price);
      })
      .catch(err => console.error(err));
  }, [id]);

  const update = async () => {
    setError('');
    if (!title || !category || !description || !price) {
      setError('Заполните все поля');
      return;
    }
    const priceNum = parseFloat(price);
    if (isNaN(priceNum) || priceNum <= 0) {
      setError('Цена должна быть положительным числом');
      return;
    }
    try {
      await api.put(`/products/${id}`, { title, category, description, price: priceNum });
      navigate('/products');
    } catch (err) {
      setError('Ошибка обновления');
    }
  };

  return (
    <div>
      <Navbar />
      <div className="container">
        <div className="card" style={{ maxWidth: '500px', margin: '0 auto' }}>
          <h2>Редактирование игры</h2>
          <div className="form">
            <input type="text" placeholder="Название" value={title} onChange={e => setTitle(e.target.value)} />
            <input type="text" placeholder="Категория" value={category} onChange={e => setCategory(e.target.value)} />
            <textarea placeholder="Описание" rows="4" value={description} onChange={e => setDescription(e.target.value)} style={{ padding: '12px', borderRadius: '6px', border: '1px solid #cbd5e1', fontFamily: 'inherit' }} />
            <input type="number" step="0.01" placeholder="Цена" value={price} onChange={e => setPrice(e.target.value)} />
            {error && <p className="error">{error}</p>}
            <button onClick={update}>Сохранить</button>
          </div>
        </div>
      </div>
    </div>
  );
}