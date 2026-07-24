
import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Dish } from './data';
import PlusIcon from './icons/PlusIcon';
import CartIcon from './icons/CartIcon';
import StarRating from './StarRating';
import CheckCircleIcon from './icons/CheckCircleIcon';
import StarIcon from './icons/StarIcon';
import EyeIcon from './icons/EyeIcon';
import ShareIcon from './icons/ShareIcon';
import DietaryBadges from './DietaryBadges';

interface DishCardProps {
    dish: Dish;
    onAddToCart: (dish: Dish, quantity: number, instructions: string) => void;
    onDishClick: (dish: Dish) => void;
    isFavorite?: boolean;
    onToggleFavorite?: (dishId: string, e: React.MouseEvent) => void;
}

const DishCard: React.FC<DishCardProps> = ({ dish, onAddToCart, onDishClick, isFavorite = false, onToggleFavorite }) => {
    const [added, setAdded] = useState(false);
    const [copied, setCopied] = useState(false);

    const handleQuickBuy = (e: React.MouseEvent) => {
        e.stopPropagation(); 
        onAddToCart(dish, 1, '');
        setAdded(true);
        setTimeout(() => setAdded(false), 2000); 
    };

    const handleShare = async (e: React.MouseEvent) => {
        e.stopPropagation();
        
        const shareData = {
            title: `DigitRestau - ${dish.name}`,
            text: `Découvrez le succulent plat "${dish.name}" (${dish.price.toLocaleString('fr-FR')} CFA) sur DigitRestau Niamey !`,
            url: window.location.origin + window.location.pathname + `?plat=${encodeURIComponent(dish.name)}`
        };

        if (navigator.share && navigator.canShare && navigator.canShare(shareData)) {
            try {
                await navigator.share(shareData);
            } catch (err) {
                // User cancelled or share failed silently
            }
        } else {
            try {
                const textToCopy = `${shareData.title}\n${shareData.text}\n${shareData.url}`;
                await navigator.clipboard.writeText(textToCopy);
                setCopied(true);
                setTimeout(() => setCopied(false), 2500);
            } catch (err) {
                console.error("Impossible de copier dans le presse-papier", err);
            }
        }
    };

    const handleCardClick = () => {
        onDishClick(dish);
    };
    
    const averageRating = dish.reviews && dish.reviews.length > 0
        ? dish.reviews.reduce((sum, review) => sum + review.rating, 0) / dish.reviews.length
        : 0;

    const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
        e.currentTarget.src = "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80"; 
        e.currentTarget.onerror = null; 
    };

    return (
        <motion.div 
            layout
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
            transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
            whileHover={{ y: -6, transition: { duration: 0.25, ease: 'easeOut' } }}
            className="bg-white border border-gray-200/90 rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-shadow duration-300 group flex flex-col cursor-pointer relative"
            onClick={handleCardClick}
        >
            <div className="overflow-hidden relative h-56">
                <img 
                    src={dish.imageUrl} 
                    alt={dish.name} 
                    onError={handleImageError}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out" 
                />
                
                {/* Badge Catégorie */}
                <div className="absolute top-3 right-3 z-20 bg-white/95 backdrop-blur text-stone-800 text-xs font-bold px-2.5 py-1 rounded shadow-sm border border-gray-200">
                    {dish.category}
                </div>

                {/* Badge Plat du Jour */}
                {dish.isDailySpecial && (
                    <div className="absolute top-3 left-3 z-20 bg-yellow-400 text-red-900 text-xs font-bold px-3 py-1 rounded-full shadow-md flex items-center gap-1 border border-yellow-500">
                        <StarIcon className="w-3 h-3" />
                        <span className="tracking-wider">PLAT DU JOUR</span>
                    </div>
                )}

                {/* Bouton Favoris flottant */}
                {onToggleFavorite && (
                    <motion.button
                        whileHover={{ scale: 1.15 }}
                        whileTap={{ scale: 0.85 }}
                        onClick={(e) => onToggleFavorite(dish.id, e)}
                        title={isFavorite ? "Retirer des favoris" : "Ajouter aux favoris"}
                        className={`absolute bottom-3 left-3 z-20 p-2.5 rounded-full shadow-md backdrop-blur transition-all duration-300 ${
                            isFavorite
                            ? 'bg-red-500 text-white shadow-red-500/40'
                            : 'bg-white/90 text-stone-600 hover:bg-red-50 hover:text-red-500'
                        }`}
                    >
                        <svg className="w-5 h-5" fill={isFavorite ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.684a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                        </svg>
                    </motion.button>
                )}

                {/* Bouton Partager flottant */}
                <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={handleShare}
                    title="Partager ce plat"
                    className={`absolute bottom-3 right-3 z-20 p-2.5 rounded-full shadow-md backdrop-blur transition-all duration-300 ${
                        copied 
                        ? 'bg-green-600 text-white font-bold scale-110' 
                        : 'bg-white/90 text-stone-700 hover:bg-orange-600 hover:text-white'
                    }`}
                >
                    {copied ? (
                        <CheckCircleIcon className="w-4 h-4" />
                    ) : (
                        <ShareIcon className="w-4 h-4" />
                    )}
                </motion.button>

                {/* Quick Buy Overlay on Hover */}
                <div className="absolute inset-0 bg-stone-900/40 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2 z-30 p-4">
                    <motion.button 
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={handleQuickBuy}
                        disabled={added}
                        className={`flex items-center gap-1.5 px-3.5 py-2.5 rounded-full text-xs font-bold shadow-lg transition-all duration-300 ${
                            added 
                            ? 'bg-green-600 text-white' 
                            : 'bg-orange-600 text-white hover:bg-orange-500'
                        }`}
                        title="Acheter directement sans ouvrir le détail"
                    >
                        {added ? <CheckCircleIcon className="w-4 h-4" /> : <CartIcon className="w-4 h-4" />}
                        <span>{added ? 'Ajouté !' : '⚡ Achat Rapide'}</span>
                    </motion.button>

                    <motion.button 
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={(e) => { e.stopPropagation(); onDishClick(dish); }}
                        className="flex items-center gap-1.5 px-3 py-2.5 rounded-full text-xs font-bold bg-white/90 text-stone-800 hover:bg-white shadow-lg transition-all"
                        title="Voir la fiche complète"
                    >
                        <EyeIcon className="w-4 h-4 text-stone-600" />
                        <span>Détails</span>
                    </motion.button>

                    <motion.button 
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={handleShare}
                        className={`flex items-center gap-1 px-3 py-2.5 rounded-full text-xs font-bold shadow-lg transition-all ${
                            copied ? 'bg-green-600 text-white' : 'bg-white/90 text-stone-800 hover:bg-stone-100'
                        }`}
                        title="Partager le plat"
                    >
                        {copied ? <CheckCircleIcon className="w-4 h-4" /> : <ShareIcon className="w-4 h-4 text-orange-600" />}
                        <span>{copied ? 'Copié !' : 'Partager'}</span>
                    </motion.button>
                </div>
            </div>
            <div className="p-6 flex flex-col flex-grow relative z-20">
                {/* Titre : Gris Foncé presque noir pour lisibilité max */}
                <div className="flex justify-between items-start mb-2 gap-2">
                    <h3 className="text-xl font-bold font-serif text-stone-900 group-hover:text-orange-600 transition-colors">{dish.name}</h3>
                </div>
                
                {dish.reviews && dish.reviews.length > 0 && (
                    <div className="flex items-center space-x-2 mb-2">
                        <StarRating rating={averageRating} />
                        <span className="text-xs text-stone-500 font-medium">({dish.reviews.length})</span>
                    </div>
                )}
                
                {/* Description : Gris moyen, très lisible */}
                <p className="text-stone-600 text-sm flex-grow line-clamp-2 mb-2 font-normal leading-relaxed">{dish.description}</p>
                
                {/* Badges Diététiques */}
                <DietaryBadges tags={dish.tags} allergens={dish.allergens} compact={true} />
                
                <div className="mt-auto flex justify-between items-center pt-4 border-t border-gray-100 gap-2">
                    {/* Prix : Orange Vibrant pour attirer l'oeil */}
                    <div className="flex flex-col">
                        <span className="text-xl font-bold text-orange-600 leading-tight">
                            {dish.price.toLocaleString('fr-FR')} <span className="text-xs font-normal text-stone-500">CFA</span>
                        </span>
                    </div>
                    
                    {/* Bouton Achat Rapide */}
                    <motion.button 
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.92 }}
                        onClick={handleQuickBuy}
                        disabled={added}
                        title="Ajouter directement au panier"
                        className={`flex items-center justify-center px-3.5 py-2.5 text-xs font-bold rounded-full transition-all duration-300 shadow-md ${
                            added 
                            ? 'bg-green-600 text-white' 
                            : 'bg-stone-900 text-white hover:bg-orange-600 hover:shadow-orange-500/30'
                        }`}
                    >
                        {added ? (
                            <motion.div initial={{ scale: 0.8 }} animate={{ scale: 1 }} className="flex items-center">
                                <CheckCircleIcon className="w-4 h-4 mr-1.5" />
                                <span>Ajouté</span>
                            </motion.div>
                        ) : (
                            <>
                                <CartIcon className="w-4 h-4 mr-1.5 text-orange-400 group-hover:text-white" />
                                <span>Achat Rapide</span>
                            </>
                        )}
                    </motion.button>
                </div>
            </div>
        </motion.div>
    );
};

export default DishCard;
