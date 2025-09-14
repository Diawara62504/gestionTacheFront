import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../../api'; // Import the API object

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setError(false);

    if (!email || !password) {
      return alert("Veuillez remplir tous les champs !");
    }

    try {
      const { data } = await API.post('/auth/login', { email, password });
      localStorage.setItem('token', data.token);
      localStorage.setItem('UserConnecté', JSON.stringify(data.user));
      navigate("/Task");
    } catch (error) {
      setError(true);
      console.error(error);
    }
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center">
      <div className="bg-white shadow-lg rounded-lg p-8 max-w-md w-full">
        <h2 className="text-2xl font-bold text-center text-black mb-6">Connexion</h2>
        <form onSubmit={submit} className="space-y-6">
          <div>
            <label className="block text-black">Email</label>
            <input
              type="email"
              className="w-full p-3 border border-black rounded-lg mt-1"
              onChange={(e) => setEmail(e.target.value)}
              value={email}
              placeholder="Votre email"
            />
          </div>
          <div>
            <label className="block text-black">Mot de Passe</label>
            <input
              type="password"
              className="w-full p-3 border border-black rounded-lg mt-1"
              onChange={(e) => setPassword(e.target.value)}
              value={password}
              placeholder="Votre mot de passe"
            />
          </div>
          {error && <p className="text-red-500 text-center">Email ou mot de passe incorrect.</p>}
          <button
            type="submit"
            className="w-full bg-black text-white p-3 rounded-lg hover:bg-gray-800 transition-transform transform hover:scale-105"
          >
            Se connecter
          </button>
          <p className="text-center text-gray-600 mt-4">
            Pas de compte ?
            <span
              className="text-black cursor-pointer hover:underline ml-1"
              onClick={() => navigate("/Register")}
            >
              Créer un compte
            </span>
          </p>
        </form>
      </div>
    </div>
  );
}

