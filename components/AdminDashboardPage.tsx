
import React, { useMemo, useState } from 'react';
import { Order, Dish } from './data';
import { supabase } from './supabaseClient';
import DishIcon from './icons/DishIcon';
import UserIcon from './icons/UserIcon';
import PackageIcon from './icons/PackageIcon'; 
import { Page } from '../App';
import TrashIcon from './icons/TrashIcon';
import CheckCircleIcon from './icons/CheckCircleIcon';
import SpeakerIcon from './icons/SpeakerIcon';

interface AdminDashboardProps {
    orders: Order[];
    dishes: Dish[];
    setPage: (page: Page) => void;
}

const StatCard: React.FC<{ title: string, value: string, color: string, icon: React.ReactNode }> = ({ title, value, color, icon }) => (
    <div className="bg-white p-4 rounded-3xl shadow-sm flex items-center space-x-4">
        <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white shrink-0 ${color}`}>
            {icon}
        </div>
        <div>
            <p className="text-stone-400 text-sm font-bold uppercase tracking-wider mb-0.5">{title}</p>
            <p className="text-2xl font-bold text-stone-900 leading-none">{value}</p>
        </div>
    </div>
);

const AdminDashboardPage: React.FC<AdminDashboardProps> = ({ orders, dishes, setPage }) => {
  const [urlInput, setUrlInput] = useState('');
  const [keyInput, setKeyInput] = useState('');
  const [activeTab, setActiveTab] = useState('Tout');
  const [showConfig, setShowConfig] = useState(false);
  const [showQrModal, setShowQrModal] = useState(false);
  const [qrAppUrl, setQrAppUrl] = useState(typeof window !== 'undefined' ? window.location.origin : 'https://digitrestau.com');
  const [tableNum, setTableNum] = useState('');
  const [qrCustomTitle, setQrCustomTitle] = useState('Numérisez pour commander au DigitRestau');
  const [copiedLink, setCopiedLink] = useState(false);

  // Computed URL
  const targetQrUrl = useMemo(() => {
    let base = qrAppUrl || window.location.origin;
    if (tableNum.trim()) {
      const separator = base.includes('?') ? '&' : '?';
      return `${base}${separator}table=${encodeURIComponent(tableNum.trim())}`;
    }
    return base;
  }, [qrAppUrl, tableNum]);

  const qrImageUrl = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(targetQrUrl)}&color=1c1917&bgcolor=ffffff`;

  const handlePrintQr = () => {
    const printWindow = window.open('', '_blank');
    if (printWindow) {
      printWindow.document.write(`
        <!DOCTYPE html>
        <html>
          <head>
            <title>Affiche QR Code DigitRestau</title>
            <style>
              body { font-family: sans-serif; text-align: center; padding: 40px; color: #1c1917; }
              .card { border: 3px solid #f59e0b; border-radius: 24px; padding: 30px; max-width: 400px; margin: 0 auto; box-shadow: 0 10px 25px rgba(0,0,0,0.1); }
              h1 { font-size: 22px; color: #d97706; margin-bottom: 5px; }
              p { font-size: 14px; color: #57534e; margin-top: 0; }
              img { width: 220px; height: 220px; margin: 20px 0; border-radius: 12px; }
              .footer { font-size: 11px; color: #78716c; margin-top: 15px; }
            </style>
          </head>
          <body>
            <div class="card">
              <h1>DigitRestau Niamey</h1>
              <p>${qrCustomTitle}</p>
              ${tableNum ? `<p style="font-size: 18px; font-weight: bold; color: #b45309;">📍 ${tableNum}</p>` : ''}
              <img src="${qrImageUrl}" alt="QR Code" />
              <p><strong>Cuisine Africaine & Traiteur Premium</strong></p>
              <div class="footer">www.digitrestau.com • Fast & Delicieux</div>
            </div>
            <script>
              window.onload = function() { window.print(); }
            </script>
          </body>
        </html>
      `);
      printWindow.document.close();
    }
  };

  const handleCopyQrLink = () => {
    navigator.clipboard.writeText(targetQrUrl);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };
  
  // Vérification de la connexion
  const isSupabaseConnected = !!supabase;

  const handleSaveKeys = () => {
      if (!urlInput || !keyInput) {
          alert("Veuillez remplir l'URL et la Clé API.");
          return;
      }
      localStorage.setItem('digitrestau_supabase_url', urlInput.trim());
      localStorage.setItem('digitrestau_supabase_key', keyInput.trim());
      alert("Paramètres enregistrés. L'application va recharger...");
      window.location.reload();
  };

  const handleResetKeys = () => {
      if (confirm("Effacer la configuration locale ?")) {
          localStorage.removeItem('digitrestau_supabase_url');
          localStorage.removeItem('digitrestau_supabase_key');
          window.location.reload();
      }
  }

  const handleEnableAudio = () => {
      const audio = new Audio('https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3');
      audio.volume = 1.0;
      audio.play()
        .then(() => alert("🔊 Son activé ! Vous entendrez une alerte à chaque nouvelle commande."))
        .catch(e => alert("Erreur : Le navigateur bloque le son. Cliquez encore ! " + e.message));
  };

  // Calculs Stats Avancées
  const stats = useMemo(() => {
      const now = new Date();
      const todayStr = now.toISOString().split('T')[0];
      const currentYearMonth = now.toISOString().slice(0, 7); // "YYYY-MM"

      const validOrders = orders.filter(o => o.status !== 'Annulée');
      const totalRevenue = validOrders.reduce((sum, o) => sum + o.total, 0);
      
      const revenueToday = validOrders
        .filter(o => o.date.startsWith(todayStr))
        .reduce((sum, o) => sum + o.total, 0);

      const revenueMonth = validOrders
        .filter(o => o.date.startsWith(currentYearMonth))
        .reduce((sum, o) => sum + o.total, 0);

      const avgOrderValue = validOrders.length > 0 ? Math.round(totalRevenue / validOrders.length) : 0;
      
      const ordersCount = orders.length;
      const waitingCount = orders.filter(o => o.status === 'En attente' || o.status === 'Confirmée' || o.status === 'En préparation').length;
      const inTransitCount = orders.filter(o => o.status === 'Prête' || o.status === 'En route' || o.status === 'En cours de livraison').length;
      const deliveredCount = orders.filter(o => o.status === 'Livrée').length;
      const cancelledCount = orders.filter(o => o.status === 'Annulée').length;

      // Distribution par statut
      const statusCounts: Record<string, number> = {
        'En attente': 0, 'Confirmée': 0, 'En préparation': 0, 'Prête': 0,
        'En route': 0, 'En cours de livraison': 0, 'Livrée': 0, 'Annulée': 0
      };
      orders.forEach(o => {
        statusCounts[o.status] = (statusCounts[o.status] || 0) + 1;
      });

      // Top Plats les plus vendus
      const dishSales: Record<string, { name: string; quantity: number; totalRevenue: number }> = {};
      orders.forEach(o => {
        if (o.status !== 'Annulée') {
          o.items.forEach(item => {
            if (!dishSales[item.name]) {
              dishSales[item.name] = { name: item.name, quantity: 0, totalRevenue: 0 };
            }
            dishSales[item.name].quantity += item.quantity;
            dishSales[item.name].totalRevenue += item.price * item.quantity;
          });
        }
      });
      const topDishes = Object.values(dishSales)
        .sort((a, b) => b.quantity - a.quantity)
        .slice(0, 5);

      // Méthodes de paiement
      const paymentCounts: Record<string, number> = {};
      orders.forEach(o => {
        const pm = o.paymentMethod || 'Espèces';
        paymentCounts[pm] = (paymentCounts[pm] || 0) + 1;
      });

      return { 
        totalRevenue, 
        revenueToday, 
        revenueMonth, 
        avgOrderValue, 
        ordersCount, 
        waitingCount, 
        inTransitCount, 
        deliveredCount, 
        cancelledCount,
        statusCounts,
        topDishes,
        paymentCounts
      };
  }, [orders]);

  return (
    <div className="pb-24 min-h-screen bg-gray-50">
      
      {/* Header Section */}
      <div className="bg-[#1a1a1a] px-6 pt-6 pb-16 rounded-b-[3rem] shadow-xl relative z-10">
          <div className="flex flex-col md:flex-row justify-between md:items-start mb-6 gap-4">
            <div>
                <h1 className="text-4xl font-bold font-serif text-white mb-1">Back-Office</h1>
                <p className="text-stone-400 text-sm">Administration DigitRestau</p>
            </div>
            
            <div className="flex flex-col gap-2 items-end">
                {/* Status Connexion BDD */}
                <div className={`p-4 rounded-2xl border transition-all duration-300 max-w-md w-full ${isSupabaseConnected ? 'bg-emerald-950/40 border-emerald-500/40' : 'bg-amber-950/40 border-amber-500/40'}`}>
                    <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-2.5">
                            <div className={`w-3 h-3 rounded-full ${isSupabaseConnected ? 'bg-emerald-500 shadow-[0_0_12px_#10b981]' : 'bg-amber-500 animate-pulse'}`}></div>
                            <div>
                                <p className={`font-bold text-xs ${isSupabaseConnected ? 'text-emerald-400' : 'text-amber-300'}`}>
                                    {isSupabaseConnected ? 'Supabase : Connecté ✓' : 'Mode Démonstration Local'}
                                </p>
                                <p className="text-[10px] text-stone-400">
                                    {isSupabaseConnected ? 'Données synchronisées en temps réel' : 'Aucune base Supabase configurée'}
                                </p>
                            </div>
                        </div>
                        
                        <button 
                            onClick={() => setShowConfig(!showConfig)} 
                            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition shadow-sm ${
                                isSupabaseConnected 
                                    ? 'bg-stone-800 hover:bg-stone-700 text-stone-300' 
                                    : 'bg-amber-500 hover:bg-amber-400 text-stone-950 font-extrabold'
                            }`}
                        >
                            {showConfig ? 'Fermer' : (isSupabaseConnected ? 'Modifier BDD' : '⚡ Connecter Supabase')}
                        </button>
                    </div>

                    {showConfig && (
                        <div className="mt-4 pt-3 border-t border-white/10 animate-fade-in text-left space-y-3">
                            <div className="bg-black/30 p-3 rounded-xl text-[11px] text-amber-200/90 leading-relaxed border border-amber-500/20">
                                <p className="font-bold mb-1 text-amber-400">💡 Comment obtenir vos identifiants Supabase (Gratuit) :</p>
                                <ol className="list-decimal list-inside space-y-0.5">
                                    <li>Créez un projet sur <strong>supabase.com</strong></li>
                                    <li>Allez dans <strong>Project Settings → API</strong></li>
                                    <li>Copiez l'<strong>URL</strong> et la clé <strong>anon / public</strong></li>
                                </ol>
                            </div>

                            <div className="space-y-2">
                                <input 
                                    type="text" 
                                    placeholder="https://xyz.supabase.co (Project URL)" 
                                    value={urlInput} 
                                    onChange={e => setUrlInput(e.target.value)}
                                    className="w-full bg-stone-900 text-white border border-stone-700 rounded-xl px-3 py-2 text-xs outline-none focus:border-amber-500 font-mono"
                                />
                                <input 
                                    type="text" 
                                    placeholder="eyJhbGci... (Clé API Anon Public)" 
                                    value={keyInput} 
                                    onChange={e => setKeyInput(e.target.value)}
                                    className="w-full bg-stone-900 text-white border border-stone-700 rounded-xl px-3 py-2 text-xs outline-none focus:border-amber-500 font-mono"
                                />
                                <div className="flex gap-2 pt-1">
                                    <button 
                                        onClick={handleSaveKeys} 
                                        className="flex-1 bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-stone-950 font-bold py-2 px-3 rounded-xl text-xs transition shadow-md active:scale-95"
                                    >
                                        Enregistrer et Connecter
                                    </button>
                                    {isSupabaseConnected && (
                                        <button 
                                            onClick={handleResetKeys} 
                                            className="bg-red-950/60 hover:bg-red-900 text-red-300 font-bold py-2 px-3 rounded-xl text-xs border border-red-800/50"
                                        >
                                            Déconnecter
                                        </button>
                                    )}
                                </div>
                            </div>
                        </div>
                    )}
                </div>
                
                {/* Boutons d'action Header */}
                <div className="flex items-center gap-2 flex-wrap justify-end">
                    <button 
                        onClick={() => setShowQrModal(true)}
                        className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-amber-500 to-orange-600 text-white rounded-full text-sm font-bold hover:from-amber-600 hover:to-orange-700 shadow-lg shadow-amber-500/20 active:scale-95 transition"
                    >
                        <span className="text-base">📱</span>
                        <span>Générer QR Code</span>
                    </button>

                    <button 
                        onClick={handleEnableAudio}
                        className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white border border-purple-500 rounded-full text-sm font-bold hover:bg-purple-500 shadow-lg shadow-purple-500/30 animate-pulse"
                    >
                        <SpeakerIcon className="w-5 h-5" />
                        <span>ACTIVER SON</span>
                    </button>
                </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
             {['Tout', 'Commandes', 'Plats', 'Stats'].map(tab => (
                 <button 
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-6 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-all ${
                        activeTab === tab 
                        ? 'bg-red-600 text-white shadow-lg shadow-red-600/30' 
                        : 'bg-white/10 text-stone-400 hover:bg-white/20'
                    }`}
                 >
                    {tab}
                 </button>
             ))}
          </div>
      </div>

      {/* Stats Cards */}
      <div className="px-6 -mt-12 relative z-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <StatCard title="Revenus du Jour" value={`${stats.revenueToday.toLocaleString('fr-FR')} F`} color="bg-emerald-500" icon={<span className="text-xl">💰</span>}/>
              <StatCard title="Revenus du Mois" value={`${stats.revenueMonth.toLocaleString('fr-FR')} F`} color="bg-blue-600" icon={<span className="text-xl">📊</span>}/>
              <StatCard title="Panier Moyen" value={`${stats.avgOrderValue.toLocaleString('fr-FR')} F`} color="bg-amber-500" icon={<span className="text-xl">🛒</span>}/>
              <StatCard title="Commandes Totales" value={stats.ordersCount.toString()} color="bg-purple-600" icon={<PackageIcon className="w-6 h-6"/>}/>
          </div>
      </div>

      {/* SECTION DASHBOARD STATISTIQUE COMPLETE */}
      <div className="px-6 mt-8 space-y-8">
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-stone-100">
              <div className="flex flex-col md:flex-row justify-between md:items-center mb-6 gap-2">
                  <div>
                      <h2 className="text-2xl font-bold font-serif text-stone-900 flex items-center gap-2">
                          <span>📊</span> Dashboard Statistique & Analytique
                      </h2>
                      <p className="text-stone-500 text-xs">Vue d'ensemble des performances de vente, statuts et plats populaires</p>
                  </div>
                  <div className="flex gap-2">
                      <span className="bg-emerald-50 text-emerald-700 text-xs font-bold px-3 py-1.5 rounded-full border border-emerald-200">
                          Total Chiffre d'Affaires: {stats.totalRevenue.toLocaleString('fr-FR')} CFA
                      </span>
                  </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  
                  {/* Répartition par Statut de Commande */}
                  <div className="bg-stone-50 p-5 rounded-2xl border border-stone-200/80">
                      <h3 className="text-sm font-bold text-stone-800 uppercase tracking-wider mb-4 flex items-center justify-between">
                          <span>Répartition des Commandes</span>
                          <span className="text-xs text-amber-700 font-mono">{stats.ordersCount} au total</span>
                      </h3>
                      
                      <div className="space-y-3">
                          {Object.entries(stats.statusCounts).map(([statusName, count]) => {
                              const percentage = stats.ordersCount > 0 ? Math.round((count / stats.ordersCount) * 100) : 0;
                              let barColor = 'bg-stone-400';
                              if (statusName === 'En attente') barColor = 'bg-orange-500';
                              if (statusName === 'Confirmée') barColor = 'bg-purple-500';
                              if (statusName === 'En préparation') barColor = 'bg-yellow-500';
                              if (statusName === 'Prête') barColor = 'bg-cyan-500';
                              if (statusName === 'En route') barColor = 'bg-indigo-500';
                              if (statusName === 'En cours de livraison') barColor = 'bg-blue-500';
                              if (statusName === 'Livrée') barColor = 'bg-emerald-500';
                              if (statusName === 'Annulée') barColor = 'bg-red-500';

                              return (
                                  <div key={statusName} className="space-y-1">
                                      <div className="flex justify-between text-xs font-bold text-stone-700">
                                          <span>{statusName}</span>
                                          <span>{count} commande(s) ({percentage}%)</span>
                                      </div>
                                      <div className="w-full bg-stone-200 h-2.5 rounded-full overflow-hidden">
                                          <div 
                                              className={`h-full ${barColor} transition-all duration-500 rounded-full`} 
                                              style={{ width: `${percentage}%` }}
                                          />
                                      </div>
                                  </div>
                              );
                          })}
                      </div>
                  </div>

                  {/* Top 5 Plats les plus vendus */}
                  <div className="bg-stone-50 p-5 rounded-2xl border border-stone-200/80">
                      <h3 className="text-sm font-bold text-stone-800 uppercase tracking-wider mb-4 flex items-center justify-between">
                          <span>Top 5 Plats les Plus Vendus</span>
                          <span>🔥</span>
                      </h3>

                      {stats.topDishes.length > 0 ? (
                          <div className="space-y-3">
                              {stats.topDishes.map((dish, idx) => (
                                  <div key={dish.name} className="flex items-center justify-between p-3 bg-white rounded-xl border border-stone-100 shadow-2xl/5">
                                      <div className="flex items-center gap-3">
                                          <div className="w-7 h-7 bg-amber-500 text-stone-950 font-black rounded-lg flex items-center justify-center text-xs">
                                              #{idx + 1}
                                          </div>
                                          <div>
                                              <p className="font-bold text-stone-900 text-sm">{dish.name}</p>
                                              <p className="text-[11px] text-stone-400">{dish.quantity} portion(s) vendue(s)</p>
                                          </div>
                                      </div>
                                      <div className="text-right">
                                          <span className="font-bold text-amber-800 text-sm">
                                              {dish.totalRevenue.toLocaleString('fr-FR')} F
                                          </span>
                                      </div>
                                  </div>
                              ))}
                          </div>
                      ) : (
                          <div className="text-center py-8 text-stone-400 text-xs">
                              Aucune vente enregistrée pour le moment.
                          </div>
                      )}
                  </div>

              </div>

              {/* Méthodes de Paiement */}
              <div className="mt-8 pt-6 border-t border-stone-100">
                  <h3 className="text-xs font-bold text-stone-400 uppercase tracking-wider mb-3">
                      Répartition des Modes de Paiement
                  </h3>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                      {Object.entries(stats.paymentCounts).map(([method, count]) => (
                          <div key={method} className="bg-stone-50 p-3.5 rounded-xl border border-stone-200/60 text-center">
                              <p className="text-xs text-stone-500 font-medium mb-1">{method}</p>
                              <p className="text-xl font-bold text-stone-900">{count} commande(s)</p>
                          </div>
                      ))}
                  </div>
              </div>

          </div>
      </div>

      {/* Quick Actions */}
      <div className="px-6 mt-8">
          <h2 className="text-xl font-bold text-stone-800 mb-4">Actions Rapides</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <button onClick={() => setPage('admin-commandes')} className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow flex flex-col items-center text-center gap-3 border border-gray-100 group">
                  <div className="w-14 h-14 bg-red-50 rounded-full flex items-center justify-center text-red-600 group-hover:scale-110 transition-transform">
                      <PackageIcon className="w-7 h-7" />
                  </div>
                  <span className="font-bold text-stone-700">Gérer Commandes</span>
              </button>
               <button onClick={() => setPage('admin-plats')} className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow flex flex-col items-center text-center gap-3 border border-gray-100 group">
                  <div className="w-14 h-14 bg-amber-50 rounded-full flex items-center justify-center text-amber-600 group-hover:scale-110 transition-transform">
                      <DishIcon className="w-7 h-7" />
                  </div>
                  <span className="font-bold text-stone-700">Modifier Carte</span>
              </button>
               <button onClick={() => setShowQrModal(true)} className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow flex flex-col items-center text-center gap-3 border border-amber-200/60 bg-gradient-to-b from-amber-50/50 to-white group">
                  <div className="w-14 h-14 bg-amber-500 rounded-full flex items-center justify-center text-white group-hover:scale-110 transition-transform shadow-md shadow-amber-500/20">
                      <span className="text-2xl">📱</span>
                  </div>
                  <span className="font-bold text-amber-900">Générer QR Code</span>
              </button>
               <button onClick={() => setPage('admin-compte')} className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow flex flex-col items-center text-center gap-3 border border-gray-100 group">
                  <div className="w-14 h-14 bg-stone-100 rounded-full flex items-center justify-center text-stone-600 group-hover:scale-110 transition-transform">
                      <UserIcon className="w-7 h-7" />
                  </div>
                  <span className="font-bold text-stone-700">Mon Compte</span>
              </button>
          </div>
      </div>

      {/* Modal Générateur de QR Code */}
      {showQrModal && (
          <div className="fixed inset-0 bg-black/75 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in" onClick={() => setShowQrModal(false)}>
              <div className="bg-white dark:bg-stone-900 rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-stone-200 dark:border-stone-800" onClick={e => e.stopPropagation()}>
                  
                  {/* Modal Header */}
                  <div className="bg-gradient-to-r from-amber-500 to-orange-600 p-6 text-white relative">
                      <button 
                          onClick={() => setShowQrModal(false)}
                          className="absolute top-4 right-4 w-9 h-9 bg-black/20 hover:bg-black/40 rounded-full text-white flex items-center justify-center transition"
                      >
                          ✕
                      </button>
                      <div className="flex items-center gap-3">
                          <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center text-2xl">
                              📱
                          </div>
                          <div>
                              <h3 className="text-xl font-bold font-serif">Générateur de QR Code</h3>
                              <p className="text-xs opacity-90">Partagez l'application ou assignez des QR codes par table</p>
                          </div>
                      </div>
                  </div>

                  {/* Modal Body */}
                  <div className="p-6 space-y-5">
                      
                      {/* Configuration inputs */}
                      <div className="space-y-3">
                          <div>
                              <label className="block text-xs font-bold text-stone-600 dark:text-stone-400 uppercase tracking-wider mb-1">
                                  URL de l'Application
                              </label>
                              <input 
                                  type="text" 
                                  value={qrAppUrl}
                                  onChange={e => setQrAppUrl(e.target.value)}
                                  className="w-full bg-stone-100 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-xl px-3 py-2 text-xs font-mono text-stone-800 dark:text-stone-200 outline-none focus:border-amber-500"
                                  placeholder="https://..."
                              />
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                              <div>
                                  <label className="block text-xs font-bold text-stone-600 dark:text-stone-400 uppercase tracking-wider mb-1">
                                      Numéro / Nom de Table (Optionnel)
                                  </label>
                                  <input 
                                      type="text" 
                                      value={tableNum}
                                      onChange={e => setTableNum(e.target.value)}
                                      className="w-full bg-stone-100 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-xl px-3 py-2 text-xs text-stone-800 dark:text-stone-200 outline-none focus:border-amber-500"
                                      placeholder="Ex: Table 04 ou VIP 1"
                                  />
                              </div>

                              <div>
                                  <label className="block text-xs font-bold text-stone-600 dark:text-stone-400 uppercase tracking-wider mb-1">
                                      Titre de l'Affiche
                                  </label>
                                  <input 
                                      type="text" 
                                      value={qrCustomTitle}
                                      onChange={e => setQrCustomTitle(e.target.value)}
                                      className="w-full bg-stone-100 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-xl px-3 py-2 text-xs text-stone-800 dark:text-stone-200 outline-none focus:border-amber-500"
                                  />
                              </div>
                          </div>
                      </div>

                      {/* Aperture QR Code Preview Card */}
                      <div className="bg-stone-50 dark:bg-stone-950 p-6 rounded-2xl border border-stone-200 dark:border-stone-800 text-center space-y-3">
                          <p className="text-xs font-bold text-stone-500 dark:text-stone-400">Aperçu en Direct du QR Code</p>
                          <div className="inline-block p-4 bg-white rounded-2xl shadow-md border border-stone-100">
                              <img 
                                  src={qrImageUrl} 
                                  alt="Aperçu QR Code" 
                                  className="w-48 h-48 mx-auto"
                              />
                          </div>
                          {tableNum && (
                              <p className="text-sm font-bold text-amber-600 dark:text-amber-400">
                                  📍 Dédié à : {tableNum}
                              </p>
                          )}
                          <p className="text-[11px] text-stone-400 font-mono break-all px-4">
                              {targetQrUrl}
                          </p>
                      </div>

                      {/* Action buttons */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                          <button
                              onClick={handlePrintQr}
                              className="w-full bg-amber-500 hover:bg-amber-600 text-stone-950 font-bold py-3 px-4 rounded-xl flex items-center justify-center gap-2 shadow-md transition active:scale-95 text-xs"
                          >
                              <span>🖨️</span>
                              <span>Imprimer Affiche QR Code</span>
                          </button>

                          <button
                              onClick={handleCopyQrLink}
                              className={`w-full font-bold py-3 px-4 rounded-xl flex items-center justify-center gap-2 transition active:scale-95 text-xs ${
                                  copiedLink 
                                      ? 'bg-emerald-600 text-white' 
                                      : 'bg-stone-800 hover:bg-stone-900 text-white'
                              }`}
                          >
                              <span>🔗</span>
                              <span>{copiedLink ? 'Lien Copié ! ✓' : 'Copier le Lien Direct'}</span>
                          </button>
                      </div>

                  </div>

                  {/* Footer */}
                  <div className="bg-stone-100 dark:bg-stone-900/50 px-6 py-3 border-t border-stone-200 dark:border-stone-800 text-center">
                      <p className="text-[11px] text-stone-500">
                          Collez ce QR Code sur vos tables, flyers ou vitrine pour permettre aux clients de commander instantanément.
                      </p>
                  </div>
              </div>
          </div>
      )}
    </div>
  );
};

export default AdminDashboardPage;
