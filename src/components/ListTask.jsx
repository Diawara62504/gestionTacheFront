export default function ListTask({ tasks, handleEdit, handleDelete, currentUser }) {

    const priorityConfig = {
        haute: { color: 'bg-red-500', label: 'Haute' },
        moyenne: { color: 'bg-yellow-500', label: 'Moyenne' },
        faible: { color: 'bg-green-500', label: 'Faible' },
    };

    const statusConfig = {
        'a faire': { color: 'bg-gray-500', label: 'À faire' },
        'en cours': { color: 'bg-blue-500', label: 'En cours' },
        fais: { color: 'bg-green-700', label: 'Fait' },
    };

    return (
        <div className="container mx-auto p-4">
            <h1 className="text-3xl font-bold text-center mb-8">Liste des tâches</h1>
            {tasks && tasks.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {tasks.map((task) => {
                        const priority = priorityConfig[task.priorite] || {};
                        const status = statusConfig[task.status] || {};
                        const canModify = currentUser?.role === 'admin';

                        return (
                            <div key={task._id} className="bg-white shadow-lg rounded-lg p-6 flex flex-col justify-between transform hover:scale-105 transition-transform duration-300">
                                <div>
                                    <div className="flex justify-between items-start mb-4">
                                        <h3 className="text-xl font-bold text-gray-800">{task.titre}</h3>
                                        <span className={`px-3 py-1 text-sm text-white rounded-full ${priority.color}`}>{priority.label}</span>
                                    </div>
                                    <p className="text-gray-600 mb-4">{task.description}</p>
                                    <div className="text-sm text-gray-500 mb-4">
                                        <div className="flex items-center mb-2">
                                            <span className="font-bold mr-2">Assigné à:</span>
                                            <span>{task.assigne?.pseudo || 'Non assigné'}</span>
                                        </div>
                                        <div className="flex items-center">
                                            <span className="font-bold mr-2">Créé par:</span>
                                            <span>{task.createdBy?.pseudo || 'Inconnu'}</span>
                                        </div>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <span className={`px-3 py-1 text-sm text-white rounded-full ${status.color}`}>{status.label}</span>
                                    </div>
                                </div>
                                {canModify && (
                                    <div className="flex justify-end space-x-3 mt-6">
                                        <button onClick={() => handleEdit(task)} className="text-blue-500 hover:text-blue-700 font-semibold">Modifier</button>
                                        <button onClick={() => handleDelete(task._id)} className="text-red-500 hover:text-red-700 font-semibold">Supprimer</button>
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>
            ) : (
                <div className="text-center text-gray-500 mt-8">
                    <p className="text-xl">Aucune tâche pour le moment.</p>
                    <p>Créez une nouvelle tâche pour commencer!</p>
                </div>
            )}
        </div>
    )
}