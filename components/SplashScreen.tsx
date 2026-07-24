
import React from 'react';

const SplashScreen: React.FC = () => {
  return (
    <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-gradient-to-br from-[#ff7e5f] to-[#feb47b] text-white">
        {/* Le gradient ci-dessus imite le style orange chaud de la capture */}
        
        {/* Contenu Central */}
        <div className="flex-grow flex flex-col items-center justify-center animate-fade-in-up">
            <div className="relative mb-6">
                {/* Effet de lueur derrière le logo */}
                <div className="absolute inset-0 bg-yellow-400 rounded-full blur-xl opacity-40 animate-pulse"></div>
                
                {/* Logo avec bordure jaune comme sur la capture */}
                <img
                    src="https://i.ibb.co/WWHPStfL/1759863774896.png"
                    alt="DigitRestau Logo"
                    className="relative w-36 h-36 rounded-full border-[6px] border-yellow-400 shadow-2xl object-cover bg-white"
                />
            </div>
            
            <h1 className="text-4xl font-bold font-serif mb-2 tracking-wide drop-shadow-md text-white">DigitRestau</h1>
            <p className="text-yellow-200 font-bold tracking-widest text-sm uppercase">Repas en un clic</p>
        </div>

        {/* Pied de page avec icônes */}
        <div className="mb-16 flex gap-12 text-[10px] font-bold text-white/90 uppercase tracking-wide">
            <div className="flex flex-col items-center gap-2">
                <div className="p-2 bg-white/10 rounded-full backdrop-blur-sm">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0" />
                    </svg>
                </div>
                <span>Fonctionne hors ligne</span>
            </div>
            <div className="flex flex-col items-center gap-2">
                 <div className="p-2 bg-white/10 rounded-full backdrop-blur-sm">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                </div>
                <span>Données sécurisées</span>
            </div>
        </div>
        
        {/* Indicateur de chargement discret tout en bas */}
        <div className="absolute bottom-6">
             <div className="flex space-x-1">
                <div className="w-2 h-2 bg-white rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-white rounded-full animate-bounce delay-100"></div>
                <div className="w-2 h-2 bg-white rounded-full animate-bounce delay-200"></div>
             </div>
        </div>

        <style>{`
            @keyframes fade-in-up {
                0% { opacity: 0; transform: translateY(20px); }
                100% { opacity: 1; transform: translateY(0); }
            }
            .animate-fade-in-up {
                animation: fade-in-up 0.8s ease-out forwards;
            }
        `}</style>
    </div>
  );
};

export default SplashScreen;
