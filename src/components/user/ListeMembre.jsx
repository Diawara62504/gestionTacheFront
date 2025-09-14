import React from 'react';
import API from '../../api';

export default function ListeMembre({ users, currentUser, onDelete }) {
  const canManage = currentUser?.role === 'admin';
  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold text-center mb-8">Liste des Membres</h1>
      {users && users.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {users.map((user) => {
            const baseURL = (API.defaults.baseURL || '').replace(/\/$/, ''); // enlève un / final éventuel
            const rawPath = user?.photo || '';
            const normalized = String(rawPath).replace(/\\/g, '/');
            const isAbsolute = /^https?:\/\//i.test(normalized);

            let photoUrl = '';
            if (!normalized) {
              photoUrl = 'https://ui-avatars.com/api/?name=' + encodeURIComponent(user?.pseudo || 'U') + '&background=random';
            } else if (isAbsolute) {
              photoUrl = normalized;
            } else {
              // extrait le nom de fichier après 'uploads/' et encode uniquement ce segment
              const afterUploads = normalized.split('/uploads/').pop();
              const safeFile = afterUploads ? encodeURIComponent(afterUploads) : '';
              photoUrl = `${baseURL}/uploads/${safeFile}`;
            }
            return (
              <div key={user._id} className="bg-white shadow-lg rounded-lg p-6 text-center transform hover:scale-105 transition-transform duration-300">
                <img
                  src={photoUrl}
                  alt={user.pseudo}
                  className="w-24 h-24 rounded-full mx-auto mb-4"
                  onError={(e) => {
                    console.warn('Image introuvable, fallback utilisé:', photoUrl);
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = 'https://ui-avatars.com/api/?name=' + encodeURIComponent(user?.pseudo || 'U') + '&background=random';
                  }}
                />
                <h2 className="text-xl font-bold text-gray-800">{user.pseudo}</h2>
                <p className="text-gray-600">{user.email}</p>
                <p className="text-sm text-gray-500 mt-2 capitalize">{user.role}</p>
                {canManage && (
                  <div className="flex justify-center space-x-4 mt-4">
                    <button
                      className="text-red-600 hover:text-red-800 font-semibold"
                      onClick={() => onDelete && onDelete(user._id)}
                      disabled={currentUser?._id === user._id}
                      title={currentUser?._id === user._id ? "Vous ne pouvez pas vous supprimer" : "Supprimer ce membre"}
                    >
                      Supprimer
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        <div className="text-center text-gray-500 mt-8">
          <p className="text-xl">Aucun membre trouvé.</p>
        </div>
      )}
    </div>
  );
}
