
import React, { useMemo } from 'react';
import { Page } from '../App';
import { Dish } from './data';


interface MenuHighlightProps {
  setPage: (page: Page) => void;
  dishes: Dish[]; 
}

const MenuItemCard: React.FC<Dish> = ({ imageUrl, name, description, price }) => (
  <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 ease-in-out group transform hover:-translate-y-2 border border-gray-100">
    <div className="overflow-hidden relative h-56">
        <img src={imageUrl} alt={name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
            <span className="text-yellow-400 font-bold text-xl drop-shadow-md">{price} F</span>
        </div>
    </div>
    <div className="p-6 text-center">
      {/* Titre Noir */}
      <h3 className="text-xl font-bold font-serif text-stone-900 mb-2 group-hover:text-orange-600 transition-colors">{name}</h3>
      {/* Texte Gris */}
      <p className="text-stone-600 text-sm line-clamp-2 leading-relaxed">{description}</p>
      <div className="mt-3">
          <span className="inline-block px-3 py-1 bg-orange-50 text-orange-600 text-xs font-bold rounded-full border border-orange-100 group-hover:bg-orange-500 group-hover:text-white transition-colors">
              Découvrir
          </span>
      </div>
    </div>
  </div>
);

const MenuHighlight: React.FC<MenuHighlightProps> = ({ setPage, dishes }) => {
  
  const highlightedDishes = useMemo(() => {
      let africanDishes = dishes.filter(d => d.category === 'Plat Africain');
      if (africanDishes.length === 0) {
          africanDishes = dishes;
      }
      return africanDishes.slice(0, 4);
  }, [dishes]);

  return (
    <section id="menu" className="py-24 bg-stone-50 relative overflow-hidden">
      {/* Décoration d'arrière-plan douce */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-orange-100 rounded-full blur-[100px] -z-10 opacity-40"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-yellow-100 rounded-full blur-[100px] -z-10 opacity-40"></div>

      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-orange-600 font-extrabold tracking-widest uppercase text-xs mb-3 block">Le Goût de l'Authenticité</span>
          {/* Titre Noir */}
          <h2 className="text-5xl md:text-6xl font-bold font-serif mb-6 text-stone-900 drop-shadow-sm">
            Nos Spécialités
          </h2>
          <div className="w-32 h-1.5 bg-gradient-to-r from-orange-500 to-yellow-400 mx-auto rounded-full mb-8"></div>
          <p className="text-xl text-stone-600 max-w-2xl mx-auto font-light leading-relaxed italic">
            Un voyage gustatif vibrant. Laissez-vous séduire par des saveurs qui chantent et des couleurs qui dansent.
          </p>
        </div>
        
        {highlightedDishes.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {highlightedDishes.map((item) => (
                <MenuItemCard key={item.id} {...item} />
            ))}
            </div>
        ) : (
             <p className="text-center text-stone-400">Chargement des délices...</p>
        )}

        <div className="text-center mt-16">
          <button
            onClick={() => setPage('menu')}
            className="group relative inline-flex items-center justify-center px-10 py-4 text-lg font-bold text-white transition-all duration-200 bg-stone-900 rounded-full hover:bg-orange-600 shadow-xl hover:-translate-y-1 hover:shadow-orange-500/30"
          >
            <span className="font-serif italic tracking-wide">Explorer tout le Menu</span>
            <svg className="w-5 h-5 ml-2 -mr-1 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path></svg>
          </button>
        </div>
      </div>
    </section>
  );
};

export default MenuHighlight;
