import React, { useState, useEffect } from 'react';
import ListeMembre from '../components/user/ListeMembre';
import API from '../api';

export default function Membre() {
  const [users, setUsers] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);

  const fetchUsers = async () => {
    try {
      const { data } = await API.get('/auth/users');
      setUsers(data);
    } catch (error) {
      console.error("Erreur lors de la récupération des utilisateurs", error);
    }
  };

  useEffect(() => {
    const u = localStorage.getItem('UserConnecté');
    if (u) setCurrentUser(JSON.parse(u));
    fetchUsers();
  }, []);

  const handleDeleteUser = async (userId) => {
    if (!window.confirm('Confirmer la suppression de ce membre ?')) return;
    try {
      const { data } = await API.delete(`/auth/users/${userId}`);
      const deletedId = data?.id || userId;
      setUsers((prev) => prev.filter((u) => u._id !== deletedId));
    } catch (error) {
      console.error('Erreur lors de la suppression du membre', error?.response?.data || error);
      alert(error?.response?.data?.message || 'Erreur lors de la suppression');
    }
  };

  return (
    <div className='bg-blue-50'>
      <ListeMembre users={users} currentUser={currentUser} onDelete={handleDeleteUser} />
    </div>
  );
}