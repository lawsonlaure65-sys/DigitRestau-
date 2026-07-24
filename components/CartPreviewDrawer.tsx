import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CartItem } from './data';
import TrashIcon from './icons/TrashIcon';
import PlusIcon from './icons/PlusIcon';
import MinusIcon from './icons/MinusIcon';
import CartIcon from './icons/CartIcon';

interface CartPreviewDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onUpdateQuantity: (dishId: string, quantity: number) => void;
  onRemoveItem: (dishId: string) => void;
  onClearCart: () => void;
  onGoToCartPage: () => void;
}

const CartPreviewDrawer: React.FC<CartPreviewDrawerProps> = ({
  isOpen,
  onClose,
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onGoToCartPage
}) => {
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 transition-opacity"
          />

          {/* Slide-over Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 250 }}
            className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-white z-50 shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Drawer Header */}
            <div className="p-5 border-b border-gray-100 flex justify-between items-center bg-stone-900 text-white">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-orange-600 rounded-full text-white">
                  <CartIcon className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-lg font-bold font-serif">Aperçu du Panier</h2>
                  <p className="text-xs text-stone-300">
                    {totalItems > 0 ? `${totalItems} article(s) sélectionné(s)` : 'Votre panier est vide'}
                  </p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-2 rounded-full hover:bg-stone-800 text-stone-400 hover:text-white transition"
                aria-label="Fermer le panier"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Cart Items List */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {cart.length === 0 ? (
                <div className="text-center py-16 flex flex-col items-center justify-center text-stone-500">
                  <div className="text-6xl mb-4">🛒</div>
                  <h3 className="text-lg font-bold text-stone-800 mb-1">Votre panier est encore vide</h3>
                  <p className="text-xs text-stone-500 max-w-xs mb-6">
                    Parcourez notre carte et ajoutez vos plats préférés en un clic.
                  </p>
                  <button
                    onClick={onClose}
                    className="px-6 py-2.5 bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold rounded-full shadow-md transition"
                  >
                    Voir le Menu
                  </button>
                </div>
              ) : (
                cart.map((item) => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="flex items-center gap-3 p-3 bg-stone-50 rounded-2xl border border-stone-200/80 shadow-sm"
                  >
                    <img
                      src={item.imageUrl}
                      alt={item.name}
                      className="w-16 h-16 rounded-xl object-cover shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-bold text-stone-900 truncate">{item.name}</h4>
                      <p className="text-xs text-orange-600 font-bold mt-0.5">
                        {item.price.toLocaleString('fr-FR')} CFA
                      </p>
                      {item.specialInstructions && (
                        <p className="text-[10px] text-stone-500 italic truncate mt-0.5">
                          Note: "{item.specialInstructions}"
                        </p>
                      )}
                    </div>

                    {/* Quantity controls */}
                    <div className="flex items-center gap-1.5 bg-white border border-gray-200 rounded-lg p-1 shrink-0">
                      <button
                        onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                        className="p-1 text-stone-600 hover:text-orange-600 transition"
                        title="Diminuer"
                      >
                        <MinusIcon className="w-3.5 h-3.5" />
                      </button>
                      <span className="text-xs font-bold w-5 text-center text-stone-900">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                        className="p-1 text-stone-600 hover:text-orange-600 transition"
                        title="Augmenter"
                      >
                        <PlusIcon className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <button
                      onClick={() => onRemoveItem(item.id)}
                      className="p-2 text-stone-400 hover:text-red-500 transition"
                      title="Supprimer"
                    >
                      <TrashIcon className="w-4 h-4" />
                    </button>
                  </motion.div>
                ))
              )}
            </div>

            {/* Cart Footer */}
            {cart.length > 0 && (
              <div className="p-5 border-t border-gray-200 bg-stone-50 space-y-3">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-stone-600 font-medium">Sous-total</span>
                  <span className="text-lg font-bold text-stone-900">
                    {totalPrice.toLocaleString('fr-FR')} CFA
                  </span>
                </div>

                <div className="flex gap-2 pt-2">
                  <button
                    onClick={onClearCart}
                    className="px-4 py-3 border border-red-200 text-red-600 hover:bg-red-50 text-xs font-bold rounded-xl transition"
                  >
                    Vider
                  </button>
                  <button
                    onClick={() => {
                      onClose();
                      onGoToCartPage();
                    }}
                    className="flex-1 bg-orange-600 hover:bg-orange-700 text-white font-bold py-3 px-4 rounded-xl shadow-lg transition flex items-center justify-center gap-2 text-sm"
                  >
                    <span>Finaliser la commande</span>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartPreviewDrawer;
