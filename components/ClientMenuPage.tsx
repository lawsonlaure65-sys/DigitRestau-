
import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Dish, User, Review } from './data';
import MenuIcon from './icons/MenuIcon';
import DishCard from './DishCard';
import DishDetailModal from './DishDetailModal';

interface ClientMenuPageProps {
    dishes: Dish[];
    addToCart: (dish: Dish, quantity: number, instructions: string) => void;
    currentUser: User | null;
    addReview: (dishId: string, review: Omit<Review, 'id'>) => void;
    editReview: (dishId: string, review: Review) => void;
    deleteReview: (dishId: string, reviewId: string) => void;
    favorites?: string[];
    onToggleFavorite?: (dishId: string, e?: React.MouseEvent) => void;
}

const ClientMenuPage: React.FC<ClientMenuPageProps> = ({ dishes, addToCart, currentUser, addReview, editReview, deleteReview, favorites = [], onToggleFavorite }) => {
    const [selectedDish, setSelectedDish] = useState<Dish | null>(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [activeCategory, setActiveCategory] = useState('Tout');
    const [activeFilters, setActiveFilters] = useState<Set<string>>(new Set());
    const [excludeAllergens, setExcludeAllergens] = useState<Set<string>>(new Set());

    const favoritesSet = useMemo(() => new Set(favorites), [favorites]);

    const toggleFilter = (filter: string) => {
        const newFilters = new Set(activeFilters);
        if (newFilters.has(filter)) {
            newFilters.delete(filter);
        } else {
            newFilters.add(filter);
        }
        setActiveFilters(newFilters);
    };
    
    const filteredDishes = useMemo(() => {
        let result = dishes;
        if (searchTerm) {
            const lowerTerm = searchTerm.toLowerCase();
            result = result.filter(d => 
                d.name.toLowerCase().includes(lowerTerm) || 
                d.description.toLowerCase().includes(lowerTerm) ||
                d.category.toLowerCase().includes(lowerTerm) ||
                d.tags?.some(t => t.toLowerCase().includes(lowerTerm)) ||
                d.allergens?.some(a => a.toLowerCase().includes(lowerTerm))
            );
        }
        if (activeFilters.size > 0) {
            if (activeFilters.has('Favoris')) result = result.filter(d => favoritesSet.has(d.id));
            if (activeFilters.has('Plat du jour')) result = result.filter(d => d.isDailySpecial);
            if (activeFilters.has('Spécialité Maison')) result = result.filter(d => d.tags?.includes('Spécialité'));
            if (activeFilters.has('Petits Prix')) result = result.filter(d => d.price <= 3000);
            if (activeFilters.has('Épicé')) result = result.filter(d => d.tags?.includes('Épicé'));
            if (activeFilters.has('Végétarien')) result = result.filter(d => d.tags?.includes('Végétarien'));
            if (activeFilters.has('Halal')) result = result.filter(d => d.tags?.includes('Halal'));
            if (activeFilters.has('Sans Gluten')) result = result.filter(d => d.tags?.includes('Sans Gluten') || !d.allergens?.includes('Gluten'));
            if (activeFilters.has('Light')) result = result.filter(d => d.tags?.includes('Light'));
        }
        if (excludeAllergens.size > 0) {
            result = result.filter(d => {
                if (!d.allergens) return true;
                return !d.allergens.some(allergen => excludeAllergens.has(allergen));
            });
        }
        return result;
    }, [dishes, searchTerm, activeFilters, excludeAllergens]);

    const menuByCategory = useMemo(() => {
        return filteredDishes.reduce((acc, dish) => {
            const category = dish.category || 'Autres';
            if (!acc[category]) acc[category] = [];
            acc[category].push(dish);
            return acc;
        }, {} as Record<string, Dish[]>);
    }, [filteredDishes]);
    
    const categoryOrder = ['Entrée', 'Plat Africain', 'Plat Européen', 'Boisson', 'Dessert'];
    
    const categories = Object.keys(menuByCategory).sort((a, b) => {
        const idxA = categoryOrder.indexOf(a);
        const idxB = categoryOrder.indexOf(b);
        if (idxA !== -1 && idxB !== -1) return idxA - idxB;
        if (idxA !== -1) return -1;
        if (idxB !== -1) return 1;
        return a.localeCompare(b);
    });

    const handleDishClick = (dish: Dish) => setSelectedDish(dish);
    const closeModal = () => setSelectedDish(null);
    
    const scrollToCategory = (category: string) => {
        setActiveCategory(category);
        const element = document.getElementById(category.toLowerCase().replace(/\s/g, '-'));
        if (element) element.scrollIntoView({ behavior: 'smooth' });
    };
    
    const FilterChip = ({ label, icon, isActive, onClick }: { label: string, icon: string, isActive: boolean, onClick: () => void }) => (
         <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onClick}
            className={`whitespace-nowrap px-4 py-1.5 rounded-full text-xs font-bold transition-all duration-300 border flex items-center gap-2 ${
                isActive 
                ? 'bg-stone-800 text-white border-stone-800 shadow-md ring-2 ring-stone-800/20' 
                : 'bg-white text-stone-600 border-gray-200 hover:border-orange-400 hover:text-orange-600'
            }`}
        >
            <span>{icon}</span>
            {label}
        </motion.button>
    );

    return (
        <section id="menu" className="pt-28 pb-10 min-h-screen bg-stone-50">
            <div className="container mx-auto px-6">
                <motion.div 
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, ease: 'easeOut' }}
                    className="text-center mb-12"
                >
                    <motion.div 
                        whileHover={{ rotate: 10, scale: 1.05 }}
                        className="inline-block bg-white p-4 rounded-full mb-4 border border-gray-200 shadow-lg cursor-pointer"
                    >
                        <MenuIcon className="w-10 h-10 text-orange-600" />
                    </motion.div>
                    {/* Titre Noir/Gris Foncé */}
                    <h2 className="text-4xl font-bold font-serif text-stone-900 mb-4 tracking-tight">La Carte</h2>
                    <p className="text-lg text-stone-600 max-w-2xl mx-auto mb-3">
                        Fusion gastronomique et excellence culinaire.
                    </p>
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2, duration: 0.4 }}
                        className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-orange-100/80 border border-orange-200 rounded-full text-xs font-semibold text-orange-800 shadow-sm"
                    >
                        <motion.span animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 2 }}>⚡</motion.span>
                        <span>Astuce : Utilisez le bouton <strong>Achat Rapide</strong> sur chaque plat pour l'ajouter directement au panier !</span>
                    </motion.div>
                </motion.div>

                 {/* Barre de Contrôles (Sticky) */}
                 <div className="sticky top-20 z-30 bg-stone-50/95 backdrop-blur-xl py-4 -mx-6 px-6 mb-12 border-b border-gray-200 shadow-sm">
                     <div className="container mx-auto flex flex-col gap-4">
                         {/* Recherche */}
                        <div className="relative max-w-lg mx-auto w-full group flex flex-col items-center gap-2">
                            <div className="relative w-full">
                                <input
                                    type="text"
                                    placeholder="Rechercher un plat, ingrédient ou régime..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className="w-full pl-12 pr-10 py-3 bg-white border border-gray-300 rounded-full text-stone-800 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-orange-500 shadow-sm transition-all"
                                />
                                <svg className="w-6 h-6 text-stone-400 absolute left-4 top-1/2 transform -translate-y-1/2 group-hover:text-orange-500 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                                </svg>
                                {searchTerm && (
                                    <button
                                        onClick={() => setSearchTerm('')}
                                        className="absolute right-3.5 top-1/2 transform -translate-y-1/2 text-stone-400 hover:text-stone-700 bg-stone-100 rounded-full p-1 transition"
                                        title="Effacer la recherche"
                                    >
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                        </svg>
                                    </button>
                                )}
                            </div>
                            
                            {(searchTerm || activeFilters.size > 0) && (
                                <div className="text-xs font-semibold text-stone-600 bg-orange-50 border border-orange-200 px-3 py-1 rounded-full animate-fade-in flex items-center gap-2">
                                    <span>🔍 <strong>{filteredDishes.length}</strong> plat(s) trouvé(s)</span>
                                    <button
                                        onClick={() => { setSearchTerm(''); setActiveFilters(new Set()); setExcludeAllergens(new Set()); }}
                                        className="text-orange-700 underline font-bold hover:text-orange-900 ml-1"
                                    >
                                        Réinitialiser
                                    </button>
                                </div>
                            )}
                        </div>

                        {/* Catégories Principales */}
                        <div className="flex space-x-3 overflow-x-auto pb-1 scrollbar-hide justify-start md:justify-center">
                             <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => { setActiveCategory('Tout'); window.scrollTo({top:0, behavior:'smooth'})}}
                                className={`whitespace-nowrap px-6 py-2 rounded-full text-sm font-bold transition-all duration-300 border ${
                                    activeCategory === 'Tout' 
                                    ? 'bg-orange-600 text-white border-orange-600 shadow-md ring-2 ring-orange-500/20' 
                                    : 'bg-white text-stone-600 border-gray-200 hover:text-orange-700 hover:border-orange-400'
                                }`}
                             >
                                Tout voir
                            </motion.button>
                            {categories.map(category => (
                                <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    key={category}
                                    onClick={() => scrollToCategory(category)}
                                    className={`whitespace-nowrap px-6 py-2 rounded-full text-sm font-bold transition-all duration-300 border ${
                                        activeCategory === category 
                                        ? 'bg-orange-600 text-white border-orange-600 shadow-md ring-2 ring-orange-500/20' 
                                        : 'bg-white text-stone-600 border-gray-200 hover:text-orange-700 hover:border-orange-400'
                                    }`}
                                >
                                    {category}
                                </motion.button>
                            ))}
                        </div>
                        
                        {/* Filtres Spéciaux & Badges Diététiques */}
                        <div className="flex flex-wrap gap-2.5 justify-center pt-2 border-t border-gray-200">
                            <FilterChip label={`Favoris (${favorites.length})`} icon="❤️" isActive={activeFilters.has('Favoris')} onClick={() => toggleFilter('Favoris')} />
                            <FilterChip label="Plat du jour" icon="⭐" isActive={activeFilters.has('Plat du jour')} onClick={() => toggleFilter('Plat du jour')} />
                            <FilterChip label="Spécialités" icon="🏠" isActive={activeFilters.has('Spécialité Maison')} onClick={() => toggleFilter('Spécialité Maison')} />
                            <FilterChip label="Végétarien" icon="🌿" isActive={activeFilters.has('Végétarien')} onClick={() => toggleFilter('Végétarien')} />
                            <FilterChip label="Halal" icon="🌙" isActive={activeFilters.has('Halal')} onClick={() => toggleFilter('Halal')} />
                            <FilterChip label="Sans Gluten" icon="🌾" isActive={activeFilters.has('Sans Gluten')} onClick={() => toggleFilter('Sans Gluten')} />
                            <FilterChip label="Épicé" icon="🌶️" isActive={activeFilters.has('Épicé')} onClick={() => toggleFilter('Épicé')} />
                            <FilterChip label="Light" icon="🥗" isActive={activeFilters.has('Light')} onClick={() => toggleFilter('Light')} />
                            <FilterChip label="Petits Prix" icon="💰" isActive={activeFilters.has('Petits Prix')} onClick={() => toggleFilter('Petits Prix')} />
                        </div>
                     </div>
                  </div>

                <div className="space-y-20">
                    <AnimatePresence mode="popLayout">
                        {categories.map((category) => (
                            <motion.div 
                                key={category} 
                                id={category.toLowerCase().replace(/\s/g, '-')} 
                                className="scroll-mt-64"
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                transition={{ duration: 0.4 }}
                            >
                                <div className="flex items-center gap-4 mb-8">
                                    <div className="h-px flex-1 bg-gray-200"></div>
                                    {/* Titre Catégorie Noir */}
                                    <h3 className="text-3xl font-bold font-serif text-stone-900 text-center tracking-tight">
                                        {category}
                                    </h3>
                                    <div className="h-px flex-1 bg-gray-200"></div>
                                </div>
                                
                                <motion.div 
                                    layout
                                    className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
                                >
                                    <AnimatePresence>
                                        {menuByCategory[category].map((dish) => (
                                            <DishCard 
                                                key={dish.id} 
                                                dish={dish} 
                                                onAddToCart={addToCart}
                                                onDishClick={handleDishClick}
                                                isFavorite={favoritesSet.has(dish.id)}
                                                onToggleFavorite={onToggleFavorite}
                                            />
                                        ))}
                                    </AnimatePresence>
                                </motion.div>
                            </motion.div>
                        ))}
                    </AnimatePresence>

                    {filteredDishes.length === 0 && (
                        <motion.div 
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="text-center py-16 bg-white rounded-3xl border border-gray-200 shadow-sm max-w-lg mx-auto"
                        >
                            <div className="text-5xl mb-4">🍽️</div>
                            <h3 className="text-xl font-bold text-stone-800 mb-2">Aucun plat ne correspond à votre recherche</h3>
                            <p className="text-stone-500 text-sm mb-6">Essayez de modifier votre recherche ou de réinitialiser vos filtres.</p>
                            <button
                                onClick={() => { setSearchTerm(''); setActiveFilters(new Set()); setExcludeAllergens(new Set()); }}
                                className="px-6 py-2.5 bg-orange-600 hover:bg-orange-700 text-white font-bold text-xs rounded-full shadow-md transition"
                            >
                                Réinitialiser les filtres
                            </button>
                        </motion.div>
                    )}
                </div>
            </div>

            <AnimatePresence>
                {selectedDish && (
                    <DishDetailModal 
                        dish={selectedDish} 
                        onClose={closeModal} 
                        onAddToCart={addToCart} 
                        currentUser={currentUser}
                        onAddReview={addReview}
                        onEditReview={editReview}
                        onDeleteReview={deleteReview}
                        isFavorite={favoritesSet.has(selectedDish.id)}
                        onToggleFavorite={onToggleFavorite}
                    />
                )}
            </AnimatePresence>
            
            <style>{`
                .scrollbar-hide::-webkit-scrollbar { display: none; }
                .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
            `}</style>
        </section>
    );
};

export default ClientMenuPage;
