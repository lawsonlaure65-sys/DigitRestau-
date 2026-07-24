
import React, { useState, useEffect } from 'react';
import { Page } from '../App';
import { Settings } from './data';
import SettingsModal from './SettingsModal';
import SettingsIcon from './icons/SettingsIcon';
import ShareModal from './ShareModal';
import ShareIcon from './icons/ShareIcon';

interface ClientHeaderProps {
  currentPage: Page;
  setPage: (page: Page) => void;
  settings: Settings;
  cart?: any[];
  onOpenCartPreview?: () => void;
  isDarkMode?: boolean;
  onToggleDarkMode?: () => void;
  favoritesCount?: number;
}

const Logo: React.FC = () => (
    <img 
        src="https://i.ibb.co/WWHPStfL/1759863774896.png" 
        alt="DigitRestau Logo" 
        className="h-12 w-12 md:h-16 md:w-16 rounded-full border-2 border-white/50 bg-white shadow-lg object-cover" 
    />
);

const ClientHeader: React.FC<ClientHeaderProps> = ({ 
    currentPage, 
    setPage, 
    settings,
    isDarkMode = false,
    onToggleDarkMode
}) => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isSettingsModalOpen, setIsSettingsModalOpen] = useState(false);
    const [isShareModalOpen, setIsShareModalOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Le Header utilise toujours le dégradé pour être cohérent avec l'identité visuelle
    const headerClasses = `fixed top-0 left-0 right-0 z-50 transition-all duration-500 bg-sunset-gradient shadow-lg`;
    
    const linkColor = 'text-white hover:text-yellow-100';

    const navLinks: { label: string; page: Page }[] = [
        { label: 'Menu', page: 'menu' },
        { label: 'Nos Services', page: 'traiteur' },
        { label: 'Nos Boxs', page: 'boxs' },
        { label: 'Paramètres', page: 'contact' },
    ];

    const NavLink: React.FC<{page: Page, label: string}> = ({ page, label }) => (
        <button 
            onClick={() => { setPage(page); setIsMenuOpen(false); }}
            className={`font-medium text-sm tracking-widest uppercase transition-all duration-300 pb-1 border-b-2 ${linkColor} ${currentPage === page ? 'border-white font-bold' : 'border-transparent opacity-90'}`}
        >
            {label}
        </button>
    );

    return (
        <>
            <header className={headerClasses}>
                <div className="container mx-auto px-4 py-3 flex justify-between items-center">
                    <button onClick={() => setPage('home')} aria-label="Page d'accueil" className="flex items-center gap-2 transform hover:scale-105 transition-transform duration-300">
                        <Logo />
                        <div className="hidden sm:block text-white">
                            <span className="block font-bold font-serif text-lg leading-none">DigitRestau</span>
                            <span className="text-[10px] uppercase tracking-widest opacity-90">Repas en un clic</span>
                        </div>
                    </button>

                    <div className="hidden md:flex items-center space-x-8">
                        <nav className="items-center space-x-6 flex">
                            {navLinks.map(link => <NavLink key={link.page} {...link} />)}
                        </nav>
                        <div className="flex items-center gap-2.5">
                            {/* Bouton Partage */}
                            <button
                                onClick={() => setIsShareModalOpen(true)}
                                className="p-2 text-white hover:bg-white/20 rounded-full transition-all duration-300 transform active:scale-95 flex items-center gap-1 text-xs font-bold bg-white/10 border border-white/20 px-3"
                                title="Partager l'application"
                            >
                                <ShareIcon className="w-4 h-4" />
                                <span className="hidden lg:inline">Partager</span>
                            </button>

                            {/* Bouton Mode Nuit Dynamique */}
                            {onToggleDarkMode && (
                                <button
                                    onClick={onToggleDarkMode}
                                    className="p-2 text-white hover:bg-white/20 rounded-full transition-all duration-300 transform active:scale-90 flex items-center gap-1.5 text-xs font-bold bg-white/10 border border-white/20 px-3"
                                    title={isDarkMode ? "Passer en Mode Jour ☀️" : "Passer en Mode Nuit Dynamique 🌙"}
                                    aria-label="Basculer Mode Nuit"
                                >
                                    <span className="text-base transition-transform duration-300 transform rotate-0 hover:rotate-45">
                                        {isDarkMode ? '☀️' : '🌙'}
                                    </span>
                                    <span className="hidden lg:inline">
                                        {isDarkMode ? 'Jour' : 'Nuit'}
                                    </span>
                                </button>
                            )}

                            <button
                                onClick={() => setIsSettingsModalOpen(true)}
                                className="p-2 text-white hover:bg-white/20 rounded-full transition-colors"
                                title="Paramètres Rapides"
                            >
                                <SettingsIcon className="w-6 h-6" />
                            </button>

                            <a 
                                href="https://wa.me/22770032552" 
                                target="_blank" 
                                rel="noopener noreferrer" 
                                className="bg-white text-orange-600 font-bold py-2 px-5 rounded-full transition-all duration-300 ease-in-out shadow-lg hover:-translate-y-1 hover:shadow-xl active:scale-95 text-sm"
                            >
                                Commander
                            </a>
                        </div>
                    </div>

                    <div className="md:hidden flex items-center gap-2">
                        {/* Bouton Partage Mobile */}
                        <button 
                            onClick={() => setIsShareModalOpen(true)} 
                            className="text-white p-2 bg-white/10 rounded-full border border-white/20"
                            title="Partager"
                        >
                            <ShareIcon className="w-5 h-5" />
                        </button>

                        {/* Bouton Mode Nuit Mobile */}
                        {onToggleDarkMode && (
                            <button 
                                onClick={onToggleDarkMode} 
                                className="text-white p-2 bg-white/10 rounded-full border border-white/20 text-base"
                                title={isDarkMode ? "Mode Jour" : "Mode Nuit"}
                            >
                                {isDarkMode ? '☀️' : '🌙'}
                            </button>
                        )}

                        <button onClick={() => setIsSettingsModalOpen(true)} className="text-white focus:outline-none p-1">
                             <SettingsIcon className="w-6 h-6" />
                        </button>

                        <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-white focus:outline-none p-1">
                            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"}></path>
                            </svg>
                        </button>
                    </div>
                </div>

                {isMenuOpen && (
                    <div className="md:hidden bg-[#ff7e5f] border-t border-white/10 animate-fade-in-down shadow-inner">
                        <div className="px-6 pt-4 pb-8 flex flex-col space-y-4 items-center">
                             {navLinks.map(link => (
                                <button key={link.page} onClick={() => { setPage(link.page as Page); setIsMenuOpen(false); }} className="text-white font-semibold text-lg tracking-wider uppercase">{link.label}</button>
                             ))}

                             <div className="flex items-center gap-3 w-full pt-2 border-t border-white/20 justify-center">
                                 <button
                                     onClick={() => { setIsShareModalOpen(true); setIsMenuOpen(false); }}
                                     className="bg-white/20 hover:bg-white/30 text-white font-bold py-2.5 px-4 rounded-xl text-xs flex items-center gap-2 border border-white/30"
                                 >
                                     <ShareIcon className="w-4 h-4" />
                                     <span>Partager l'application</span>
                                 </button>

                                 {onToggleDarkMode && (
                                     <button
                                         onClick={onToggleDarkMode}
                                         className="bg-white/20 hover:bg-white/30 text-white font-bold py-2.5 px-4 rounded-xl text-xs flex items-center gap-2 border border-white/30"
                                     >
                                         <span>{isDarkMode ? '☀️ Mode Jour' : '🌙 Mode Nuit'}</span>
                                     </button>
                                 )}
                             </div>

                            <a 
                                href="https://wa.me/22770032552" 
                                target="_blank" 
                                rel="noopener noreferrer" 
                                className="w-full bg-white text-orange-600 font-bold py-3 px-6 rounded-full transition-all duration-300 text-center shadow-lg active:scale-95"
                            >
                                Commander
                            </a>
                        </div>
                    </div>
                )}
            </header>

            {/* Modal d'informations */}
            <SettingsModal 
                isOpen={isSettingsModalOpen}
                onClose={() => setIsSettingsModalOpen(false)}
                settings={settings}
            />

            {/* Modal de Partage */}
            <ShareModal
                isOpen={isShareModalOpen}
                onClose={() => setIsShareModalOpen(false)}
            />

             <style>{`
                @keyframes fade-in-down {
                    0% { opacity: 0; transform: translateY(-10px); }
                    100% { opacity: 1; transform: translateY(0); }
                }
                .animate-fade-in-down {
                    animation: fade-in-down 0.3s ease-out forwards;
                }
            `}</style>
        </>
    );
};

export default ClientHeader;
