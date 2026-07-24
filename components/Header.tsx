
import React, { useState, useEffect } from 'react';
import { Page } from '../App';
import { Settings, CartItem } from './data';
import SettingsModal from './SettingsModal';
import SettingsIcon from './icons/SettingsIcon';
import CartIcon from './icons/CartIcon';

interface ClientHeaderProps {
  currentPage: Page;
  setPage: (page: Page) => void;
  settings: Settings;
  cart?: CartItem[];
  onOpenCartPreview?: () => void;
  isDarkMode?: boolean;
  onToggleDarkMode?: () => void;
  favoritesCount?: number;
}

const Logo: React.FC = () => (
    <img 
        src="https://i.ibb.co/WWHPStfL/1759863774896.png" 
        alt="DigitRestau Logo" 
        className="h-14 w-14 md:h-20 md:w-20 rounded-full border-4 border-yellow-400 bg-white p-0.5 shadow-lg object-cover" 
    />
);

const ClientHeader: React.FC<ClientHeaderProps> = ({ 
    currentPage, 
    setPage, 
    settings, 
    cart = [], 
    onOpenCartPreview,
    isDarkMode = false,
    onToggleDarkMode,
    favoritesCount = 0
}) => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isSettingsModalOpen, setIsSettingsModalOpen] = useState(false);

    const totalCartItems = cart.reduce((sum, item) => sum + item.quantity, 0);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const isHomePage = currentPage === 'home';
    const headerClasses = `fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled || !isHomePage 
        ? 'bg-gradient-to-r from-red-600 to-orange-500 shadow-lg' 
        : 'bg-transparent'
    }`;
    
    const linkColor = isScrolled || !isHomePage ? 'text-white hover:text-yellow-200' : 'text-white hover:text-yellow-200';

    const navLinks: { label: string; page: Page }[] = [
        { label: 'Menu', page: 'menu' },
        { label: 'Nos Services', page: 'traiteur' },
        { label: 'Nos Boxs', page: 'boxs' },
        { label: 'Contact', page: 'contact' },
    ];

    const NavLink: React.FC<{page: Page, label: string}> = ({ page, label }) => (
        <button 
            onClick={() => { setPage(page); setIsMenuOpen(false); }}
            className={`font-medium text-sm tracking-widest uppercase transition-all duration-300 pb-1 border-b-2 ${linkColor} ${currentPage === page ? 'border-yellow-400 text-yellow-300' : 'border-transparent'}`}
        >
            {label}
        </button>
    );

    return (
        <>
            <header className={headerClasses}>
                <div className="container mx-auto px-6 py-3 flex justify-between items-center">
                    <button onClick={() => setPage('home')} aria-label="Page d'accueil" className="transform hover:scale-105 transition-transform duration-300">
                        <Logo />
                    </button>

                    <div className="hidden md:flex items-center space-x-8">
                        <nav className="items-center space-x-8 flex">
                            {navLinks.map(link => <NavLink key={link.page} {...link} />)}
                        </nav>
                        <div className="flex items-center gap-3">
                            {/* Bouton Mode Sombre */}
                            {onToggleDarkMode && (
                                <button
                                    onClick={onToggleDarkMode}
                                    className="p-2 text-white hover:text-yellow-300 transition-colors bg-white/10 hover:bg-white/20 rounded-full border border-white/20 shadow-sm"
                                    title={isDarkMode ? "Passer en mode clair" : "Passer en mode sombre"}
                                >
                                    {isDarkMode ? (
                                        <svg className="w-5 h-5 text-yellow-300" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 100 2h1z" clipRule="evenodd"/>
                                        </svg>
                                    ) : (
                                        <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                                            <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z"/>
                                        </svg>
                                    )}
                                </button>
                            )}

                            {/* Bouton Aperçu du Panier */}
                            <button
                                onClick={onOpenCartPreview}
                                className="relative p-2 text-white hover:text-yellow-300 transition-colors flex items-center gap-2 bg-white/10 hover:bg-white/20 rounded-full px-3.5 py-1.5 border border-white/20 shadow-sm"
                                title="Aperçu rapide du panier"
                            >
                                <CartIcon className="w-5 h-5 text-yellow-300" />
                                <span className="text-xs font-bold uppercase tracking-wider">Panier</span>
                                {totalCartItems > 0 && (
                                    <span className="bg-yellow-400 text-red-900 text-xs font-black w-5 h-5 rounded-full flex items-center justify-center shadow-md animate-pulse">
                                        {totalCartItems}
                                    </span>
                                )}
                            </button>

                            <button
                                onClick={() => setIsSettingsModalOpen(true)}
                                className="p-2 text-white hover:text-yellow-300 transition-colors"
                                title="Paramètres"
                            >
                                <SettingsIcon className="w-6 h-6" />
                            </button>
                            <a 
                                href="https://wa.me/22770032552" 
                                target="_blank" 
                                rel="noopener noreferrer" 
                                className="bg-yellow-400 text-red-800 font-bold py-2 px-6 rounded-full transition-all duration-300 ease-in-out shadow-lg transform hover:-translate-y-1 hover:scale-105 hover:bg-yellow-300 active:scale-95"
                            >
                                Commander
                            </a>
                        </div>
                    </div>

                    <div className="md:hidden flex items-center gap-3">
                        {onToggleDarkMode && (
                            <button
                                onClick={onToggleDarkMode}
                                className="p-1.5 text-white focus:outline-none"
                                title={isDarkMode ? "Mode clair" : "Mode sombre"}
                            >
                                {isDarkMode ? (
                                    <svg className="w-5 h-5 text-yellow-300" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 100 2h1z" clipRule="evenodd"/>
                                    </svg>
                                ) : (
                                    <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                                        <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z"/>
                                    </svg>
                                )}
                            </button>
                        )}
                        <button
                            onClick={onOpenCartPreview}
                            className="relative p-2 text-white focus:outline-none"
                            title="Panier"
                        >
                            <CartIcon className="w-6 h-6 text-yellow-300" />
                            {totalCartItems > 0 && (
                                <span className="absolute -top-1 -right-1 bg-yellow-400 text-red-900 text-[10px] font-black w-4 h-4 rounded-full flex items-center justify-center shadow-md">
                                    {totalCartItems}
                                </span>
                            )}
                        </button>
                        <button onClick={() => setIsSettingsModalOpen(true)} className="text-white focus:outline-none">
                             <SettingsIcon className="w-6 h-6" />
                        </button>
                        <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-white focus:outline-none">
                            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"}></path>
                            </svg>
                        </button>
                    </div>
                </div>

                {isMenuOpen && (
                    <div className="md:hidden bg-red-600 border-b border-orange-500 animate-fade-in-down">
                        <div className="px-6 pt-4 pb-8 flex flex-col space-y-6 items-center">
                             {navLinks.map(link => (
                                <button key={link.page} onClick={() => { setPage(link.page as Page); setIsMenuOpen(false); }} className="text-white hover:text-yellow-300 block font-semibold text-lg tracking-wider uppercase">{link.label}</button>
                             ))}
                            <a 
                                href="https://wa.me/22770032552" 
                                target="_blank" 
                                rel="noopener noreferrer" 
                                className="w-full bg-yellow-400 text-red-800 font-bold py-4 px-6 rounded-full transition-all duration-300 text-center shadow-lg hover:bg-yellow-300 active:scale-95"
                            >
                                Commander
                            </a>
                        </div>
                    </div>
                )}
            </header>
            <SettingsModal 
                isOpen={isSettingsModalOpen}
                onClose={() => setIsSettingsModalOpen(false)}
                settings={settings}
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
