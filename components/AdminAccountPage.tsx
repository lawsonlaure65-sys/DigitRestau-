
import React, { useRef, useState } from 'react';
import UserIcon from './icons/UserIcon';
import { User } from './data';
import CameraIcon from './icons/CameraIcon';
import { authUpdateUser } from './db';

interface AdminAccountPageProps {
    currentUser?: User | null;
    onLogout?: () => void;
}

// Fonction utilitaire pour redimensionner les images (Base64)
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

const presetAvatars = [
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200',
    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200',
    'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=200',
    'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200',
];

const AdminAccountPage: React.FC<AdminAccountPageProps> = ({ currentUser, onLogout }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isUploading, setIsUploading] = useState(false);

  const saveAvatar = async (avatarUrl: string) => {
      setIsUploading(true);
      try {
          localStorage.setItem('digitrestau_admin_avatar', avatarUrl);
          await authUpdateUser({ avatarUrl });
          alert("✓ Photo d'administrateur mise à jour avec succès !");
          window.location.reload(); 
      } catch (err) {
          console.error("Upload failed", err);
          alert("✓ Photo locale mise à jour !");
          window.location.reload();
      } finally {
          setIsUploading(false);
      }
  };

  const handleAvatarChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (!file) return;

      try {
          const base64Image = await resizeImage(file, 200, 200);
          await saveAvatar(base64Image);
      } catch (err) {
          alert("Erreur lors du traitement de l'image.");
      }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <h1 className="text-3xl font-bold font-serif text-stone-900 dark:text-stone-100 flex items-center gap-3">
        <span>👤</span>
        <span>Compte Administrateur</span>
      </h1>

      <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 p-8 rounded-3xl shadow-sm">
        
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 mb-8 pb-6 border-b border-stone-100 dark:border-stone-800">
            {/* Avatar avec Upload */}
            <div className="relative group">
                 <div className="w-28 h-28 rounded-3xl overflow-hidden border-4 border-amber-500 bg-stone-100 dark:bg-stone-800 flex items-center justify-center shadow-lg">
                    {currentUser?.avatarUrl ? (
                        <img src={currentUser.avatarUrl} alt="Admin Avatar" className="w-full h-full object-cover" />
                    ) : (
                        <UserIcon className="w-14 h-14 text-amber-500" />
                    )}
                 </div>
                 <button 
                    onClick={() => fileInputRef.current?.click()}
                    disabled={isUploading}
                    className="absolute bottom-[-6px] right-[-6px] bg-amber-500 hover:bg-amber-600 text-stone-950 p-2.5 rounded-full shadow-lg border-2 border-white transition-all transform hover:scale-110"
                    title="Téléverser une photo depuis votre appareil"
                 >
                    <CameraIcon className={`w-5 h-5 ${isUploading ? 'animate-spin' : ''}`} />
                 </button>
                 <input 
                    type="file" 
                    ref={fileInputRef} 
                    className="hidden" 
                    accept="image/*"
                    onChange={handleAvatarChange}
                 />
            </div>

            <div className="text-center sm:text-left space-y-1">
                <h2 className="text-2xl font-bold text-stone-900 dark:text-stone-100">{currentUser?.name || 'Administrateur DigitRestau'}</h2>
                <p className="text-stone-500 text-sm font-mono">{currentUser?.email || 'admin@digitrestau.com'}</p>
                <div className="pt-2">
                    <span className="inline-block px-3 py-1 bg-amber-100 dark:bg-amber-900/40 text-amber-800 dark:text-amber-300 border border-amber-300 dark:border-amber-700/60 rounded-full text-xs font-bold uppercase tracking-wider">
                        👑 Super Administrateur
                    </span>
                </div>

                {/* Preset Avatars Bar */}
                <div className="pt-3">
                    <p className="text-[11px] font-bold text-stone-400 uppercase tracking-wider mb-2">
                      Ou choisissez une photo parmi la galerie :
                    </p>
                    <div className="flex items-center gap-2">
                      {presetAvatars.map((url, i) => (
                        <button
                          key={i}
                          onClick={() => saveAvatar(url)}
                          className="w-8 h-8 rounded-full overflow-hidden border-2 border-stone-200 hover:border-amber-500 transition transform hover:scale-110 shadow-sm"
                        >
                          <img src={url} alt={`Avatar preset ${i}`} className="w-full h-full object-cover" />
                        </button>
                      ))}
                    </div>
                </div>
            </div>
        </div>

        <div className="bg-slate-950 border border-white/5 rounded-lg p-6">
             <h3 className="text-lg font-bold text-white mb-4">Sécurité & Paramètres</h3>
             <p className="text-slate-400 text-sm mb-4">
                Modifiez votre mot de passe ou mettez à jour vos informations de contact. Pour des raisons de sécurité, ces modifications nécessitent une re-connexion.
             </p>
             <div className="grid gap-4">
                 <div className="flex flex-col">
                     <label className="text-xs text-slate-500 uppercase font-bold mb-1">Identifiant Staff</label>
                     <input disabled value={currentUser?.id || 'ADMIN-001'} className="bg-slate-900 border border-slate-700 text-slate-400 p-2 rounded" />
                 </div>
                 <button className="bg-slate-800 hover:bg-slate-700 text-white py-2 px-4 rounded border border-white/10 transition-colors">
                     Modifier le Mot de Passe (Bientôt disponible)
                 </button>
             </div>

             {onLogout && (
                 <div className="mt-8 pt-6 border-t border-white/10">
                     <button
                         onClick={onLogout}
                         className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-6 rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-red-600/30 transition transform active:scale-95"
                     >
                         <span>🚪</span>
                         <span>Se Déconnecter de l'Administration & Revenir à l'Accueil</span>
                     </button>
                 </div>
             )}
        </div>
      </div>
    </div>
  );
};

export default AdminAccountPage;
