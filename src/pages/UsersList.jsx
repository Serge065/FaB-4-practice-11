import { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import api from '../api/api';
import { useAuth } from '../context/AuthContext';

export default function UsersList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user: currentUser } = useAuth();

  const fetchUsers = async () => {
    try {
      const res = await api.get('/users');
      setUsers(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const updateUser = async (id, updates) => {
    try {
      const res = await api.put(`/users/${id}`, updates);
      setUsers(users.map(u => u.id === id ? res.data : u));
    } catch (err) {
      alert('Ошибка обновления');
    }
  };

  const blockUser = async (id) => {
    if (!window.confirm('Заблокировать пользователя?')) return;
    try {
      await api.delete(`/users/${id}`);
      setUsers(users.map(u => u.id === id ? { ...u, isActive: false } : u));
    } catch (err) {
      alert('Ошибка блокировки');
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  if (loading) return <div>Загрузка...</div>;

  return (
    <div>
      <Navbar />
      <div className="container">
        <h1>Управление пользователями</h1>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr><th>Email</th><th>Имя</th><th>Фамилия</th><th>Роль</th><th>Статус</th><th>Действия</th></tr>
          </thead>
          <tbody>
            {users.map(u => (
              <tr key={u.id}>
                <td>{u.email}</td>
                <td><input type="text" defaultValue={u.first_name} onBlur={(e) => updateUser(u.id, { first_name: e.target.value })} /></td>
                <td><input type="text" defaultValue={u.last_name} onBlur={(e) => updateUser(u.id, { last_name: e.target.value })} /></td>
                <td>
                  <select defaultValue={u.role} onChange={(e) => updateUser(u.id, { role: e.target.value })}>
                    <option value="user">Пользователь</option>
                    <option value="seller">Продавец</option>
                    <option value="admin">Администратор</option>
                  </select>
                </td>
                <td>{u.isActive ? 'Активен' : 'Заблокирован'}</td>
                <td>
                  {u.isActive && u.id !== currentUser?.id && (
                    <button onClick={() => blockUser(u.id)} style={{ backgroundColor: '#dc2626' }}>Заблокировать</button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}