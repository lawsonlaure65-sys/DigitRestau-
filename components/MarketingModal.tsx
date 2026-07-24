
import React, { useState, useEffect } from 'react';
import XCircleIcon from './icons/XCircleIcon';
import GiftIcon from './icons/GiftIcon';

interface MarketingModalProps {
    onClose: () => void;
}

const MarketingModal: React.FC<MarketingModalProps> = ({ onClose }) => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        // Animation d'entrée douce
        const timer = setTimeout(() => setIsVisible(true), 100);
        return () => clearTimeout(timer);
    }, []);

    return (
        <div className={`fixed inset-0 z-[80] flex items-center justify-center p-4 transition-opacity duration-500 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
            <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose}></div>
            
            <div className={`relative bg-white w-full max-w-sm rounded-3xl shadow-2xl overflow-hidden transform transition-all duration-500 ${isVisible ? 'scale-100 translate-y-0' : 'scale-90 translate-y-10'}`}>
                
                {/* Image Gourmande */}
                <div className="h-40 bg-stone-200 relative">
                    <img 
                        src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800" 
                        alt="Offre Spéciale" 
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-stone-900/80 to-transparent flex items-end p-6">
                        <span className="bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest animate-pulse shadow-lg border border-red-400">
                            Offre Limitée 🔥
                        </span>
                    </div>
                    <button 
                        onClick={onClose}
                        className="absolute top-4 right-4 bg-black/30 hover:bg-black/50 text-white rounded-full p-1 backdrop-blur transition-colors"
                    >
                        <XCircleIcon className="w-6 h-6" />
                    </button>
                </div>

                {/* Contenu */}
                <div className="p-8 text-center bg-white relative overflow-hidden">
                    {/* Confettis décoratifs CSS */}
                    <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-10 bg-[radial-gradient(circle,_#ea580c_2px,_transparent_2.5px)] bg-[length:20px_20px]"></div>

                    <h3 className="text-3xl font-bold font-serif text-stone-900 mb-2">
                        -5% <span className="text-lg font-sans font-medium text-stone-500">sur votre 1ère commande !</span>
                    </h3>
                    <p className="text-stone-600 mb-6 text-sm leading-relaxed">
                        Bienvenue chez DigitRestau ! Profitez d'une petite réduction pour goûter à nos délices.
                    </p>

                    <div className="bg-orange-50 border-2 border-dashed border-orange-200 rounded-xl p-3 mb-6 relative group cursor-pointer hover:border-orange-400 transition-colors">
                        <p className="text-xs text-stone-400 uppercase tracking-widest font-bold mb-1">Votre Code Promo</p>
                        <p className="text-2xl font-black text-orange-600 font-mono tracking-wider group-hover:scale-110 transition-transform">BIENVENUE5</p>
                    </div>

                    <button 
                        onClick={onClose}
                        className="w-full bg-sunset-gradient text-white font-bold py-4 rounded-xl shadow-lg shadow-orange-500/30 hover:shadow-orange-500/50 transform hover:-translate-y-1 transition-all flex items-center justify-center gap-2"
                    >
                        <GiftIcon className="w-5 h-5" />
                        J'en profite maintenant
                    </button>
                </div>
            </div>
        </div>
    );
};

export default MarketingModal;
