

import React, { useState, useEffect } from 'react';
import PackageIcon from './icons/PackageIcon';
import TrashIcon from './icons/TrashIcon';
import PencilIcon from './icons/PencilIcon';
import PlusIcon from './icons/PlusIcon';
import { Box } from './data';

interface AdminBoxesPageProps {
    boxes: Box[];
    onUpdateBoxes: (boxes: Box[]) => void;
    showNotification: (message: string, type: 'success' | 'error' | 'info') => void;
}

// OPTIMISATION: Compression 500px / 0.6 pour la performance
const resizeImage = (file: File, maxWidth: number, maxHeight: number, quality: number): Promise<string> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = (event) => {
            const img = new Image();
            img.src = event.target?.result as string;
            img.onload = () => {
                const canvas = document.createElement('canvas');
                let width = img.width;
                let height = img.height;

                if (width > height) {
                    if (width > maxWidth) {
                        height *= maxWidth / width;
                        width = maxWidth;
                    }
                } else {
                    if (height > maxHeight) {
                        width *= maxHeight / height;
                        height = maxHeight;
                    }
                }

                canvas.width = width;
                canvas.height = height;
                const ctx = canvas.getContext('2d');
                if (!ctx) {
                    return reject(new Error('Could not get canvas context'));
                }
                ctx.drawImage(img, 0, 0, width, height);
                resolve(canvas.toDataURL('image/jpeg', quality));
            };
            img.onerror = reject;
        };
        reader.onerror = reject;
    });
};

const AdminBoxesPage: React.FC<AdminBoxesPageProps> = ({ boxes, onUpdateBoxes, showNotification }) => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [currentBox, setCurrentBox] = useState<Box | null>(null);
    const [boxToDelete, setBoxToDelete] = useState<Box | null>(null);
    
    const [formData, setFormData] = useState<Partial<Box>>({
        name: '',
        price: 0,
        description: '',
        imageUrl: '',
    });

    const openModal = (box: Box | null = null) => {
        setCurrentBox(box);
        if (box) {
            setFormData({ ...box });
        } else {
            setFormData({ name: '', price: 0, description: '', imageUrl: '' });
        }
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setCurrentBox(null);
    };

    const handleImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            try {
                const resizedDataUrl = await resizeImage(file, 500, 500, 0.6);
                setFormData(prev => ({...prev, imageUrl: resizedDataUrl}));
            } catch (error) {
                console.error("Erreur image:", error);
            }
        }
    };

    const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        
        const boxData = {
            name: formData.name || '',
            price: Number(formData.price),
            description: formData.description || '',
            imageUrl: formData.imageUrl || '',
        };

        if (currentBox) {
            const updatedBoxes = boxes.map(b => b.id === currentBox.id ? { ...currentBox, ...boxData } : b);
            onUpdateBoxes(updatedBoxes);
            showNotification(`La box "${boxData.name}" a été mise à jour.`, 'success');
        } else {
            const newBox: Box = { ...boxData, id: `b${Date.now()}` };
            onUpdateBoxes([newBox, ...boxes]);
            showNotification(`La box "${boxData.name}" a été ajoutée.`, 'success');
        }
        closeModal();
    };

    const openDeleteConfirm = (box: Box) => {
        setBoxToDelete(box);
    };

    const closeDeleteConfirm = () => {
        setBoxToDelete(null);
    };

    const handleDelete = () => {
        if (boxToDelete) {
            const updatedBoxes = boxes.filter(b => b.id !== boxToDelete.id);
            onUpdateBoxes(updatedBoxes);
            showNotification(`La box "${boxToDelete.name}" a été supprimée.`, 'success');
            closeDeleteConfirm();
        }
    };

    const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
        e.currentTarget.src = "https://via.placeholder.com/150?text=No+Image"; 
        e.currentTarget.onerror = null;
    };

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold font-serif text-stone-900">Gestion des Boxs</h1>
                <button 
                    onClick={() => openModal()}
                    className="flex items-center space-x-2 bg-amber-700 text-white font-bold py-2 px-4 rounded-lg hover:bg-amber-800 transition duration-300 shadow"
                >
                    <PlusIcon className="w-5 h-5" />
                    <span>Ajouter une Box</span>
                </button>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-lg">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b">
                                <th className="p-4">Image</th>
                                <th className="p-4">Nom</th>
                                <th className="p-4">Prix</th>
                                <th className="p-4">Description</th>
                                <th className="p-4">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {boxes.map(box => (
                                <tr key={box.id} className="border-b hover:bg-stone-50">
                                    <td className="p-4">
                                        {box.imageUrl ? (
                                            <img 
                                                src={box.imageUrl} 
                                                alt={box.name} 
                                                onError={handleImageError}
                                                className="w-12 h-12 object-cover rounded-md" 
                                            />
                                        ) : (
                                            <div className="w-12 h-12 bg-gray-200 rounded-md flex items-center justify-center text-gray-400">
                                                <PackageIcon className="w-6 h-6" />
                                            </div>
                                        )}
                                    </td>
                                    <td className="p-4 font-semibold">{box.name}</td>
                                    <td className="p-4">{box.price.toLocaleString('fr-FR')} CFA</td>
                                    <td className="p-4 text-sm text-gray-600 max-w-sm truncate">{box.description}</td>
                                    <td className="p-4">
                                        <div className="flex space-x-2">
                                            <button onClick={() => openModal(box)} className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-100 rounded-full"><PencilIcon className="w-5 h-5"/></button>
                                            <button onClick={() => openDeleteConfirm(box)} className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-100 rounded-full"><TrashIcon className="w-5 h-5"/></button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {isModalOpen && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-lg overflow-y-auto max-h-[90vh]">
                        <h3 className="text-lg font-bold text-gray-900 mb-4">{currentBox ? 'Modifier la Box' : 'Ajouter une nouvelle Box'}</h3>
                        <form onSubmit={handleFormSubmit} className="space-y-4">
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium text-gray-700">Nom de la Box</label>
                                <input 
                                    type="text" 
                                    id="name" 
                                    value={formData.name} 
                                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                                    required 
                                    className="mt-1 block w-full border-gray-300 rounded-md shadow-sm p-2 border"
                                />
                            </div>
                            <div>
                                <label htmlFor="price" className="block text-sm font-medium text-gray-700">Prix (CFA)</label>
                                <input 
                                    type="number" 
                                    id="price" 
                                    value={formData.price}
                                    onChange={(e) => setFormData({...formData, price: parseFloat(e.target.value)})}
                                    required 
                                    className="mt-1 block w-full border-gray-300 rounded-md shadow-sm p-2 border"
                                />
                            </div>
                            <div>
                                <label htmlFor="description" className="block text-sm font-medium text-gray-700">Description</label>
                                <textarea 
                                    id="description" 
                                    value={formData.description}
                                    onChange={(e) => setFormData({...formData, description: e.target.value})}
                                    required 
                                    rows={3} 
                                    className="mt-1 block w-full border-gray-300 rounded-md shadow-sm p-2 border"
                                ></textarea>
                            </div>
                            
                            <div>
                                <label className="block text-sm font-medium text-stone-700">Image de la Box</label>
                                {formData.imageUrl && <img src={formData.imageUrl} alt="Aperçu" className="mt-2 w-full h-32 object-cover rounded-md border" />}
                                <div className="mt-2">
                                    <input type="file" id="boxImageUpload" accept="image/*" onChange={handleImageChange} className="hidden" />
                                    <label htmlFor="boxImageUpload" className="cursor-pointer bg-white py-2 px-3 border border-gray-300 rounded-md shadow-sm text-sm leading-4 font-medium text-stone-700 hover:bg-stone-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-600">
                                        Choisir une image
                                    </label>
                                </div>
                            </div>

                            <div className="mt-6 flex justify-end space-x-3">
                                <button type="button" onClick={closeModal} className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300">Annuler</button>
                                <button type="submit" className="px-4 py-2 bg-amber-700 text-white rounded-md hover:bg-amber-800">{currentBox ? 'Sauvegarder' : 'Ajouter'}</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {boxToDelete && (
                 <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-md">
                        <h3 className="text-lg font-bold text-gray-900">Confirmer la Suppression</h3>
                        <p className="mt-2 text-sm text-gray-600">
                           Êtes-vous sûr de vouloir supprimer la box <strong>{boxToDelete.name}</strong> ?
                        </p>
                        <div className="mt-6 flex justify-end space-x-3">
                            <button onClick={closeDeleteConfirm} className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300">Annuler</button>
                            <button onClick={handleDelete} className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700">Supprimer</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminBoxesPage;