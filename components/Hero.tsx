
import React, { useState, useEffect } from 'react';
import { Page } from '../App';

interface HeroProps {
    setPage: (page: Page) => void;
}

const heroImages = [
    "https://i.ibb.co/dsqpK65M/1763925267064.jpg", 
    "https://i.ibb.co/DHQTwJmG/1763925615470.jpg", 
    "https://i.ibb.co/sJp015fL/1763925310867.jpg", 
    "https://images.unsplash.com/photo-1574071318500-d0d6804129f6?auto=format&fit=crop&w=800",
    "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=800"
];

const Hero: React.FC<HeroProps> = ({ setPage }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
      const timer = setInterval(() => {
          setCurrentImageIndex((prev) => (prev + 1) % heroImages.length);
      }, 3000);
      return () => clearInterval(timer);
  }, []);
  
  const scrollToSpecialties = () => {
      const element = document.getElementById('menu');
      if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
      }
  };

  return (
    <section className="relative min-h-screen flex items-center bg-sunset-gradient overflow-hidden pt-24 pb-10">
      
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-white/10 rounded-full blur-[100px]"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-orange-600/20 rounded-full blur-[100px]"></div>
      </div>

      <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center relative z-10">
        
        {/* Texte */}
        <div className="text-center lg:text-left text-white order-2 lg:order-1">
          <h1 className="text-6xl lg:text-8xl font-bold font-serif mb-4 leading-tight animate-fade-in-up drop-shadow-md flex flex-col items-center lg:items-start gap-2">
            <span className="flex items-center gap-4">
                Bonjour <span className="animate-wave inline-block origin-[70%_70%]">👋</span>
            </span>
          </h1>
          <h2 className="text-2xl lg:text-4xl font-bold text-yellow-200 mb-8 animate-fade-in-up animation-delay-200">
              Qu'est-ce que vous voulez manger ?
          </h2>
          <p className="text-lg lg:text-xl mb-8 text-white/90 font-light max-w-lg mx-auto lg:mx-0 animate-fade-in-up animation-delay-400 leading-relaxed">
            DigitRestau vous apporte le meilleur de la gastronomie locale et internationale (Thieboudienne, Attiéké, Doukounou...), directement à votre porte à Niamey.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 animate-fade-in-up animation-delay-400">
            <button 
              onClick={() => setPage('menu')}
              className="px-8 py-4 bg-white text-orange-600 hover:bg-orange-50 font-bold rounded-full text-lg transition-all transform hover:scale-105 shadow-lg hover:shadow-xl"
            >
              Voir la Carte
            </button>
            <button 
              onClick={scrollToSpecialties}
              className="group px-8 py-4 bg-transparent border-2 border-white text-white font-bold rounded-full text-lg hover:bg-white/10 transition-all flex items-center gap-2"
            >
              Découvrir les Spécialités
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 animate-bounce group-hover:text-yellow-300">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 13.5L12 21m0 0l-7.5-7.5M12 21V3" />
              </svg>
            </button>
          </div>
        </div>

        {/* Carousel */}
        <div className="relative h-[400px] lg:h-[600px] flex items-center justify-center order-1 lg:order-2">
            <div className="absolute w-[300px] h-[300px] lg:w-[500px] lg:h-[500px] rounded-full border-[2px] border-white/20 animate-spin-slow"></div>
            <div className="absolute w-[280px] h-[280px] lg:w-[480px] lg:h-[480px] rounded-full border border-white/10"></div>

            <div className="absolute w-[260px] h-[260px] lg:w-[420px] lg:h-[420px] rounded-full overflow-hidden shadow-2xl border-4 border-white/40 z-10 bg-black/20">
                 {heroImages.map((src, index) => (
                     <img 
                        key={index}
                        src={src} 
                        alt="Plat délicieux" 
                        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 transform scale-105 ${index === currentImageIndex ? 'opacity-100' : 'opacity-0'}`}
                    />
                 ))}
            </div>

            <div className="absolute bottom-4 right-10 lg:right-20 bg-white text-orange-600 p-4 rounded-full shadow-lg animate-bounce-slow z-30">
                <div className="flex items-center gap-2 font-bold">
                    <span className="text-2xl">🤤</span>
                    <span>C'est prêt !</span>
                </div>
            </div>
        </div>
      </div>
      
      <style>{`
        @keyframes fade-in-up {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
        }
        @keyframes wave {
            0% { transform: rotate(0.0deg) }
            10% { transform: rotate(14.0deg) }
            20% { transform: rotate(-8.0deg) }
            30% { transform: rotate(14.0deg) }
            40% { transform: rotate(-4.0deg) }
            50% { transform: rotate(10.0deg) }
            60% { transform: rotate(0.0deg) }
            100% { transform: rotate(0.0deg) }
        }
        @keyframes spin-slow {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
        }
        @keyframes bounce-slow {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-10px); }
        }
        .animate-fade-in-up {
            animation: fade-in-up 0.8s ease-out forwards;
        }
        .animate-wave {
            animation-name: wave;
            animation-duration: 2.5s;
            animation-iteration-count: infinite;
            transform-origin: 70% 70%;
            display: inline-block;
        }
        .animate-spin-slow {
            animation: spin-slow 50s linear infinite;
        }
        .animate-bounce-slow {
            animation: bounce-slow 3s ease-in-out infinite;
        }
        .animation-delay-200 { animation-delay: 0.2s; }
        .animation-delay-400 { animation-delay: 0.4s; }
      `}</style>
    </section>
  );
};

export default Hero;
