
import React, { useState, useRef } from 'react';
import PasswordField from './PasswordField';
import PhoneField from './PhoneField';
import UserIcon from './icons/UserIcon';
import { User } from './data';
import LogoutIcon from './icons/LogoutIcon';
import { authSignUp, authUpdateUser } from './db';
import { supabase } from './supabaseClient';
import GiftIcon from './icons/GiftIcon';
import CameraIcon from './icons/CameraIcon';
import CheckCircleIcon from './icons/CheckCircleIcon';
import EyeIcon from './icons/EyeIcon';
import EyeOffIcon from './icons/EyeOffIcon';
import HomeIcon from './icons/HomeIcon';
import DashboardIcon from './icons/DashboardIcon';
import { Page } from '../App';

interface ClientAccountPageProps {
  onLogin: (identifier: string, password: string) => void;
  onLogout: () => void;
  currentUser: User | null;
  setPage: (page: Page) => void;
}

const resizeImage = (file: File, maxWidth: number, maxHeight: number): Promise<string> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = (event) => {
            const img = new Image();
            img.src = event.target?.result as string;
            img.onload = () => {
                const canvas = document.createElement('canvas');
                let width = img.width;
                let height = img.height;
                if (width > height) {
                    if (width > maxWidth) {
                        height *= maxWidth / width;
                        width = maxWidth;
                    }
                } else {
                    if (height > maxHeight) {
                        width *= maxHeight / height;
                        height = maxHeight;
                    }
                }
                canvas.width = width;
                canvas.height = height;
                const ctx = canvas.getContext('2d');
                ctx?.drawImage(img, 0, 0, width, height);
                resolve(canvas.toDataURL('image/jpeg', 0.7));
            };
            img.onerror = reject;
        };
        reader.onerror = reject;
    });
};

const ClientAccountPage: React.FC<ClientAccountPageProps> = ({ onLogin, onLogout, currentUser, setPage }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [isAdminMode, setIsAdminMode] = useState(false); // Mode Login Admin spécifique
  
  const [loginIdentifier, setLoginIdentifier] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  
  const [signupName, setSignupName] = useState('');
  const [signupPhone, setSignupPhone] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [signupPassword, setSignupPassword] = useState('');
  const [signupConfirmPassword, setSignupConfirmPassword] = useState('');
  
  const [adminCode, setAdminCode] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  
  const [showLoginPass, setShowLoginPass] = useState(false);
  const [showSignupPass, setShowSignupPass] = useState(false);
  const [showSignupConfirmPass, setShowSignupConfirmPass] = useState(false);
  const [showAdminCodePass, setShowAdminCodePass] = useState(false);
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isUploading, setIsUploading] = useState(false);

  // --- PWA Installation logic ---
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [isAppInstalled, setIsAppInstalled] = useState(false);
  const [showInstallHelp, setShowInstallHelp] = useState(false);

  React.useEffect(() => {
    if (typeof window !== 'undefined') {
      if (window.matchMedia('(display-mode: standalone)').matches || (navigator as any).standalone) {
        setIsAppInstalled(true);
      }

      const handleBeforeInstallPrompt = (e: Event) => {
        e.preventDefault();
        setDeferredPrompt(e);
      };

      window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      return () => {
        window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      };
    }
  }, []);

  const handleInstallApp = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted') {
        setIsAppInstalled(true);
      }
      setDeferredPrompt(null);
    } else {
      setShowInstallHelp(true);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);
    try {
        if (isLogin) {
            let identifier = loginIdentifier.trim();
            const cleanPhone = identifier.replace(/\s/g, '');
            if (/^\d{8,}$/.test(cleanPhone)) {
                identifier = `${cleanPhone}@digitrestau.com`;
            }
            await onLogin(identifier, loginPassword);
        } else {
            if (signupPassword !== signupConfirmPassword) throw new Error("Les mots de passe ne correspondent pas.");
            if (signupPhone && !/^\d{8}$/.test(signupPhone)) throw new Error("Le numéro de téléphone doit comporter 8 chiffres.");

            let emailToUse = signupEmail.trim();
            if (!emailToUse) {
                if (signupPhone) {
                    emailToUse = `${signupPhone}@digitrestau.com`;
                } else {
                    throw new Error("Veuillez renseigner un email ou un numéro de téléphone.");
                }
            }
            
            if (supabase) {
                await authSignUp(emailToUse, signupPassword, { name: signupName, phone: signupPhone });
                alert("Compte créé avec succès ! Connectez-vous.");
                setIsLogin(true);
                setLoginIdentifier(emailToUse.includes('@digitrestau.com') ? signupPhone : emailToUse);
            } else {
                alert("Compte créé (Mode local/démo). Connectez-vous maintenant.");
                setIsLogin(true);
                setLoginIdentifier(signupPhone || signupEmail);
            }
        }
    } catch (err: any) {
        setError(err.message || "Une erreur est survenue.");
    } finally {
        setIsLoading(false);
    }
  };
  
  const handleAdminCodeSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      const code = adminCode.trim().toUpperCase();
      if (code === 'DIGIT2024' || code === 'ADMIN123' || code === 'ADMIN') {
          localStorage.setItem('digitrestau_is_admin', 'true');
          window.location.reload(); 
      } else {
          setError("Code incorrect. Utilisez DIGIT2024 ou admin123.");
      }
  };
  
  const handleAvatarChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (!file) return;
      setIsUploading(true);
      try {
          const base64Image = await resizeImage(file, 200, 200);
          await authUpdateUser({ avatarUrl: base64Image });
          window.location.reload();
      } catch (err) {
          alert("Erreur photo.");
      } finally {
          setIsUploading(false);
      }
  };

  // --- Écran Connecté (Profil) ---
  if (currentUser) {
    return (
        <section className="pt-24 pb-10 min-h-screen bg-gray-50">
             <div className="container mx-auto px-6">
                 <div className="max-w-md mx-auto bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
                    
                    {/* Header Profil */}
                    <div className="bg-gradient-to-r from-[#ff7e5f] to-[#feb47b] p-8 text-center text-white relative">
                        <div className="relative inline-block">
                            <div className="w-24 h-24 rounded-full border-4 border-white/30 overflow-hidden bg-white mx-auto shadow-md">
                                {currentUser.avatarUrl ? (
                                    <img src={currentUser.avatarUrl} alt="Avatar" className="w-full h-full object-cover" />
                                ) : (
                                    <UserIcon className="w-full h-full p-4 text-[#feb47b]" />
                                )}
                            </div>
                            <button onClick={() => fileInputRef.current?.click()} className="absolute bottom-0 right-0 bg-white text-[#ff7e5f] p-1.5 rounded-full shadow hover:bg-gray-100">
                                <CameraIcon className="w-4 h-4" />
                            </button>
                            <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleAvatarChange} />
                        </div>
                        <h2 className="text-2xl font-bold mt-4">{currentUser.name}</h2>
                        <p className="text-white/80 text-sm">{currentUser.phone || currentUser.email}</p>
                        {currentUser.isAdmin && <span className="inline-block mt-2 px-3 py-0.5 bg-white/20 rounded-full text-xs font-bold uppercase border border-white/40">Administrateur</span>}
                    </div>

                    {/* Stats Points */}
                    <div className="grid grid-cols-2 divide-x divide-gray-100 border-b border-gray-100">
                        <div className="p-4 text-center">
                            <span className="block text-2xl font-bold text-[#ea580c]">{currentUser.points || 0}</span>
                            <span className="text-xs text-gray-500 uppercase tracking-wider">Points Fidélité</span>
                        </div>
                        <div className="p-4 text-center">
                            <span className="block text-2xl font-bold text-[#ea580c]">Gold</span>
                            <span className="text-xs text-gray-500 uppercase tracking-wider">Statut</span>
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="p-6 space-y-4">
                        
                        {/* BOUTON INSTALLER APPLICATION PWA */}
                        <div className="bg-gradient-to-r from-amber-50 to-orange-50 dark:from-stone-800 dark:to-stone-800/80 border border-amber-200/80 dark:border-amber-700/40 rounded-2xl p-4 space-y-2">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-xl bg-amber-500 text-white flex items-center justify-center text-xl shadow-md">
                                        📱
                                    </div>
                                    <div className="text-left">
                                        <h4 className="text-sm font-bold text-stone-900 dark:text-stone-100">Application Mobile</h4>
                                        <p className="text-xs text-stone-500 dark:text-stone-400">
                                            {isAppInstalled ? "Déjà installée sur cet appareil ✓" : "Accès rapide 1-clic depuis votre écran d'accueil"}
                                        </p>
                                    </div>
                                </div>
                            </div>
                            <button
                                onClick={handleInstallApp}
                                className={`w-full py-3 px-4 rounded-xl font-bold text-xs flex items-center justify-center gap-2 shadow-md transition transform active:scale-95 ${
                                    isAppInstalled
                                        ? 'bg-stone-800 dark:bg-stone-700 text-white cursor-default'
                                        : 'bg-gradient-to-r from-amber-500 to-orange-600 text-white hover:from-amber-600 hover:to-orange-700'
                                }`}
                            >
                                <span className="text-base">{isAppInstalled ? '✓' : '📲'}</span>
                                <span>{isAppInstalled ? "Application déjà installée" : "Installer l'application DigitRestau"}</span>
                            </button>
                        </div>

                        {/* GROS BOUTON ADMIN SI CONNECTÉ ADMIN */}
                        {currentUser.isAdmin && (
                            <button 
                                onClick={() => window.location.reload()} 
                                className="w-full flex justify-center items-center gap-3 py-4 bg-stone-900 text-white rounded-xl font-bold shadow-lg hover:bg-stone-800 transition-all transform hover:scale-105"
                            >
                                <DashboardIcon className="w-6 h-6 text-amber-500" />
                                OUVRIR LE BACK-OFFICE
                            </button>
                        )}

                        <button onClick={onLogout} className="w-full flex justify-center items-center gap-2 py-3 border-2 border-red-100 text-red-500 rounded-xl font-bold hover:bg-red-50 transition-colors">
                            <LogoutIcon className="w-5 h-5" /> Se Déconnecter
                        </button>
                    </div>
                 </div>
            </div>
        </section>
    );
  }

  // --- Écran Login / Inscription / Admin Login ---
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col pt-20 pb-20 relative">
      
      {/* Bouton Retour Accueil */}
      <button 
        onClick={() => setPage('home')}
        className="absolute top-4 left-4 z-50 bg-white/80 backdrop-blur border border-gray-200 text-stone-600 px-4 py-2 rounded-full shadow-sm hover:bg-white flex items-center gap-2 text-sm font-bold transition-all"
      >
        <HomeIcon className="w-4 h-4" /> Accueil
      </button>

      <div className="flex-grow container mx-auto px-6 flex flex-col items-center justify-center">
          
          <div className="w-full max-w-sm">
            {/* Header */}
            <div className="flex items-center gap-2 mb-6 justify-center">
                <h2 className="text-3xl font-bold text-[#ea580c] font-serif">
                    {isAdminMode ? 'Espace Admin' : (isLogin ? 'Connexion' : 'Inscription')}
                </h2>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-8 text-center border-t-4 border-[#ff7e5f]">
                
                {/* Icône */}
                <div className="mx-auto w-20 h-20 mb-6 bg-orange-50 rounded-full flex items-center justify-center text-[#ff7e5f]">
                     {isAdminMode ? <DashboardIcon className="w-10 h-10" /> : <UserIcon className="w-10 h-10" />}
                </div>

                {isAdminMode ? (
                    // --- FORMULAIRE ADMIN (CODE) ---
                    <form onSubmit={handleAdminCodeSubmit} className="space-y-4 text-left animate-fade-in">
                        <p className="text-sm text-stone-500 text-center mb-2">Entrez votre code d'accès sécurisé.</p>
                        
                        <div className="bg-amber-50 border border-amber-200 rounded-xl p-2.5 text-center text-xs text-amber-900 font-medium">
                            🔑 Code secret administrateur : <span className="font-mono font-bold text-amber-700">DIGIT2024</span> ou <span className="font-mono font-bold text-amber-700">admin123</span>
                        </div>

                        {error && <div className="text-red-500 text-xs text-center bg-red-50 p-2 rounded font-bold border border-red-200">{error}</div>}
                        <div className="relative">
                            <input 
                                type={showAdminCodePass ? "text" : "password"} 
                                placeholder="Code Secret (ex: DIGIT2024)" 
                                value={adminCode} 
                                onChange={(e) => setAdminCode(e.target.value)} 
                                className="w-full p-4 bg-stone-50 border-2 border-stone-200 rounded-xl outline-none focus:border-stone-800 text-center text-lg tracking-widest font-mono"
                                autoFocus
                            />
                             <button 
                                type="button"
                                onClick={() => setShowAdminCodePass(!showAdminCodePass)}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-stone-800"
                            >
                                {showAdminCodePass ? <EyeOffIcon className="w-5 h-5"/> : <EyeIcon className="w-5 h-5"/>}
                            </button>
                        </div>
                        <button type="submit" className="w-full bg-stone-900 text-white font-bold py-3 rounded-lg shadow-md hover:bg-black transition-all">
                            Accéder
                        </button>
                        <button type="button" onClick={() => { setIsAdminMode(false); setError(null); }} className="text-sm text-stone-400 underline w-full text-center mt-2">
                            Retour Client
                        </button>
                    </form>
                ) : isLogin ? (
                    // --- LOGIN CLIENT ---
                    <>
                        <form onSubmit={handleSubmit} className="space-y-4 text-left animate-fade-in">
                            {error && <div className="text-red-500 text-xs text-center bg-red-50 p-2 rounded">{error}</div>}
                            
                            <div>
                                <label className="block text-xs font-bold text-gray-400 uppercase mb-1 tracking-wider">TÉLÉPHONE OU EMAIL</label>
                                <input 
                                    type="text" 
                                    value={loginIdentifier} 
                                    onChange={(e) => setLoginIdentifier(e.target.value)} 
                                    placeholder="Ex: 90909090"
                                    className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg outline-none focus:border-[#ff7e5f] focus:ring-1 focus:ring-[#ff7e5f] transition-all"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-gray-400 uppercase mb-1 tracking-wider">MOT DE PASSE</label>
                                <div className="relative">
                                    <input 
                                        type={showLoginPass ? "text" : "password"} 
                                        value={loginPassword} 
                                        onChange={(e) => setLoginPassword(e.target.value)} 
                                        placeholder="••••••"
                                        className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg outline-none focus:border-[#ff7e5f] focus:ring-1 focus:ring-[#ff7e5f] transition-all pr-10"
                                    />
                                    <button 
                                        type="button"
                                        onClick={() => setShowLoginPass(!showLoginPass)}
                                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#ea580c] focus:outline-none transition-colors"
                                    >
                                        {showLoginPass ? <EyeOffIcon className="w-5 h-5"/> : <EyeIcon className="w-5 h-5"/>}
                                    </button>
                                </div>
                            </div>

                            <button 
                                type="submit" 
                                disabled={isLoading}
                                className="w-full bg-gradient-to-r from-[#ff7e5f] to-[#feb47b] hover:from-[#ea580c] hover:to-[#ff7e5f] text-white font-bold py-3 rounded-lg shadow-md transition-all transform active:scale-95 mt-4"
                            >
                                {isLoading ? 'Connexion...' : 'Se Connecter'}
                            </button>
                        </form>

                        <div className="mt-6 pt-4 border-t border-gray-100">
                            <p className="text-xs text-gray-400 mb-2">Pas encore de compte ?</p>
                            <button 
                                onClick={() => setIsLogin(false)}
                                className="w-full bg-gray-50 hover:bg-gray-100 text-stone-600 font-bold py-3 rounded-lg transition-colors border border-gray-200"
                            >
                                Créer un compte
                            </button>
                        </div>
                    </>
                ) : (
                    // --- SIGNUP CLIENT ---
                    <>
                        <form onSubmit={handleSubmit} className="space-y-3 text-left animate-fade-in">
                            {error && <div className="text-red-500 text-xs text-center bg-red-50 p-2 rounded">{error}</div>}
                            <input type="text" placeholder="Nom Complet" required value={signupName} onChange={e => setSignupName(e.target.value)} className="w-full p-3 bg-gray-50 border rounded-lg outline-none focus:border-[#ff7e5f]"/>
                            <input type="tel" placeholder="Téléphone (8 chiffres)" value={signupPhone} onChange={e => setSignupPhone(e.target.value)} className="w-full p-3 bg-gray-50 border rounded-lg outline-none focus:border-[#ff7e5f]"/>
                            
                            <div className="relative">
                                <input type={showSignupPass ? "text" : "password"} placeholder="Mot de passe" required value={signupPassword} onChange={e => setSignupPassword(e.target.value)} className="w-full p-3 bg-gray-50 border rounded-lg outline-none focus:border-[#ff7e5f] pr-10"/>
                                <button type="button" onClick={() => setShowSignupPass(!showSignupPass)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#ea580c]">{showSignupPass ? <EyeOffIcon className="w-5 h-5"/> : <EyeIcon className="w-5 h-5"/>}</button>
                            </div>
                            <div className="relative">
                                <input type={showSignupConfirmPass ? "text" : "password"} placeholder="Confirmer mot de passe" required value={signupConfirmPassword} onChange={e => setSignupConfirmPassword(e.target.value)} className="w-full p-3 bg-gray-50 border rounded-lg outline-none focus:border-[#ff7e5f] pr-10"/>
                                <button type="button" onClick={() => setShowSignupConfirmPass(!showSignupConfirmPass)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#ea580c]">{showSignupConfirmPass ? <EyeOffIcon className="w-5 h-5"/> : <EyeIcon className="w-5 h-5"/>}</button>
                            </div>

                            <button type="submit" disabled={isLoading} className="w-full bg-gradient-to-r from-[#ff7e5f] to-[#feb47b] hover:from-[#ea580c] hover:to-[#ff7e5f] text-white font-bold py-3 rounded-lg shadow-md mt-2">
                                {isLoading ? 'Création...' : "S'inscrire"}
                            </button>
                        </form>
                        <button onClick={() => setIsLogin(true)} className="text-sm text-stone-500 mt-4 underline hover:text-[#ea580c]">Retour à la connexion</button>
                    </>
                )}
            </div>

            {/* Bouton rapide d'installation mobile pour visiteurs */}
            {!isAdminMode && (
                <div className="mt-4 text-center">
                    <button
                        onClick={handleInstallApp}
                        className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-amber-500 to-orange-600 text-white hover:from-amber-600 hover:to-orange-700 rounded-full text-xs font-bold transition shadow-md active:scale-95"
                    >
                        <span>📱</span>
                        <span>Installer l'application DigitRestau sur Mobile</span>
                    </button>
                </div>
            )}

            {/* Lien Admin Footer - Visible seulement si non connecté */}
            {!isAdminMode && (
                <div className="mt-6 text-center">
                    <button onClick={() => setIsAdminMode(true)} className="text-xs font-bold text-stone-300 hover:text-stone-500 uppercase tracking-widest transition-colors">
                        Espace Administration
                    </button>
                </div>
            )}

          </div>
      </div>

      {/* Modal d'instructions d'installation PWA */}
      {showInstallHelp && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[80] flex items-center justify-center p-4 animate-fade-in" onClick={() => setShowInstallHelp(false)}>
          <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-3xl max-w-md w-full overflow-hidden shadow-2xl text-stone-800 dark:text-stone-100" onClick={e => e.stopPropagation()}>
            <div className="bg-gradient-to-r from-amber-500 to-orange-600 p-6 text-white text-center relative">
              <button 
                onClick={() => setShowInstallHelp(false)}
                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-black/20 hover:bg-black/40 text-white flex items-center justify-center transition"
              >
                ✕
              </button>
              <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center text-2xl mx-auto mb-2 backdrop-blur-sm">
                📲
              </div>
              <h3 className="text-lg font-bold font-serif">Installer DigitRestau</h3>
              <p className="text-xs opacity-90">Ajoutez l'application sur l'écran d'accueil de votre téléphone</p>
            </div>

            <div className="p-6 space-y-4 text-left text-xs">
              
              {/* iOS Safari */}
              <div className="p-4 bg-stone-50 dark:bg-stone-800/60 rounded-2xl border border-stone-200 dark:border-stone-700 space-y-2">
                <div className="flex items-center gap-2 font-bold text-amber-600 dark:text-amber-400 text-sm">
                  <span>🍎</span>
                  <span>Sur iPhone / iPad (Safari) :</span>
                </div>
                <ol className="list-decimal list-inside space-y-1.5 text-stone-600 dark:text-stone-300 leading-relaxed">
                  <li>Appuyez sur le bouton <strong>Partager</strong> <span className="inline-block px-1.5 py-0.5 bg-stone-200 dark:bg-stone-700 rounded">⎋ / ⊞</span> en bas de Safari.</li>
                  <li>Défilez vers le bas et sélectionnez <strong>"Sur l'écran d'accueil"</strong> <span className="inline-block px-1.5 py-0.5 bg-stone-200 dark:bg-stone-700 rounded">➕</span>.</li>
                  <li>Appuyez sur <strong>Ajouter</strong> en haut à droite.</li>
                </ol>
              </div>

              {/* Android Chrome */}
              <div className="p-4 bg-stone-50 dark:bg-stone-800/60 rounded-2xl border border-stone-200 dark:border-stone-700 space-y-2">
                <div className="flex items-center gap-2 font-bold text-amber-600 dark:text-amber-400 text-sm">
                  <span>🤖</span>
                  <span>Sur Android (Chrome / Navigateurs) :</span>
                </div>
                <ol className="list-decimal list-inside space-y-1.5 text-stone-600 dark:text-stone-300 leading-relaxed">
                  <li>Appuyez sur le menu à 3 points <strong>⋮</strong> en haut à droite.</li>
                  <li>Appuyez sur <strong>"Installer l'application"</strong> ou <strong>"Ajouter à l'écran d'accueil"</strong>.</li>
                  <li>Confirmez en appuyant sur <strong>Installer</strong>.</li>
                </ol>
              </div>

              {/* Direct prompt if available */}
              {deferredPrompt && (
                <button
                  onClick={handleInstallApp}
                  className="w-full bg-amber-500 hover:bg-amber-600 text-stone-950 font-bold py-3 rounded-xl shadow-lg transition active:scale-95 text-xs text-center"
                >
                  ✨ Déclencher l'installation automatique
                </button>
              )}

              <button
                onClick={() => setShowInstallHelp(false)}
                className="w-full bg-stone-100 dark:bg-stone-800 hover:bg-stone-200 text-stone-700 dark:text-stone-300 font-bold py-2.5 rounded-xl transition text-xs text-center"
              >
                Fermer
              </button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        .animate-fade-in { animation: fadeIn 0.3s ease-out; }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(5px); } to { opacity: 1; transform: translateY(0); } }
      `}</style>
    </div>
  );
};

export default ClientAccountPage;
