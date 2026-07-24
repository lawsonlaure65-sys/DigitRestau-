
import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-orange-50/30 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center gap-16">
          <div className="md:w-1/2 relative group">
            {/* Formes décoratives colorées */}
            <div className="absolute -top-6 -left-6 w-full h-full bg-yellow-200 rounded-[2rem] z-0 transform -rotate-2 group-hover:rotate-0 transition-transform duration-500"></div>
            <div className="absolute -bottom-6 -right-6 w-full h-full bg-orange-200 rounded-[2rem] z-0 transform rotate-2 group-hover:rotate-0 transition-transform duration-500"></div>
            
            {/* Image du Doukounou */}
            <img 
              src="https://i.ibb.co/DHQTwJmG/1763925615470.jpg" 
              alt="Notre spécialité maison : Le Doukounou"
              className="rounded-[2rem] shadow-2xl w-full h-[450px] object-cover relative z-10 transform transition-transform duration-500 border-4 border-white"
            />
            
            {/* Badge Spécialité */}
            <div className="absolute bottom-10 -right-4 z-20 bg-white px-6 py-3 rounded-full shadow-xl font-bold font-serif text-red-700 flex items-center gap-2 border-2 border-red-50 animate-bounce-slow">
                <span className="text-2xl">✨</span> Spécialité Maison
            </div>
          </div>
          
          <div className="md:w-1/2">
            <h2 className="text-5xl font-bold font-serif text-orange-600 mb-8 leading-tight">
              Notre Passion,<br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-orange-500">Votre Plaisir</span>
            </h2>
            <p className="text-lg text-orange-900/80 mb-6 leading-relaxed font-light">
              Chez <span className="font-bold text-orange-600">DigitRestau</span>, nous célébrons l'art de vivre africain. Nos trésors culinaires, comme le célèbre <strong className="text-red-700 font-serif">Doukounou</strong>, sont préparés avec amour et tradition.
            </p>
            <p className="text-lg text-orange-900/80 leading-relaxed font-light mb-10">
              Nous sélectionnons les ingrédients les plus frais du marché pour éveiller vos papilles. Bien manger est un bonheur, et nous vous le livrons sur un plateau.
            </p>
            
            <div className="flex gap-6">
                <div className="flex flex-col items-center justify-center p-4 bg-white border border-orange-100 shadow-md rounded-2xl min-w-[100px] hover:scale-105 transition-transform">
                    <span className="text-3xl font-bold text-orange-500 mb-1">100%</span>
                    <span className="text-[10px] text-orange-400 uppercase tracking-widest font-bold">Frais</span>
                </div>
                <div className="flex flex-col items-center justify-center p-4 bg-white border border-yellow-100 shadow-md rounded-2xl min-w-[100px] hover:scale-105 transition-transform">
                    <span className="text-3xl font-bold text-yellow-500 mb-1">24h</span>
                    <span className="text-[10px] text-orange-400 uppercase tracking-widest font-bold">Support</span>
                </div>
                 <div className="flex flex-col items-center justify-center p-4 bg-white border border-red-100 shadow-md rounded-2xl min-w-[100px] hover:scale-105 transition-transform">
                    <span className="text-3xl font-bold text-red-500 mb-1">Local</span>
                    <span className="text-[10px] text-orange-400 uppercase tracking-widest font-bold">Niamey</span>
                </div>
            </div>
          </div>
        </div>
      </div>
      <style>{`
        @keyframes bounce-slow {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-5px); }
        }
        .animate-bounce-slow {
            animation: bounce-slow 3s infinite ease-in-out;
        }
      `}</style>
    </section>
  );
};

export default About;
