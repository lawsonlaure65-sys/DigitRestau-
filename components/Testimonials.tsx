
import React from 'react';
import StarIcon from './icons/StarIcon';

const testimonials = [
  {
    id: 1,
    name: "Aïcha Koné",
    role: "Cliente Fidèle",
    image: "https://images.unsplash.com/photo-1589156280159-27698a70f29e?auto=format&fit=crop&w=200&q=80",
    content: "Le Thieboudienne ? Une explosion de saveurs ! C'était comme manger à la maison, mais en mieux. La livraison était parfaite.",
    rating: 5
  },
  {
    id: 2,
    name: "Ibrahim Maïga",
    role: "Gourmet",
    image: "https://images.unsplash.com/photo-1506277886164-e25aa3f4ef7f?auto=format&fit=crop&w=200&q=80",
    content: "Service impeccable et présentation soignée. J'adore la fraîcheur des produits. Je recommande vivement pour vos déjeuners !",
    rating: 5
  },
  {
    id: 3,
    name: "Mariam Diallo",
    role: "Event Planner",
    image: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=200&q=80",
    content: "J'ai fait appel à eux pour un anniversaire. Mes invités étaient ravis ! C'est la touche gourmande qu'il fallait.",
    rating: 4
  }
];

const Testimonials: React.FC = () => {
  return (
    <section className="py-24 bg-orange-50/50 overflow-hidden relative">
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold font-serif text-transparent bg-clip-text bg-gradient-to-r from-stone-800 to-orange-700 mb-6">
            L'Avis de nos <span className="text-orange-500 underline decoration-yellow-400 decoration-4 underline-offset-4">Gourmands</span>
          </h2>
          <p className="text-lg text-orange-900/70 max-w-2xl mx-auto italic">
            Parce que votre satisfaction est notre plus bel ingrédient.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((item) => (
            <div key={item.id} className="bg-white p-8 rounded-tr-[3rem] rounded-bl-[3rem] rounded-tl-xl rounded-br-xl shadow-xl shadow-orange-100 border border-orange-50 hover:-translate-y-2 transition-transform duration-300 group">
              
              <div className="flex justify-between items-start mb-6">
                  <div className="flex items-center space-x-1 text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                    <StarIcon key={i} className={`w-5 h-5 ${i < item.rating ? 'fill-current' : 'text-stone-200'}`} />
                    ))}
                  </div>
                  <span className="text-6xl text-orange-100 font-serif leading-none opacity-80 group-hover:text-orange-200 transition-colors">"</span>
              </div>

              <p className="text-stone-600 italic mb-8 leading-relaxed text-lg font-light">
                {item.content}
              </p>

              <div className="flex items-center mt-auto pt-6 border-t border-orange-50">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-14 h-14 rounded-full object-cover border-2 border-yellow-400 p-0.5 mr-4"
                />
                <div>
                  <h4 className="font-bold text-red-800 text-lg font-serif">{item.name}</h4>
                  <p className="text-xs text-orange-500 font-bold uppercase tracking-wider">{item.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
