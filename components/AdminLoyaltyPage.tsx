
import React, { useState } from 'react';
import { LoyaltyReward } from './data';
import TicketIcon from './icons/TicketIcon';
import PencilIcon from './icons/PencilIcon';
import TrashIcon from './icons/TrashIcon';
import PlusIcon from './icons/PlusIcon';

interface AdminLoyaltyPageProps {
    rewards: LoyaltyReward[];
    onUpdateRewards: (rewards: LoyaltyReward[]) => void;
}

const AdminLoyaltyPage: React.FC<AdminLoyaltyPageProps> = ({ rewards, onUpdateRewards }) => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [currentReward, setCurrentReward] = useState<LoyaltyReward | null>(null);
    const [formData, setFormData] = useState<Partial<LoyaltyReward>>({
        name: '',
        cost: 0,
        description: '',
        type: 'item'
    });

    const openModal = (reward: LoyaltyReward | null = null) => {
        setCurrentReward(reward);
        if (reward) {
            setFormData({ ...reward });
        } else {
            setFormData({ name: '', cost: 100, description: '', type: 'item' });
        }
        setIsModalOpen(true);
    };

    const handleFormSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const rewardData = {
            name: formData.name || '',
            cost: Number(formData.cost),
            description: formData.description || '',
            type: formData.type || 'item'
        } as LoyaltyReward;

        if (currentReward) {
            const updated = rewards.map(r => r.id === currentReward.id ? { ...currentReward, ...rewardData } : r);
            onUpdateRewards(updated);
        } else {
            const newReward = { ...rewardData, id: `rew-${Date.now()}` };
            onUpdateRewards([...rewards, newReward]);
        }
        setIsModalOpen(false);
    };

    const handleDelete = (id: string) => {
        if (confirm('Supprimer cette récompense ?')) {
            onUpdateRewards(rewards.filter(r => r.id !== id));
        }
    };

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold font-serif text-stone-900">Programme Fidélité</h1>
                <button 
                    onClick={() => openModal()}
                    className="flex items-center space-x-2 bg-amber-700 text-white font-bold py-2 px-4 rounded-lg hover:bg-amber-800 shadow"
                >
                    <PlusIcon className="w-5 h-5" />
                    <span>Ajouter Récompense</span>
                </button>
            </div>

            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-stone-100 border-b border-stone-200">
                        <tr>
                            <th className="p-4 text-stone-600 font-bold text-sm">Nom</th>
                            <th className="p-4 text-stone-600 font-bold text-sm">Coût (Points)</th>
                            <th className="p-4 text-stone-600 font-bold text-sm">Type</th>
                            <th className="p-4 text-stone-600 font-bold text-sm">Description</th>
                            <th className="p-4 text-stone-600 font-bold text-sm">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {rewards.map(reward => (
                            <tr key={reward.id} className="border-b border-stone-100 hover:bg-stone-50">
                                <td className="p-4 font-bold text-stone-800">{reward.name}</td>
                                <td className="p-4">
                                    <span className="bg-amber-100 text-amber-800 px-2 py-1 rounded font-bold text-xs">{reward.cost} PTS</span>
                                </td>
                                <td className="p-4 text-sm">{reward.type === 'discount' ? 'Réduction' : 'Article Offert'}</td>
                                <td className="p-4 text-stone-500 text-sm">{reward.description}</td>
                                <td className="p-4 flex gap-2">
                                    <button onClick={() => openModal(reward)} className="p-2 text-stone-400 hover:text-blue-600 hover:bg-blue-50 rounded-full transition">
                                        <PencilIcon className="w-4 h-4" />
                                    </button>
                                    <button onClick={() => handleDelete(reward.id)} className="p-2 text-stone-400 hover:text-red-600 hover:bg-red-50 rounded-full transition">
                                        <TrashIcon className="w-4 h-4" />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {isModalOpen && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-xl shadow-xl p-6 w-full max-w-md">
                        <h3 className="text-xl font-bold mb-4">{currentReward ? 'Modifier' : 'Ajouter'} une récompense</h3>
                        <form onSubmit={handleFormSubmit} className="space-y-4">
                            <div>
                                <label className="block text-sm font-bold text-stone-600 mb-1">Nom</label>
                                <input type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} required className="w-full border rounded p-2" placeholder="Ex: Jus offert" />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-stone-600 mb-1">Coût en points</label>
                                <input type="number" value={formData.cost} onChange={e => setFormData({...formData, cost: Number(e.target.value)})} required className="w-full border rounded p-2" />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-stone-600 mb-1">Type</label>
                                <select value={formData.type} onChange={e => setFormData({...formData, type: e.target.value as any})} className="w-full border rounded p-2">
                                    <option value="item">Article (Plat/Boisson)</option>
                                    <option value="discount">Réduction (%)</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-stone-600 mb-1">Description</label>
                                <textarea value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} required className="w-full border rounded p-2" rows={2}></textarea>
                            </div>
                            <div className="flex justify-end gap-2 mt-6">
                                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-stone-500 hover:bg-stone-100 rounded">Annuler</button>
                                <button type="submit" className="px-4 py-2 bg-amber-600 text-white rounded hover:bg-amber-700 font-bold">Sauvegarder</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminLoyaltyPage;
