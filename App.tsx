
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';

// Data and Types
import { Dish, User, CartItem, Order, Box, Settings, initialSettings, Review, LoyaltyReward, Driver } from './components/data';
import { getDishes, saveDishes, getOrders, saveOrders, createOrder, getBoxes, saveBoxes, getSettings, saveSettings, authSignIn, authSignOut, authGetUser, authUpdateUser, getRewards, saveRewards, getDrivers, saveDrivers } from './components/db';
import { supabase } from './components/supabaseClient';

// Client Pages
import ClientHomePage from './components/ClientHomePage';
import ClientMenuPage from './components/ClientMenuPage';
import ClientCartPage from './components/ClientCartPage';
import ClientCateringPage from './components/ClientCateringPage';
import ClientBoxesPage from './components/ClientBoxesPage';
import ClientOrdersPage from './components/ClientOrdersPage';
import ClientAccountPage from './components/ClientAccountPage';
import ClientContactPage from './components/ClientContactPage';

// Admin Pages
import AdminDashboardPage from './components/AdminDashboardPage';
import AdminDishesPage from './components/AdminDishesPage';
import AdminOrdersPage from './components/AdminOrdersPage';
import AdminCateringPage from './components/AdminCateringPage';
import AdminBoxesPage from './components/AdminBoxesPage';
import AdminAccountPage from './components/AdminAccountPage';
import AdminContactPage from './components/AdminContactPage';
import AdminSettingsPage from './components/AdminSettingsPage';
import AdminMarketingPage from './components/AdminMarketingPage';
import AdminAiAssistant from './components/AdminAiAssistant';
import AdminLoyaltyPage from './components/AdminLoyaltyPage';
import AdminClientsPage from './components/AdminClientsPage';
import AdminReviewsPage from './components/AdminReviewsPage';
import AdminDriversPage from './components/AdminDriversPage';

// Layouts & Components
import ClientBottomNav from './components/ClientBottomNav';
import AdminLayout from './components/AdminLayout';
import ClientHeader from './components/Header';
import Notification from './components/Notification';
import ClientAiChat from './components/ClientAiChat';
import SplashScreen from './components/SplashScreen'; 
import InstantUpsellModal from './components/InstantUpsellModal';
import OfflineBanner from './components/OfflineBanner';
import CartPreviewDrawer from './components/CartPreviewDrawer';


export type Page = 
  | 'home' | 'menu' | 'cart' | 'traiteur' | 'boxs' | 'commande' | 'compte' | 'contact'
  | 'admin-dashboard' | 'admin-plats' | 'admin-panier' | 'admin-traiteur' | 'admin-boxs' 
  | 'admin-commandes' | 'admin-compte' | 'admin-contact' | 'admin-parametres'
  | 'admin-marketing' | 'admin-ai' | 'admin-fidelite' | 'admin-clients' | 'admin-avis' | 'admin-livreurs';

export type NotificationType = {
  id: number;
  message: string;
  type: 'success' | 'error' | 'info';
};

// Composant Bouton Retour en Haut avec animation douce Fade-In, Flottement Dynamique et Pulsation d'Attention après 5s d'inactivité
const ScrollToTopButton = () => {
    const [isVisible, setIsVisible] = useState(false);
    const [showConfirmation, setShowConfirmation] = useState(false);
    const [isIdlePulsing, setIsIdlePulsing] = useState(false);
    const idleTimerRef = useRef<NodeJS.Timeout | null>(null);

    const resetIdleTimer = () => {
        setIsIdlePulsing(false);
        if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
        idleTimerRef.current = setTimeout(() => {
            setIsIdlePulsing(true);
        }, 5000);
    };

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 300) {
                setIsVisible(true);
                resetIdleTimer();
            } else {
                setIsVisible(false);
                setIsIdlePulsing(false);
                if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
            }
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => {
            window.removeEventListener('scroll', handleScroll);
            if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
        };
    }, []);

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
        setIsIdlePulsing(false);
        if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
        setShowConfirmation(true);
        setTimeout(() => setShowConfirmation(false), 2500);
    };

    return (
        <div className="fixed bottom-20 sm:bottom-24 left-4 sm:left-6 z-40 flex flex-col items-start gap-2 pointer-events-none">
            {/* Confirmation Toast */}
            <AnimatePresence>
                {showConfirmation && (
                    <motion.div 
                        initial={{ opacity: 0, y: 10, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -10, scale: 0.9 }}
                        transition={{ duration: 0.3, ease: 'easeOut' }}
                        className="bg-stone-900 dark:bg-stone-100 text-white dark:text-stone-900 text-xs font-bold px-3.5 py-1.5 rounded-full shadow-2xl border border-stone-700 dark:border-stone-300 flex items-center gap-2 pointer-events-auto"
                    >
                        <span>⬆️</span>
                        <span>De retour en haut !</span>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Bouton ScrollToTop avec animation fade-in douce, flottement et pulsation douce d'inactivité */}
            <AnimatePresence>
                {isVisible && (
                    <div className="relative pointer-events-auto">
                        {/* Halo de pulsation douce visible après 5s d'inactivité */}
                        <AnimatePresence>
                            {isIdlePulsing && (
                                <motion.span
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    animate={{ 
                                        opacity: [0.2, 0.75, 0.2], 
                                        scale: [1, 1.4, 1] 
                                    }}
                                    exit={{ opacity: 0, scale: 0.8 }}
                                    transition={{ 
                                        duration: 2, 
                                        repeat: Infinity, 
                                        ease: "easeInOut" 
                                    }}
                                    className="absolute inset-0 rounded-full bg-amber-500/50 dark:bg-amber-400/40 blur-md pointer-events-none"
                                />
                            )}
                        </AnimatePresence>

                        <motion.button
                            initial={{ opacity: 0, y: 20, scale: 0.8 }}
                            animate={{ 
                                opacity: 1, 
                                scale: isIdlePulsing ? [1, 1.1, 1] : 1,
                                y: isIdlePulsing ? [0, -3, 0] : [0, -5, 0]
                            }}
                            exit={{ opacity: 0, y: 15, scale: 0.85 }}
                            transition={{ 
                                duration: isIdlePulsing ? 2 : 0.35, 
                                repeat: isIdlePulsing ? Infinity : 0,
                                ease: isIdlePulsing ? "easeInOut" : [0.16, 1, 0.3, 1],
                                y: { duration: 3, repeat: Infinity, ease: "easeInOut" }
                            }}
                            whileHover={{ scale: 1.15 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={scrollToTop}
                            className={`p-3.5 rounded-full text-white shadow-2xl transition-all duration-300 border cursor-pointer backdrop-blur-md relative ${
                                isIdlePulsing
                                    ? 'bg-amber-600 dark:bg-amber-500 border-amber-400 ring-4 ring-amber-500/30'
                                    : 'bg-stone-900 dark:bg-stone-800 hover:bg-orange-600 dark:hover:bg-orange-500 border-stone-700/80 dark:border-stone-700'
                            }`}
                            aria-label="Retour en haut"
                            title="Retourner en haut de la page"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M5 10l7-7m0 0l7 7m-7-7v18" />
                            </svg>
                        </motion.button>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};


const App: React.FC = () => {
  const [page, setPage] = useState<Page>('home');
  const [isLoading, setIsLoading] = useState(true); 
  const [isAdmin, setIsAdmin] = useState(false);
  const [dishes, setDishes] = useState<Dish[]>([]);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [boxes, setBoxes] = useState<Box[]>([]);
  const [rewards, setRewards] = useState<LoyaltyReward[]>([]);
  const [drivers, setDrivers] = useState<Driver[]>([]);
  const [settings, setSettings] = useState<Settings>(initialSettings);
  const [notifications, setNotifications] = useState<NotificationType[]>([]);
  
  // Marketing Vente Popup States
  const [isUpsellOpen, setIsUpsellOpen] = useState(false);
  const [upsellSuggestion, setUpsellSuggestion] = useState<Dish | null>(null);
  const [lastAddedItemName, setLastAddedItemName] = useState('');
  const [isCartPreviewOpen, setIsCartPreviewOpen] = useState(false);

  // Dark Mode state
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    try {
      return localStorage.getItem('digitrestau_theme') === 'dark';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('digitrestau_theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('digitrestau_theme', 'light');
    }
  }, [isDarkMode]);

  const toggleDarkMode = () => setIsDarkMode(prev => !prev);

  // Favoris state
  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('digitrestau_favorites');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const toggleFavorite = (dishId: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setFavorites(prev => {
      let updated: string[];
      if (prev.includes(dishId)) {
        updated = prev.filter(id => id !== dishId);
        showNotification('Plat retiré des favoris', 'info');
      } else {
        updated = [...prev, dishId];
        showNotification('Plat ajouté à vos favoris ❤️ !', 'success');
      }
      localStorage.setItem('digitrestau_favorites', JSON.stringify(updated));
      return updated;
    });
  };

  // Son de caisse enregistreuse
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const orderAudioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
      // Son pour "Ajouter au panier" (Cha-ching court)
      audioRef.current = new Audio('https://assets.mixkit.co/active_storage/sfx/2000/2000-preview.mp3');
      audioRef.current.volume = 0.5;

      // Son pour "Nouvelle Commande Admin" (Sonnerie)
      orderAudioRef.current = new Audio('https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3');
      orderAudioRef.current.volume = 1.0;
  }, []);

  const playAddToCartSound = () => {
      if (audioRef.current) {
          audioRef.current.currentTime = 0;
          audioRef.current.play().catch(e => console.log("Sound blocked", e));
      }
  };

  const playOrderNotificationSound = () => {
      if (orderAudioRef.current) {
          orderAudioRef.current.currentTime = 0;
          orderAudioRef.current.play().catch(e => console.log("Admin sound blocked", e));
      }
  };

  useEffect(() => {
    const forceLoad = setTimeout(() => {
        setIsLoading(false);
    }, 3000); 

    async function init() {
        try {
            const [dbDishes, dbOrders, dbBoxes, dbSettings, dbRewards, dbDrivers] = await Promise.all([
                getDishes(),
                getOrders(),
                getBoxes(),
                getSettings(),
                getRewards(),
                getDrivers()
            ]);
            
            setDishes(dbDishes || []);
            setOrders(dbOrders || []);
            setBoxes(dbBoxes || []);
            setSettings(dbSettings || initialSettings);
            setRewards(dbRewards || []);
            setDrivers(dbDrivers || []);
            
            const user = await authGetUser();
            const localAdmin = localStorage.getItem('digitrestau_is_admin') === 'true';
            const forcedAvatar = localStorage.getItem('digitrestau_admin_avatar');

            if (user) {
                const isSupabaseAdmin = user.user_metadata?.isAdmin === true || user.email === 'admin@digitrestau.com';
                setCurrentUser({
                    id: user.id,
                    name: user.user_metadata?.name || user.email?.split('@')[0] || 'Utilisateur',
                    email: user.email,
                    phone: user.user_metadata?.phone || '',
                    points: 120, 
                    avatarUrl: forcedAvatar || user.user_metadata?.avatarUrl || null, 
                    isAdmin: isSupabaseAdmin
                });
                
                if (isSupabaseAdmin) {
                    setIsAdmin(true);
                    setPage('admin-dashboard');
                }
            } else if (localAdmin) {
                setIsAdmin(true);
                setCurrentUser({
                    id: 'admin-local',
                    name: 'Lawson Laure (Admin)',
                    phone: '00000000',
                    email: 'admin@digitrestau.com',
                    points: 9999,
                    avatarUrl: forcedAvatar || null,
                    isAdmin: true
                });
                setPage('admin-dashboard');
            }

        } catch (e) {
            console.error("Erreur init:", e);
        }
    }
    
    init();
    return () => clearTimeout(forceLoad);
  }, []); 

  // --- REALTIME & LOCAL STORAGE SYNC (POUR LE SON ADMIN) ---
  useEffect(() => {
    // 1. Supabase Realtime
    if (supabase) {
        const ordersSubscription = supabase
            .channel('realtime-orders')
            .on('postgres_changes', { event: '*', schema: 'public', table: 'orders' }, async (payload) => {
                const freshOrders = await getOrders();
                setOrders(freshOrders);
                if (payload.eventType === 'INSERT' && isAdmin) {
                    playOrderNotificationSound();
                    showNotification('🔔 Nouvelle commande reçue !', 'success');
                }
            })
            .subscribe();
        return () => { supabase?.removeChannel(ordersSubscription); };
    }

    // 2. Local Storage Sync
    const handleStorageChange = (e: StorageEvent) => {
        if (e.key === 'digitrestau_data_orders') {
            const newOrders = e.newValue ? JSON.parse(e.newValue) : [];
            setOrders(newOrders);
            if (isAdmin && newOrders.length > orders.length) {
                playOrderNotificationSound();
                showNotification('🔔 Nouvelle commande (Locale) !', 'success');
            }
        }
    };
    
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, [isAdmin, orders]); 

  // --- CART MANAGEMENT ---
  useEffect(() => {
    try {
        const savedCart = localStorage.getItem('digitrestau-cart');
        if (savedCart) setCart(JSON.parse(savedCart));
    } catch {}
  }, []);

  useEffect(() => {
    localStorage.setItem('digitrestau-cart', JSON.stringify(cart));
  }, [cart]);
  
  const showNotification = (message: string, type: 'success' | 'error' | 'info' = 'info') => {
    const newNotification = { id: Date.now(), message, type };
    setNotifications(prev => [...prev, newNotification]);
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== newNotification.id));
    }, 4000);
  };

  const handleLogin = async (identifier: string, password: string) => {
      if (identifier === 'admin@digitrestau.com' && password === 'admin123') {
          setIsAdmin(true);
          localStorage.setItem('digitrestau_is_admin', 'true');
          
          setCurrentUser({ 
              id: 'admin-local', 
              name: 'Lawson Laure', 
              phone: '0000', 
              email: 'admin@digitrestau.com', 
              points: 0, 
              isAdmin: true,
              avatarUrl: localStorage.getItem('digitrestau_admin_avatar')
          });
          
          setPage('admin-dashboard'); 
          showNotification('Bienvenue Admin !', 'success');
          playOrderNotificationSound(); // Test sound unlock
          return;
      }

      try {
          if (!supabase) {
                const dummyUser: User = { id: `u_${identifier}`, name: 'Client Local', phone: identifier, points: 50 };
                setCurrentUser(dummyUser);
                setPage('home');
                showNotification('Connexion locale réussie.', 'success');
                return;
          }
          
          const { user } = await authSignIn(identifier, password);
          if (user) {
              const isSupabaseAdmin = user.user_metadata?.isAdmin === true || user.email === 'admin@digitrestau.com';
              if (isSupabaseAdmin) {
                  localStorage.setItem('digitrestau_is_admin', 'true'); 
                  window.location.reload(); 
              } else {
                  setPage('home');
                  window.location.reload(); 
              }
          }
      } catch (error: any) {
          showNotification('Erreur connexion. Vérifiez vos identifiants.', 'error');
      }
  };
  
  const handleLogout = async () => {
      if (supabase) await authSignOut();
      setIsAdmin(false);
      localStorage.removeItem('digitrestau_is_admin');
      setCurrentUser(null);
      setPage('home');
      window.location.reload();
  };

  const handleExitAdmin = () => {
      setIsAdmin(false);
      setPage('home');
  };

  // --- LOGIQUE D'AJOUT PANIER + MARKETING (UPSELL) ---
  const addToCart = (dish: Dish, quantity: number = 1, instructions: string = '') => {
    // 1. Jouer le son
    playAddToCartSound();

    // 2. Ajouter au panier
    setCart(prevCart => {
        const existingItem = prevCart.find(item => item.id === dish.id);
        if (existingItem) {
            return prevCart.map(item => item.id === dish.id ? { ...item, quantity: item.quantity + quantity, specialInstructions: instructions } : item);
        }
        return [...prevCart, { ...dish, quantity, specialInstructions: instructions }];
    });
    showNotification(`Ajouté au panier !`, 'success');

    // 3. Déclencher le Marketing de vente (Upsell)
    // On ne propose que si on ajoute un Plat (pas si on ajoute déjà une boisson ou un dessert)
    const isMainDish = dish.category === 'Plat Africain' || dish.category === 'Plat Européen' || dish.category === 'Entrée';
    
    if (isMainDish && dishes.length > 0) {
        // Trouver une suggestion (Boisson ou Dessert)
        const suggestions = dishes.filter(d => d.category === 'Boisson' || d.category === 'Dessert');
        if (suggestions.length > 0) {
            const randomSuggestion = suggestions[Math.floor(Math.random() * suggestions.length)];
            setLastAddedItemName(dish.name);
            setUpsellSuggestion(randomSuggestion);
            // Petit délai pour l'effet de surprise
            setTimeout(() => setIsUpsellOpen(true), 500);
        }
    }
  };

  const addUpsellItem = () => {
      if (upsellSuggestion) {
          addToCart(upsellSuggestion, 1);
          setIsUpsellOpen(false);
      }
  };

  const updateCartQuantity = (dishId: string, quantity: number) => {
    setCart(prevCart => {
        if (quantity <= 0) return prevCart.filter(item => item.id !== dishId);
        return prevCart.map(item => item.id === dishId ? { ...item, quantity } : item);
    });
  };
  
  const clearCart = () => setCart([]);
  
  const handleUpdateDishes = async (updatedDishes: Dish[], successMessage: string) => {
      setDishes(updatedDishes);
      await saveDishes(updatedDishes); 
      showNotification(successMessage, 'success');
  };
  
  const addOrder = async (newOrderData: any) => {
      const newOrder = { ...newOrderData, id: `DR-${Date.now().toString().slice(-6)}`, date: new Date().toISOString() };
      setOrders([newOrder, ...orders]);
      await createOrder(newOrder);
      // Son côté client aussi pour confirmer
      playOrderNotificationSound();
  };
  
  const addReview = async () => {};
  const editReview = async () => {};
  const deleteReview = async () => {};
  const handleUpdateOrders = async (o: Order[]) => { setOrders(o); await saveOrders(o); };
  const handleUpdateBoxes = async (b: Box[]) => { setBoxes(b); await saveBoxes(b); };
  const handleUpdateSettings = async (s: Settings) => { setSettings(s); await saveSettings(s); };
  const handleUpdateRewards = async (r: LoyaltyReward[]) => { setRewards(r); await saveRewards(r); showNotification('Programme fidélité mis à jour', 'success'); };
  const handleUpdateDrivers = async (d: Driver[]) => { setDrivers(d); await saveDrivers(d); };

  if (isLoading) {
      return <SplashScreen />;
  }

  const renderClientPage = () => {
    switch (page) {
      case 'home': return <ClientHomePage setPage={setPage} dishes={dishes} />;
      case 'menu': return (
        <ClientMenuPage 
          dishes={dishes} 
          addToCart={addToCart} 
          currentUser={currentUser} 
          addReview={addReview} 
          editReview={editReview} 
          deleteReview={deleteReview} 
          favorites={favorites}
          onToggleFavorite={toggleFavorite}
        />
      );
      case 'cart': return <ClientCartPage cart={cart} updateCartQuantity={updateCartQuantity} addToCart={addToCart} clearCart={clearCart} setPage={setPage} showNotification={showNotification} addOrder={addOrder} currentUser={currentUser} settings={settings} dishes={dishes} />;
      case 'traiteur': return <ClientCateringPage />;
      case 'boxs': return <ClientBoxesPage boxes={boxes}/>;
      case 'commande': return <ClientOrdersPage currentUser={currentUser} orders={orders} settings={settings} onUpdateOrders={handleUpdateOrders} />;
      case 'compte': return <ClientAccountPage onLogin={handleLogin} onLogout={handleLogout} currentUser={currentUser} setPage={setPage} />;
      case 'contact': return <ClientContactPage />;
      default: return <ClientHomePage setPage={setPage} dishes={dishes} />;
    }
  };

  const renderAdminPage = () => {
     switch (page) {
        case 'admin-dashboard': return <AdminDashboardPage orders={orders} dishes={dishes} setPage={setPage} />;
        case 'admin-plats': return <AdminDishesPage dishes={dishes} onUpdateDishes={handleUpdateDishes} />;
        case 'admin-commandes': return <AdminOrdersPage showNotification={showNotification} orders={orders} onUpdateOrders={handleUpdateOrders}/>;
        case 'admin-livreurs': return <AdminDriversPage drivers={drivers} onUpdateDrivers={handleUpdateDrivers} orders={orders} onUpdateOrders={handleUpdateOrders} showNotification={showNotification} />;
        case 'admin-traiteur': return <AdminCateringPage />;
        case 'admin-boxs': return <AdminBoxesPage boxes={boxes} onUpdateBoxes={handleUpdateBoxes} showNotification={showNotification}/>;
        case 'admin-compte': return <AdminAccountPage currentUser={currentUser} onLogout={handleLogout} />;
        case 'admin-contact': return <AdminContactPage />;
        case 'admin-parametres': return <AdminSettingsPage settings={settings} onUpdateSettings={handleUpdateSettings} showNotification={showNotification}/>;
        case 'admin-marketing': return <AdminMarketingPage />;
        case 'admin-ai': return <AdminAiAssistant orders={orders} dishes={dishes} />;
        case 'admin-fidelite': return <AdminLoyaltyPage rewards={rewards} onUpdateRewards={handleUpdateRewards} />;
        case 'admin-clients': return <AdminClientsPage orders={orders} />;
        case 'admin-avis': return <AdminReviewsPage dishes={dishes} onUpdateDishes={handleUpdateDishes} showNotification={showNotification} />;
        default: return <AdminDashboardPage orders={orders} dishes={dishes} setPage={setPage} />;
     }
  }

  if (isAdmin) {
    return (
        <AdminLayout currentPage={page} setPage={setPage} onLogout={handleLogout} currentUser={currentUser} onExitAdmin={handleExitAdmin}>
            <AnimatePresence mode="wait">
              <motion.div
                key={page}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: 'easeInOut' }}
              >
                {renderAdminPage()}
              </motion.div>
            </AnimatePresence>
        </AdminLayout>
    );
  }

  return (
    <div className="bg-stone-50 dark:bg-stone-950 text-stone-800 dark:text-stone-100 antialiased font-sans selection:bg-orange-200 selection:text-orange-900 min-h-screen relative pt-1 transition-colors duration-300">
      <OfflineBanner />
      <Notification notifications={notifications} />
      <ClientHeader 
        currentPage={page} 
        setPage={setPage} 
        settings={settings} 
        cart={cart}
        onOpenCartPreview={() => setIsCartPreviewOpen(true)}
        isDarkMode={isDarkMode}
        onToggleDarkMode={toggleDarkMode}
        favoritesCount={favorites.length}
      />
      <ClientAiChat dishes={dishes} settings={settings} />
      
      {/* Drawer de prévisualisation du panier */}
      <CartPreviewDrawer
        isOpen={isCartPreviewOpen}
        onClose={() => setIsCartPreviewOpen(false)}
        cart={cart}
        onUpdateQuantity={updateCartQuantity}
        onRemoveItem={(id) => updateCartQuantity(id, 0)}
        onClearCart={clearCart}
        onGoToCartPage={() => setPage('cart')}
      />

      {/* Marketing Upsell Modal */}
      {isUpsellOpen && upsellSuggestion && (
          <InstantUpsellModal 
            isOpen={isUpsellOpen} 
            onClose={() => setIsUpsellOpen(false)} 
            onAddSuggestion={addUpsellItem}
            originalItemName={lastAddedItemName}
            suggestion={upsellSuggestion}
          />
      )}

      <ScrollToTopButton />
      <main className="pb-24 min-h-screen relative z-10 overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={page}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
          >
            {renderClientPage()}
          </motion.div>
        </AnimatePresence>
      </main>
      <ClientBottomNav currentPage={page} setPage={setPage} cart={cart} />
    </div>
  );
};

export default App;
