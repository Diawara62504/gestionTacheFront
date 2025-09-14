import React, { useState, useEffect } from 'react';
import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import { FaTasks, FaUsers, FaSignInAlt, FaSignOutAlt } from 'react-icons/fa';

export default function NavBar() {
  const [currentUser, setCurrentUser] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
  try {
    const user = localStorage.getItem("UserConnecté");
    if (user && user !== "undefined") {
      setCurrentUser(JSON.parse(user));
    }
  } catch (error) {
    console.error("Erreur lors du parsing de l'utilisateur :", error);
    setCurrentUser(null);
  }
}, [location.pathname]);


  const handleLogout = () => {
    localStorage.removeItem("UserConnecté");
    localStorage.removeItem("token");
    setCurrentUser(null);
    navigate("/Login");
  };

  return (
      <nav className='bg-black shadow-md p-4 flex justify-between items-center'>
      <NavLink to="/" className='text-2xl font-bold text-white flex items-center space-x-2'>
        <FaTasks />
        <span>Gestion de Tâches</span>
      </NavLink>
      <div className="flex items-center space-x-8">
        {currentUser ? (
          <>
            <NavLink to="/Task" className="text-gray-300 hover:text-gray-100 flex items-center space-x-1">
              <FaTasks />
              <span>Tâches</span>
            </NavLink>
            <NavLink to="/Membre" className="text-gray-300 hover:text-gray-100 flex items-center space-x-1">
              <FaUsers />
              <span>Membres</span>
            </NavLink>
            <div className="hidden sm:flex items-center text-gray-300">
              <span>Connecté:&nbsp;</span>
              <span className="font-semibold">{currentUser?.pseudo}</span>
              <span className="ml-2 text-xs uppercase px-2 py-1 rounded bg-gray-700 text-white">{currentUser?.role}</span>
            </div>
            <button onClick={handleLogout} className="bg-gray-800 text-white px-4 py-2 rounded-lg hover:bg-gray-700 flex items-center space-x-1">
              <FaSignOutAlt />
              <span>Déconnexion</span>
            </button>
          </>
        ) : (
          <NavLink to="/Login" className="bg-gray-800 text-white px-4 py-2 rounded-lg hover:bg-gray-700 flex items-center space-x-1">
            <FaSignInAlt />
            <span>Connexion</span>
          </NavLink>
        )}
      </div>
    </nav>
  );
}
