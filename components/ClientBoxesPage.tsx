

import React, { useState, useEffect } from 'react';
import BoxIcon from './icons/BoxIcon';
import PlusIcon from './icons/PlusIcon';
import { Box } from './data';

const BoxCard: React.FC<{ box: Box }> = ({ box }) => {
    
    const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
        e.currentTarget.style.display = 'none'; // Cache l'image cassée pour montrer le fallback
        e.currentTarget.parentElement?.classList.add('fallback-active'); 
    };

    return (
      <div className="bg-stone-900 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 ease-in-out group transform hover:-translate-y-2 border border-white/5 flex flex-col h-full">
        {/* Image de la Box */}
        <div className="h-56 overflow-hidden relative bg-stone-800 flex items-center justify-center">
            {box.imageUrl ? (
                <>
                    <img 
                        src={box.imageUrl} 
                        alt={box.name} 
                        onError={handleImageError}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 absolute inset-0 z-10" 
                    />
                    {/* Fallback caché derrière si l'image charge, visible si erreur */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-stone-800 z-0">
                        <BoxIcon className="w-16 h-16 text-stone-700" />
                        <span className="text-stone-500 text-xs font-bold uppercase tracking-widest">Image indisponible</span>
                    </div>
                </>
            ) : (
                <div className="w-full h-full flex flex-col items-center justify-center gap-3 bg-stone-800">
                    <BoxIcon className="w-16 h-16 text-stone-700" />
                    <span className="text-stone-500 text-xs font-bold uppercase tracking-widest">Image bientôt disponible</span>
                </div>
            )}
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-stone-900 via-stone-900/40 to-transparent z-20 pointer-events-none"></div>
            
            <div className="absolute bottom-4 left-4 z-20">
                <span className="px-3 py-1 bg-amber-600/90 backdrop-blur-sm text-white text-xs font-bold uppercase tracking-wider rounded-full shadow-lg">
                    Box Authentique
                </span>
            </div>
        </div>

        <div className="p-6 flex flex-col flex-grow relative z-10">
          <div className="flex justify-between items-start mb-2">
              <h3 className="text-xl font-bold font-serif text-white group-hover:text-amber-500 transition-colors">{box.name}</h3>
          </div>
          <p className="text-stone-400 mb-6 text-sm flex-grow leading-relaxed line-clamp-3">{box.description}</p>
          
          <div className="flex justify-between items-center mt-auto pt-4 border-t border-white/10">
            <div className="flex flex-col">
                <span className="text-xs text-stone-500 uppercase">Prix</span>
                <span className="text-xl font-bold text-amber-500">{box.price.toLocaleString('fr-FR')} <span className="text-sm text-stone-400">CFA</span></span>
            </div>
            <button className="flex items-center space-x-2 bg-amber-700 text-white font-bold py-2.5 px-5 rounded-full hover:bg-amber-600 transition-all duration-300 shadow-lg shadow-amber-900/50 transform active:scale-95">
                <PlusIcon className="w-5 h-5" />
                <span>Ajouter</span>
            </button>
          </div>
        </div>
      </div>
    );
};

interface ClientBoxesPageProps {
    boxes: Box[];
}

const ClientBoxesPage: React.FC<ClientBoxesPageProps> = ({ boxes }) => {
    return (
        <section id="boxes" className="pt-28 pb-10 min-h-screen bg-stone-950">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <div className="inline-block bg-stone-900 p-5 rounded-full mb-6 border border-amber-500/20 shadow-[0_0_30px_rgba(245,158,11,0.1)]">
                        <BoxIcon className="w-12 h-12 text-amber-500" />
                    </div>
                    <h2 className="text-4xl md:text-5xl font-bold font-serif text-white mb-6">Nos Boxs de Sauces</h2>
                    <p className="text-lg text-stone-400 max-w-2xl mx-auto leading-relaxed">
                        Le goût de la maison, prêt à emporter. Nos sauces traditionnelles sont mijotées avec passion pour accompagner tous vos repas.
                    </p>
                </div>

                {boxes.length > 0 ? (
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                        {boxes.map(box => (
                            <BoxCard key={box.id} box={box} />
                        ))}
                    </div>
                ) : (
                     <div className="flex flex-col items-center justify-center py-20 bg-stone-900/50 backdrop-blur rounded-2xl border border-white/5 max-w-2xl mx-auto text-center">
                        <BoxIcon className="w-16 h-16 text-stone-700 mb-4" />
                        <h3 className="text-xl font-bold text-stone-300 mb-2">Les fourneaux chauffent...</h3>
                        <p className="text-stone-500">Nos délicieuses boxs arrivent bientôt. Revenez vite !</p>
                    </div>
                )}
            </div>
        </section>
    );
};

export default ClientBoxesPage;