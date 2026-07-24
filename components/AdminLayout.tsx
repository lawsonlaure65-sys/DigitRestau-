
import React, { useState, useEffect } from 'react';
import { Page } from '../App';
import { User } from './data'; 
import DashboardIcon from './icons/DashboardIcon';
import DishIcon from './icons/DishIcon';
import CalendarIcon from './icons/CalendarIcon';
import PackageIcon from './icons/PackageIcon';
import ClipboardListIcon from './icons/ClipboardListIcon';
import UserIcon from './icons/UserIcon';
import SettingsIcon from './icons/SettingsIcon';
import LogoutIcon from './icons/LogoutIcon';
import SparklesIcon from './icons/SparklesIcon';
import TicketIcon from './icons/TicketIcon';
import UsersIcon from './icons/UserIcon'; 
import EyeIcon from './icons/EyeIcon';

interface AdminLayoutProps {
  children: React.ReactNode;
  currentPage: Page;
  setPage: (page: Page) => void;
  onLogout: () => void;
  onExitAdmin: () => void;
  currentUser: User | null;
}

interface NavItemProps {
  icon: React.ReactNode;
  label: string;
  page: Page;
  currentPage: Page;
  setPage: (page: Page) => void;
}

const NavItem: React.FC<NavItemProps> = ({ icon, label, page, currentPage, setPage }) => {
    const isActive = currentPage === page;
    return (
        <button
            onClick={() => setPage(page)}
            className={`w-full flex items-center space-x-3 px-6 py-3 transition-all duration-300 group relative overflow-hidden rounded-r-full mr-4 ${
            isActive
                ? 'bg-amber-500/10 text-amber-500'
                : 'text-stone-400 hover:text-stone-100 hover:bg-white/5'
            }`}
        >
            {isActive && <div className="absolute left-0 top-0 bottom-0 w-1 bg-amber-500"></div>}
            <div className={`transition-transform duration-300 ${isActive ? 'scale-110' : 'group-hover:scale-110'}`}>
                {icon}
            </div>
            <span className="text-sm font-medium tracking-wide">{label}</span>
        </button>
    );
};


const AdminLayout: React.FC<AdminLayoutProps> = ({ children, currentPage, setPage, onLogout, onExitAdmin, currentUser }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [currentDate, setCurrentDate] = useState('');

  useEffect(() => {
      const now = new Date();
      setCurrentDate(now.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' }));
  }, []);

  const adminNavLinks = [
    { icon: <DashboardIcon className="w-5 h-5" />, label: 'Dashboard', page: 'admin-dashboard' },
    { icon: <DishIcon className="w-5 h-5" />, label: 'Plats', page: 'admin-plats' },
    { icon: <PackageIcon className="w-5 h-5" />, label: 'Box', page: 'admin-boxs' },
    { icon: <CalendarIcon className="w-5 h-5" />, label: 'Traiteur', page: 'admin-traiteur' },
    { icon: <ClipboardListIcon className="w-5 h-5" />, label: 'Commande', page: 'admin-commandes' },
    { icon: <span className="text-lg">🛵</span>, label: 'Livreurs', page: 'admin-livreurs' },
    { icon: <span className="text-lg">⭐</span>, label: 'Avis Clients', page: 'admin-avis' },
    { icon: <TicketIcon className="w-5 h-5" />, label: 'Fidélité', page: 'admin-fidelite' },
    { icon: <UsersIcon className="w-5 h-5" />, label: 'Client', page: 'admin-clients' },
    { icon: <SparklesIcon className="w-5 h-5" />, label: 'Assistant IA', page: 'admin-ai' },
    { icon: <SettingsIcon className="w-5 h-5" />, label: 'Paramètres', page: 'admin-parametres' },
  ];

  return (
    <div className="flex h-screen bg-stone-50 font-sans text-stone-800 overflow-hidden">
      
      {/* Mobile Overlay */}
      {sidebarOpen && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden" onClick={() => setSidebarOpen(false)}></div>
      )}

      {/* Sidebar Premium */}
      <aside className={`fixed inset-y-0 left-0 z-50 bg-[#121212] w-64 shadow-2xl transition-transform duration-300 ease-in-out transform ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 lg:relative flex flex-col border-r border-white/5`}>
         
         {/* Logo Area */}
         <div className="p-8 flex items-center justify-center border-b border-white/5">
             <h1 className="text-2xl font-serif font-bold text-white tracking-widest flex items-center gap-2">
                 <span className="text-amber-500">DIGIT</span>RESTAU
             </h1>
         </div>

         {/* Admin Profile Mini */}
         <div 
            className="px-6 py-6 flex items-center gap-4 cursor-pointer hover:bg-white/5 transition-colors border-b border-white/5"
            onClick={() => setPage('admin-compte')}
         >
             <div className="w-10 h-10 rounded-full border-2 border-amber-500 p-0.5">
                 <img 
                    src={currentUser?.avatarUrl || "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"} 
                    alt="Profile" 
                    className="w-full h-full rounded-full object-cover"
                 />
             </div>
             <div className="flex-1 min-w-0">
                 <p className="text-white font-bold text-sm truncate">{currentUser?.name || 'Lawson Laure'}</p>
                 <p className="text-stone-500 text-xs uppercase tracking-wider">Propriétaire</p>
             </div>
         </div>

        {/* Navigation */}
        <nav className="flex-grow overflow-y-auto scrollbar-hide py-6 space-y-1">
           {adminNavLinks.map(link => (
                <NavItem 
                    key={link.page}
                    icon={link.icon}
                    label={link.label}
                    page={link.page as Page}
                    currentPage={currentPage}
                    setPage={(p) => { setPage(p); setSidebarOpen(false); }}
                />
           ))}
        </nav>

        {/* Exit & Logout */}
        <div className="p-6 border-t border-white/5 space-y-3">
            <button 
                onClick={onExitAdmin} 
                className="w-full flex items-center justify-center space-x-2 py-3 text-cyan-400 hover:text-cyan-300 transition-colors text-xs font-bold bg-cyan-900/20 rounded-xl hover:bg-cyan-900/30 border border-cyan-900/30 shadow-sm"
                title="Consulter le site client sans vous déconnecter"
            >
                <EyeIcon className="w-4 h-4" />
                <span>Voir le Site Client</span>
            </button>
            <button 
                onClick={onLogout} 
                className="w-full flex items-center justify-center space-x-2 py-3 text-red-400 hover:text-white transition-all text-xs font-bold bg-red-950/40 hover:bg-red-600 rounded-xl border border-red-500/30 shadow-sm active:scale-95"
                title="Se déconnecter de la session administrateur et revenir à l'accueil"
            >
                <LogoutIcon className="w-4 h-4" />
                <span>Se Déconnecter (Accueil)</span>
            </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden bg-gray-50 relative">
        
        {/* Header Mobile */}
        <header className="lg:hidden bg-white px-4 py-3 flex items-center justify-between border-b border-gray-200 shadow-sm z-20">
            <button onClick={() => setSidebarOpen(true)} className="p-2 text-stone-800 hover:bg-stone-100 rounded-lg">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>
            </button>
            <span className="font-serif font-bold text-stone-900 text-sm tracking-wider">ADMINISTRATION</span>
            <button 
                onClick={onLogout}
                className="bg-red-600 hover:bg-red-700 text-white px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 shadow-sm active:scale-95 transition"
                title="Déconnexion Admin & Retour Accueil"
            >
                <LogoutIcon className="w-3.5 h-3.5" />
                <span>Quitter</span>
            </button>
        </header>

        {/* Top Bar Desktop */}
        <header className="hidden lg:flex bg-white px-8 py-4 shadow-sm justify-between items-center border-b border-gray-200/50">
             <div>
                <h2 className="text-xl font-bold text-stone-800 capitalize">{currentDate}</h2>
             </div>
             <div className="flex items-center gap-3">
                 <button 
                    onClick={onExitAdmin} 
                    className="bg-stone-100 hover:bg-stone-200 text-stone-700 border border-stone-200 px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-2 shadow-sm"
                    title="Voir le site client sans vous déconnecter"
                 >
                    <EyeIcon className="w-3.5 h-3.5" />
                    <span>Voir le Site Client</span>
                 </button>

                 <button 
                    onClick={onLogout} 
                    className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-2 shadow-md shadow-red-600/20 active:scale-95 cursor-pointer"
                    title="Se déconnecter de l'administration et revenir à la page d'accueil"
                 >
                    <LogoutIcon className="w-3.5 h-3.5" />
                    <span>Se Déconnecter (Accueil)</span>
                 </button>

                 <div className="h-8 w-px bg-gray-200 mx-1"></div>

                 <button className="bg-amber-500 text-white px-4 py-2 rounded-xl text-xs font-bold shadow-lg shadow-amber-500/30 hover:bg-amber-600 transition animate-pulse">
                    Mode Live Actif
                 </button>
             </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-4 lg:p-8 relative scroll-smooth">
            {children}
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
