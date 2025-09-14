import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ListTask from './ListTask';
import API from '../api';

export default function RegisterTask() {
    const [tasks, setTasks] = useState([]);
    const [titre, setTitre] = useState("");
    const [description, setDescription] = useState("");
    const [status, setStatus] = useState("");
    const [priorite, setPriorite] = useState("");
    const [assigne, setAssigne] = useState("");
    
    const [isEditing, setIsEditing] = useState(false);
    const [currentTaskId, setCurrentTaskId] = useState(null);

    const [currentUser, setCurrentUser] = useState(null);
    const [members, setMembers] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        const connectedUser = JSON.parse(localStorage.getItem("UserConnecté"));
        if (!connectedUser) {
            alert("Vous devez être connecté pour accéder à cette page.");
            navigate("/Login");
        } else {
            setCurrentUser(connectedUser);
        }

        fetchTasks();
        fetchMembers();
    }, [navigate]);

    const fetchTasks = async ({ page = 1, limit = 2, priorite = "", status = "", all = false } = {}) => {
    try {
        let query = '';
        if (all) {
            query = '?limit=0';
        } else {
            const params = new URLSearchParams();
            params.set('page', String(page));
            params.set('limit', String(limit));
            if (priorite) params.set('priorite', priorite);
            if (status) params.set('status', status);
            query = `?${params.toString()}`;
        }
        const { data } = await API.get(`/task/getTask${query}`);
        setTasks(data);
    } catch (error) {
        console.error("Erreur lors de la récupération des tâches", error?.response?.data || error);
    }
};


    const fetchMembers = async () => {
        try {
            const { data } = await API.get('/auth/users');
            setMembers(data);
        } catch (error) {
            console.error("Erreur lors de la récupération des membres", error);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!titre || !description || !status || !priorite || !assigne) {
            return alert("Veuillez remplir tous les champs !");
        }

        const taskData = { titre, description, priorite, status, assigne };

        try {
            if (isEditing) {
                await API.put(`/task/updateTask/${currentTaskId}`, taskData);
            } else {
                await API.post('/task/createTask', taskData);
            }
            fetchTasks(); // Refresh tasks list
            resetForm();
        } catch (error) {
            console.error("Erreur lors de la soumission de la tâche", error);
        }
    };

    const handleEdit = (task) => {
        setIsEditing(true);
        setCurrentTaskId(task._id);
        setTitre(task.titre);
        setDescription(task.description);
        setPriorite(task.priorite);
        setStatus(task.status);
        setAssigne(task.assigne._id);
    };

    const handleDelete = async (taskId) => {
        try {
            const { data } = await API.delete(`/task/deleteTask/${taskId}`);
            const deletedId = data?.id || taskId;
            console.log("Suppression réussie:", deletedId);
            // Mise à jour optimiste de la liste pour éviter les confusions de pagination
            setTasks((prev) => prev.filter((t) => t._id !== deletedId));
        } catch (error) {
            console.error("Erreur lors de la suppression de la tâche", error?.response?.data || error);
            alert(error?.response?.data?.message || "Erreur lors de la suppression");
        }
    };

    const resetForm = () => {
        setTitre("");
        setDescription("");
        setStatus("");
        setPriorite("");
        setAssigne("");
        setIsEditing(false);
        setCurrentTaskId(null);
    };

    if (!currentUser) {
        return null;
    }

    return (
        <div className='container mx-auto p-4'>
            <div className="bg-white shadow-md rounded-lg p-6 mb-8">
                <h2 className="text-2xl font-bold mb-4">{isEditing ? 'Modifier la tâche' : 'Créer une nouvelle tâche'}</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <input type="text" placeholder="Titre" value={titre} onChange={(e) => setTitre(e.target.value)} className="p-2 border rounded" />
                        <input type="text" placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} className="p-2 border rounded" />
                        <select value={priorite} onChange={(e) => setPriorite(e.target.value)} className="p-2 border rounded">
                            <option value="">Priorité</option>
                            <option value="faible">Faible</option>
                            <option value="moyenne">Moyenne</option>
                            <option value="haute">Haute</option>
                        </select>
                        <select value={status} onChange={(e) => setStatus(e.target.value)} className="p-2 border rounded">
                            <option value="">Status</option>
                            <option value="a faire">À faire</option>
                            <option value="en cours">En cours</option>
                            <option value="fais">Fait</option>
                        </select>
                        <select value={assigne} onChange={(e) => setAssigne(e.target.value)} className="p-2 border rounded">
                            <option value="">Assigner à</option>
                            {members.map((member) => (
                                <option key={member._id} value={member._id}>{member.pseudo}</option>
                            ))}
                        </select>
                    </div>
                    <div className="flex justify-end space-x-4">
                        <button type="button" onClick={resetForm} className="bg-gray-500 text-white p-2 rounded-lg">Annuler</button>
                        <button type="submit" className="bg-blue-600 text-white p-2 rounded-lg">{isEditing ? 'Mettre à jour' : 'Créer'}</button>
                    </div>
                </form>

                <div className="flex space-x-4 mb-4">
                    <button onClick={() => fetchTasks({ all: true })} className="bg-green-600 text-white px-4 py-2 rounded">
                        Afficher toutes les tâches
                    </button>
                    <button onClick={() => fetchTasks()} className="bg-gray-600 text-white px-4 py-2 rounded">
                        Réinitialiser la pagination
                    </button>
                </div>

            </div>
    
          <ListTask tasks={tasks} handleEdit={handleEdit} handleDelete={handleDelete} currentUser={currentUser} />
        </div>
      )
}