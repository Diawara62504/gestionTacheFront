import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../../api'; // Import the API object

export default function Register() {
  const [pseudo, setPseudo] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [photo, setPhoto] = useState(null); // State for photo
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    if (!pseudo || !email || !password) {
      return alert("Veuillez remplir tous les champs !");
    }

    const formData = new FormData();
    formData.append('pseudo', pseudo);
    formData.append('email', email);
    formData.append('password', password);
    if (photo) {
      formData.append('photo', photo);
    }

    try {
      await API.post('/auth/register', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      alert("Inscription réussie ! Vous pouvez maintenant vous connecter.");
      navigate("/Login");
    } catch (error) {
      console.error(error);
      alert("Echec d'inscription !");
    }
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-7">
      <div className="bg-white shadow-lg rounded-lg p-8 max-w-md w-full">
        <h2 className="text-2xl font-bold text-center text-black mb-6">Créer un compte</h2>
        <form onSubmit={submit} className="space-y-6">
          <div>
            <label className="block text-black">Pseudo</label>
            <input
              type="text"
              className="w-full p-3 border border-black rounded-lg mt-1"
              onChange={(e) => setPseudo(e.target.value)}
              value={pseudo}
              placeholder="Votre pseudo"
            />
          </div>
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
          {/* Le rôle est désormais fixé à "membre" côté serveur; le champ est retiré pour éviter toute confusion */}
          <div>
            <label className="block text-black">Photo de profil (optionnel)</label>
            <input
              type="file"
              className="w-full p-3 border border-black rounded-lg mt-1"
              onChange={(e) => setPhoto(e.target.files[0])}
            />
          </div>
          <button
            type="submit"
            className="w-full bg-black text-white p-3 rounded-lg hover:bg-gray-800 transition-transform transform hover:scale-105"
          >
            S'inscrire
          </button>
          <p className="text-center text-gray-600 mt-4">
            Déjà un compte ?
            <span
              className="text-black cursor-pointer hover:underline ml-1"
              onClick={() => navigate("/Login")}
            >
              Se connecter
            </span>
          </p>
        </form>
      </div>
    </div>
  );
}