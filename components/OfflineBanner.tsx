import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const OfflineBanner: React.FC = () => {
  const [isOffline, setIsOffline] = useState(!navigator.onLine);
  const [showRestored, setShowRestored] = useState(false);

  useEffect(() => {
    const handleOnline = () => {
      setIsOffline(false);
      setShowRestored(true);
      const timer = setTimeout(() => setShowRestored(false), 4000);
      return () => clearTimeout(timer);
    };

    const handleOffline = () => {
      setIsOffline(true);
      setShowRestored(false);
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  return (
    <AnimatePresence>
      {isOffline && (
        <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -50, opacity: 0 }}
          className="fixed top-0 left-0 right-0 z-[100] bg-gradient-to-r from-amber-600 via-orange-600 to-red-600 text-white py-2 px-4 shadow-xl text-center flex items-center justify-center gap-3 text-xs md:text-sm font-medium backdrop-blur-md"
        >
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-200 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-amber-300"></span>
          </span>
          <span>
            <strong>Mode Hors-ligne activé</strong> : Vous pouvez continuer à consulter le menu et votre panier !
          </span>
        </motion.div>
      )}

      {showRestored && (
        <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -50, opacity: 0 }}
          className="fixed top-0 left-0 right-0 z-[100] bg-emerald-600 text-white py-2 px-4 shadow-xl text-center flex items-center justify-center gap-2 text-xs md:text-sm font-bold"
        >
          <span>⚡ Connexion Internet rétablie ! Vos commandes sont prêtes à être envoyées.</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default OfflineBanner;
