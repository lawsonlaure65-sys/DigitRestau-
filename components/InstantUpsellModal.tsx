
import React from 'react';
import PlusIcon from './icons/PlusIcon';
import XCircleIcon from './icons/XCircleIcon';
import { Dish } from './data';

interface InstantUpsellModalProps {
    isOpen: boolean;
    onClose: () => void;
    onAddSuggestion: () => void;
    originalItemName: string;
    suggestion: Dish;
}

const InstantUpsellModal: React.FC<InstantUpsellModalProps> = ({ isOpen, onClose, onAddSuggestion, originalItemName, suggestion }) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[999] flex items-center justify-center p-4">
            {/* Backdrop sombre et flou */}
            <div className="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity" onClick={onClose}></div>
            
            <div className="relative bg-white w-full max-w-sm rounded-3xl shadow-2xl overflow-hidden animate-bounce-in">
                
                {/* Header avec Image Suggestion */}
                <div className="h-48 relative">
                    <img 
                        src={suggestion.imageUrl} 
                        alt={suggestion.name} 
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-stone-900/90 via-transparent to-transparent flex items-end p-6">
                        <h3 className="text-white text-2xl font-bold font-serif leading-tight">
                            Et avec votre<br/>
                            <span className="text-amber-400">{originalItemName}</span> ?
                        </h3>
                    </div>
                    <button 
                        onClick={onClose}
                        className="absolute top-4 right-4 bg-black/40 text-white rounded-full p-1 hover:bg-black/60 transition-colors"
                    >
                        <XCircleIcon className="w-8 h-8" />
                    </button>
                </div>

                {/* Contenu */}
                <div className="p-6 text-center bg-white">
                    <p className="text-stone-600 mb-6 text-sm">
                        Nos clients commandent souvent ce délicieux <strong>{suggestion.name}</strong> pour accompagner ce plat. Ne passez pas à côté !
                    </p>

                    <div className="flex flex-col gap-3">
                        <button 
                            onClick={onAddSuggestion}
                            className="w-full bg-green-600 text-white font-bold py-4 rounded-xl shadow-lg shadow-green-600/30 hover:bg-green-500 transform hover:-translate-y-1 transition-all flex items-center justify-center gap-2 text-lg"
                        >
                            <PlusIcon className="w-6 h-6" />
                            Ajouter pour {suggestion.price} F
                        </button>
                        
                        <button 
                            onClick={onClose}
                            className="w-full py-3 text-stone-400 font-semibold hover:text-stone-600 text-sm"
                        >
                            Non merci, je continue
                        </button>
                    </div>
                </div>
            </div>
            <style>{`
                @keyframes bounce-in {
                    0% { transform: scale(0.8); opacity: 0; }
                    60% { transform: scale(1.05); opacity: 1; }
                    100% { transform: scale(1); }
                }
                .animate-bounce-in {
                    animation: bounce-in 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;
                }
            `}</style>
        </div>
    );
};

export default InstantUpsellModal;
