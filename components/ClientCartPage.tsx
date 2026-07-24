
import React, { useState, useMemo, useEffect } from 'react';
import { CartItem, User, Order, Settings, Dish } from './data';
import CartIcon from './icons/CartIcon';
import TrashIcon from './icons/TrashIcon';
import PlusIcon from './icons/PlusIcon';
import MinusIcon from './icons/MinusIcon';
import { Page } from '../App';
import PhoneField from './PhoneField';
import ClockIcon from './icons/ClockIcon';
import PaymentModal from './PaymentModal';
import CreditCardIcon from './icons/CreditCardIcon';
import WhatsAppIcon from './icons/WhatsAppIcon';

interface ClientCartPageProps {
  cart: CartItem[];
  updateCartQuantity: (dishId: string, quantity: number) => void;
  addToCart: (dish: Dish, quantity: number, instructions: string) => void;
  clearCart: () => void;
  setPage: (page: Page) => void;
  showNotification: (message: string, type: 'success' | 'error' | 'info') => void;
  addOrder: (newOrder: Omit<Order, 'id' | 'date' | 'status'>) => void;
  currentUser: User | null;
  settings: Settings;
  dishes: Dish[];
}

const UpsellModal: React.FC<{ 
    isOpen: boolean; 
    onClose: () => void; 
    onConfirm: () => void; 
    dishes: Dish[]; 
    addToCart: (dish: Dish) => void 
}> = ({ isOpen, onClose, onConfirm, dishes, addToCart }) => {
    if (!isOpen) return null;

    // Logique de Marketing de Vente : Sélection intelligente
    const upsellItems = useMemo(() => {
        // On filtre pour trouver : Jus naturels (priorité), Desserts, Entrées
        const candidates = dishes.filter(d => {
            const isJuice = d.category === 'Boisson' && (d.name.toLowerCase().includes('jus') || d.name.toLowerCase().includes('bouye') || d.name.toLowerCase().includes('bissap'));
            const isDessert = d.category === 'Dessert';
            const isStarter = d.category === 'Entrée';
            return isJuice || isDessert || isStarter;
        });
        
        // Mélanger et prendre 3 articles
        return candidates.sort(() => 0.5 - Math.random()).slice(0, 3);
    }, [dishes]);

    return (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-[80] p-4 backdrop-blur-sm animate-fade-in">
            <div className="bg-white w-full max-w-lg rounded-2xl shadow-2xl p-6 relative">
                <button onClick={onConfirm} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 font-bold text-xl">&times;</button>
                
                <h3 className="text-2xl font-bold text-center mb-2 font-serif text-stone-900">
                    Complétez votre repas ! 🍹🍰
                </h3>
                <p className="text-center text-stone-500 mb-6 text-sm">
                    Nos clients ajoutent souvent un <strong>jus frais naturel</strong>, une <strong>entrée</strong> ou un <strong>dessert</strong>.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                    {upsellItems.map(item => (
                        <div key={item.id} className="bg-stone-50 rounded-xl p-3 text-center border border-gray-100 hover:shadow-md transition-shadow flex flex-col">
                            <img src={item.imageUrl} alt={item.name} className="w-16 h-16 mx-auto rounded-full object-cover mb-2 shadow-sm" />
                            <p className="font-bold text-stone-800 text-sm h-10 overflow-hidden leading-tight flex items-center justify-center">{item.name}</p>
                            <p className="text-orange-600 font-bold text-sm mb-2">{item.price} F</p>
                            <button 
                                onClick={() => addToCart(item)}
                                className="mt-auto w-full bg-white border border-gray-200 text-stone-700 text-xs font-bold py-1.5 rounded-full hover:bg-orange-500 hover:text-white transition-colors"
                            >
                                + Ajouter
                            </button>
                        </div>
                    ))}
                </div>

                <div className="flex gap-4">
                    <button 
                        onClick={onConfirm}
                        className="flex-1 py-3 bg-gray-100 hover:bg-gray-200 text-stone-600 rounded-xl font-bold transition-colors"
                    >
                        Non merci
                    </button>
                    <button 
                        onClick={onConfirm}
                        className="flex-1 py-3 bg-green-600 hover:bg-green-700 text-white rounded-xl font-bold transition-colors shadow-lg"
                    >
                        Continuer vers Paiement
                    </button>
                </div>
            </div>
        </div>
    );
}

const ClientCartPage: React.FC<ClientCartPageProps> = ({ cart, updateCartQuantity, addToCart, clearCart, setPage, showNotification, addOrder, currentUser, settings, dishes }) => {
  const [customerName, setCustomerName] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [phoneError, setPhoneError] = useState<string | null>(null);
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState('');
  const [deliveryFee, setDeliveryFee] = useState(0);
  const [isNightRate, setIsNightRate] = useState(false);

  // Calculateur de pourboire
  const [tipPercent, setTipPercent] = useState<number | 'custom'>(0);
  const [customTip, setCustomTip] = useState<number>(0);

  const [showUpsellModal, setShowUpsellModal] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [whatsappUrl, setWhatsappUrl] = useState('');

  const handleAddToCartFromUpsell = (dish: Dish) => {
      addToCart(dish, 1, '');
      showNotification(`${dish.name} ajouté !`, 'success');
  };

  useEffect(() => {
    if (currentUser) {
        setCustomerName(currentUser.name);
        setCustomerPhone(currentUser.phone);
    }
  }, [currentUser]);

  useEffect(() => {
    if (deliveryAddress.trim() === '') {
        setDeliveryFee(0);
        return;
    }

    const fees = settings.deliveryFees;
    const zones = settings.deliveryZones;
    
    const now = new Date();
    const currentHour = now.getHours();
    const isAfter21h = currentHour >= 21 || currentHour < 6;
    setIsNightRate(isAfter21h);

    const lowerCaseAddress = deliveryAddress.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    const isCentreVille = zones?.centreVille.some(q => lowerCaseAddress.includes(q.toLowerCase()));
    
    if (isCentreVille) {
        setDeliveryFee(isAfter21h ? fees.nightCentreVille : fees.centreVille);
    } else {
        setDeliveryFee(isAfter21h ? fees.nightPeripherie : fees.peripherie);
    }

  }, [deliveryAddress, settings]);


  const subTotal = useMemo(() => cart.reduce((total, item) => total + item.price * item.quantity, 0), [cart]);

  const tipAmount = useMemo(() => {
    if (tipPercent === 'custom') return Math.max(0, customTip || 0);
    return Math.round((subTotal * tipPercent) / 100);
  }, [subTotal, tipPercent, customTip]);

  const total = subTotal + deliveryFee + tipAmount;

  const isFormValid = customerName.trim() !== '' && deliveryAddress.trim() !== '' && customerPhone.length === 8 && /^\d{8}$/.test(customerPhone);
  
  const handleCheckoutProcess = async (paymentMethod: string, isOnline: boolean = false) => {
    const itemsSummary = cart.map(item => `- ${item.quantity}x ${item.name} (${(item.price * item.quantity).toLocaleString('fr-FR')} CFA)`).join('\n');
    
    const message = `
*Nouvelle Commande - DigitRestau*

Bonjour, je souhaite passer la commande suivante :

*Client :* ${customerName}
*Téléphone :* ${customerPhone}
*Adresse de livraison :* ${deliveryAddress}
*Moyen de paiement :* ${paymentMethod} ${isOnline ? '(PAYÉ EN LIGNE ✅)' : ''}

*Détails de la commande :*
${itemsSummary}

-----------------------------------
*Sous-total :* ${subTotal.toLocaleString('fr-FR')} CFA
*Livraison :* ${deliveryFee.toLocaleString('fr-FR')} CFA ${isNightRate ? '(Tarif Nuit)' : ''}
${tipAmount > 0 ? `*Pourboire livreur :* ${tipAmount.toLocaleString('fr-FR')} CFA\n` : ''}*TOTAL À PAYER :* *${total.toLocaleString('fr-FR')} CFA*

Merci !
    `;

    const newOrderData = {
        customerName,
        customerId: currentUser?.id || 'guest',
        customerPhone,
        deliveryAddress,
        items: cart.map(({ id, name, quantity, price, specialInstructions }) => ({ id, name, quantity, price, specialInstructions })),
        deliveryFee,
        total,
        status: isOnline ? 'Confirmée' : 'Confirmée', 
        paymentMethod: paymentMethod,
    };

    // @ts-ignore
    addOrder({ ...newOrderData });

    const url = `https://wa.me/22770032552?text=${encodeURIComponent(message.trim())}`;
    setWhatsappUrl(url);

    clearCart();
    setShowSuccessModal(true);
  };

  const handlePreSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      if (!currentUser) {
        showNotification("Veuillez vous connecter pour passer une commande.", 'error');
        setPage('compte');
        return;
      }
      if (!isFormValid) {
        showNotification('Veuillez remplir tous les champs correctement.', 'error');
        return;
      }
      if (selectedPaymentMethod === '') {
          showNotification('Veuillez choisir un moyen de paiement.', 'error');
          return;
      }
      
      // DÉCLENCHEMENT DU MARKETING DE VENTE (UPSELL)
      setShowUpsellModal(true);
  };

  const handleConfirmUpsell = () => {
      setShowUpsellModal(false);
      // Après l'upsell, on procède au paiement
      if (selectedPaymentMethod === 'online') {
          setShowPaymentModal(true);
      } else {
          handleCheckoutProcess(selectedPaymentMethod, false);
      }
  };

  const handleCloseModal = () => {
      setShowSuccessModal(false);
      setPage('commande');
  };
  
  return (
    <section id="cart" className="pt-28 pb-10 min-h-screen bg-stone-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
            <div className="inline-block bg-white p-4 rounded-full mb-4 border border-gray-200 shadow-lg">
                <CartIcon className="w-10 h-10 text-orange-600" />
            </div>
          <h2 className="text-4xl font-bold font-serif text-stone-900 mb-4">Votre Panier</h2>
        </div>

        <div className="max-w-4xl mx-auto">
            {cart.length > 0 ? (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-lg border border-gray-100 space-y-4">
                    <h3 className="text-xl font-bold text-stone-800 border-b border-gray-100 pb-3 mb-3">Articles</h3>
                    {cart.map(item => (
                        <div key={item.id} className="flex items-center space-x-4 border-b border-gray-50 pb-4 last:border-0">
                            <img src={item.imageUrl} alt={item.name} className="w-20 h-20 object-cover rounded-lg shadow-sm border border-gray-200"/>
                            <div className="flex-grow">
                                <p className="font-bold text-stone-900">{item.name}</p>
                                <p className="text-sm text-orange-600 font-semibold">{item.price.toLocaleString('fr-FR')} CFA</p>
                                {item.specialInstructions && <p className="text-xs text-stone-500 italic mt-1">Note: {item.specialInstructions}</p>}
                            </div>
                            <div className="flex items-center space-x-2 bg-gray-50 rounded-lg p-1">
                                <button onClick={() => updateCartQuantity(item.id, item.quantity - 1)} className="p-1 rounded bg-white text-stone-600 shadow-sm hover:text-stone-900"><MinusIcon className="w-3 h-3"/></button>
                                <span className="font-bold w-6 text-center text-stone-800 text-sm">{item.quantity}</span>
                                <button onClick={() => updateCartQuantity(item.id, item.quantity + 1)} className="p-1 rounded bg-white text-stone-600 shadow-sm hover:text-stone-900"><PlusIcon className="w-3 h-3"/></button>
                            </div>
                            <p className="font-bold w-20 text-right text-stone-900">{(item.price * item.quantity).toLocaleString('fr-FR')} CFA</p>
                             <button onClick={() => updateCartQuantity(item.id, 0)} className="p-2 text-stone-400 hover:text-red-500 rounded-full transition"><TrashIcon className="w-5 h-5"/></button>
                        </div>
                    ))}
                      <div className="border-t border-gray-100 pt-4 space-y-3">
                        {/* Calculateur de Pourboire */}
                        <div className="bg-stone-50 border border-stone-200/80 rounded-2xl p-4 text-left shadow-xs">
                            <div className="flex items-center justify-between mb-2">
                                <label className="text-xs font-bold text-stone-800 flex items-center gap-1.5 uppercase tracking-wide">
                                    <span>💝</span>
                                    <span>Calculateur de Pourboire Livreur</span>
                                </label>
                                {tipAmount > 0 && (
                                    <span className="text-xs font-black text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                                        +{tipAmount.toLocaleString('fr-FR')} CFA
                                    </span>
                                )}
                            </div>
                            <p className="text-[11px] text-stone-500 mb-3">
                                Récompensez votre livreur pour un service rapide et chaleureux !
                            </p>

                            <div className="grid grid-cols-5 gap-1.5 mb-2">
                                {[
                                    { label: '0%', val: 0 },
                                    { label: '5%', val: 5 },
                                    { label: '10%', val: 10 },
                                    { label: '15%', val: 15 },
                                    { label: 'Autre', val: 'custom' as const },
                                ].map((item) => {
                                    const isSelected = tipPercent === item.val;
                                    return (
                                        <button
                                            key={String(item.val)}
                                            type="button"
                                            onClick={() => setTipPercent(item.val)}
                                            className={`py-1.5 px-1 text-center rounded-xl font-bold text-xs transition-all border ${
                                                isSelected
                                                ? 'bg-orange-600 text-white border-orange-600 shadow-sm'
                                                : 'bg-white text-stone-700 border-gray-200 hover:bg-orange-50 hover:border-orange-300'
                                            }`}
                                        >
                                            {item.label}
                                        </button>
                                    );
                                })}
                            </div>

                            {tipPercent === 'custom' && (
                                <div className="mt-2.5 animate-fade-in">
                                    <label htmlFor="customTipInput" className="block text-[11px] font-semibold text-stone-600 mb-1">
                                        Montant libre (CFA) :
                                    </label>
                                    <div className="relative">
                                        <input
                                            id="customTipInput"
                                            type="number"
                                            min="0"
                                            step="100"
                                            value={customTip || ''}
                                            onChange={(e) => setCustomTip(parseInt(e.target.value) || 0)}
                                            placeholder="Ex: 500"
                                            className="w-full bg-white border border-gray-300 rounded-xl px-3 py-2 text-xs font-bold text-stone-900 focus:outline-none focus:ring-2 focus:ring-orange-500 pr-12"
                                        />
                                        <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-stone-400">
                                            CFA
                                        </span>
                                    </div>
                                </div>
                            )}
                        </div>

                        <div className="text-right space-y-1.5 pt-2">
                            <div className="flex justify-end space-x-4">
                                <span className="text-stone-500 text-sm">Sous-total :</span> 
                                <span className="font-bold w-32 text-stone-900 text-sm">{subTotal.toLocaleString('fr-FR')} CFA</span>
                            </div>
                            <div className="flex justify-end space-x-4 items-center">
                                <span className="text-stone-500 text-sm flex items-center gap-2">
                                    {isNightRate && <span className="text-[10px] bg-blue-100 text-blue-600 px-1.5 rounded border border-blue-200 font-bold">NUIT</span>}
                                    Frais de livraison :
                                </span> 
                                <span className="font-bold w-32 text-stone-900 text-sm">{deliveryAddress.trim() ? `${deliveryFee.toLocaleString('fr-FR')} CFA` : 'À calculer'}</span>
                            </div>
                            {tipAmount > 0 && (
                                <div className="flex justify-end space-x-4 items-center text-emerald-700">
                                    <span className="text-sm font-semibold">Pourboire livreur :</span>
                                    <span className="font-bold w-32">+ {tipAmount.toLocaleString('fr-FR')} CFA</span>
                                </div>
                            )}
                            <div className="flex justify-end space-x-4 text-xl mt-3 pt-3 border-t border-gray-200">
                                <span className="font-bold text-stone-900">Total :</span> 
                                <span className="font-black w-32 text-orange-600">{total.toLocaleString('fr-FR')} CFA</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="lg:col-span-1 bg-white p-6 rounded-xl shadow-lg border border-gray-100">
                    <h3 className="text-xl font-bold text-stone-800 border-b border-gray-100 pb-3 mb-4">Informations</h3>
                    <form onSubmit={handlePreSubmit} className="space-y-4">
                        <div>
                            <label htmlFor="customerName" className="block text-sm font-medium text-stone-600">Nom complet</label>
                            <input type="text" id="customerName" value={customerName} onChange={(e) => setCustomerName(e.target.value)} required className="mt-1 block w-full bg-gray-50 border-gray-200 rounded-md text-stone-900 shadow-sm focus:ring-orange-500 focus:border-orange-500"/>
                        </div>
                        <PhoneField value={customerPhone} onChange={e => setCustomerPhone(e.target.value)} error={phoneError} />
                        <div>
                            <label htmlFor="deliveryAddress" className="block text-sm font-medium text-stone-600">Adresse de livraison</label>
                            <textarea id="deliveryAddress" value={deliveryAddress} onChange={(e) => setDeliveryAddress(e.target.value)} required rows={3} placeholder="Ex: Yantala, Rue 123, Porte 45" className="mt-1 block w-full bg-gray-50 border-gray-200 rounded-md text-stone-900 shadow-sm focus:ring-orange-500 focus:border-orange-500"></textarea>
                            <p className="text-xs text-stone-400 mt-1">Les frais sont calculés selon l'heure (Jour/Nuit) et la zone.</p>
                        </div>
                         <div>
                            <label className="block text-sm font-medium text-stone-600 mb-2">Moyen de paiement</label>
                            <div className="space-y-2">
                                <button 
                                    type="button"
                                    onClick={() => setSelectedPaymentMethod('online')}
                                    className={`w-full flex items-start p-3 rounded-lg border transition-all text-left ${selectedPaymentMethod === 'online' ? 'bg-orange-50 border-orange-500 text-orange-900' : 'bg-white border-gray-200 text-stone-600 hover:bg-gray-50'}`}
                                >
                                    <div className="flex-1">
                                        <span className="flex items-center gap-2 font-bold mb-1"><CreditCardIcon className="w-5 h-5"/> Paiement sécurisé en ligne</span>
                                        <span className="text-[10px] text-stone-500 block leading-tight">Carte Bancaire / Mobile (Mynita, Amanata, Alliza, Zeyna)</span>
                                    </div>
                                    {selectedPaymentMethod === 'online' && <span className="w-3 h-3 bg-orange-500 rounded-full mt-1"></span>}
                                </button>
                                <button 
                                    type="button"
                                    onClick={() => setSelectedPaymentMethod('Espèce')}
                                    className={`w-full flex items-center justify-between p-3 rounded-lg border transition-all ${selectedPaymentMethod === 'Espèce' ? 'bg-orange-50 border-orange-500 text-orange-900' : 'bg-white border-gray-200 text-stone-600 hover:bg-gray-50'}`}
                                >
                                    <span className="flex items-center gap-2 font-bold">💵 En espèce</span>
                                    {selectedPaymentMethod === 'Espèce' && <span className="w-3 h-3 bg-orange-500 rounded-full"></span>}
                                </button>
                            </div>
                        </div>
                        <button 
                            type="submit" 
                            disabled={!isFormValid || !selectedPaymentMethod}
                            className="w-full bg-yellow-400 text-red-900 font-bold py-4 px-4 rounded-xl hover:bg-yellow-300 transition duration-300 shadow-lg disabled:bg-gray-200 disabled:text-gray-400 disabled:cursor-not-allowed transform hover:-translate-y-1 disabled:transform-none"
                        >
                            {selectedPaymentMethod === 'online' ? 'Procéder au Paiement' : 'Valider la Commande'}
                        </button>
                    </form>
                </div>
            </div>
            ) : (
                <div className="text-center py-20 bg-white rounded-xl shadow-lg border border-gray-100">
                    <h3 className="text-2xl font-serif text-stone-800 mb-2">Votre panier est vide</h3>
                    <p className="text-stone-500 mb-8">Parcourez notre menu pour découvrir nos délices !</p>
                    <button onClick={() => setPage('menu')} className="bg-stone-900 text-white font-bold py-3 px-10 rounded-full hover:bg-orange-600 transition-all duration-300 ease-in-out shadow-lg transform hover:-translate-y-1">
                        Voir le Menu
                    </button>
                </div>
            )}
        </div>
      </div>

      <UpsellModal 
        isOpen={showUpsellModal} 
        onClose={() => setShowUpsellModal(false)}
        onConfirm={handleConfirmUpsell}
        dishes={dishes}
        addToCart={handleAddToCartFromUpsell}
      />

      <PaymentModal 
        isOpen={showPaymentModal}
        onClose={() => setShowPaymentModal(false)}
        amount={total}
        onPaymentSuccess={(method) => handleCheckoutProcess(method, true)}
      />

      {showSuccessModal && (
          <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-[60] p-4 backdrop-blur-sm">
              <div className="bg-white rounded-3xl shadow-2xl w-full max-w-sm p-8 text-center animate-fade-in-up relative overflow-hidden border-t-4 border-green-500">
                   <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                      <div className="w-16 h-16 bg-[#25D366] rounded-full flex items-center justify-center shadow-lg shadow-green-500/40">
                          <WhatsAppIcon className="w-8 h-8 text-white" />
                      </div>
                   </div>
                  
                  <h3 className="text-2xl font-bold text-stone-900 mb-3 font-serif">Commande<br/>Confirmée !</h3>
                  <p className="text-stone-600 text-sm mb-8 leading-relaxed">
                      Votre commande a été enregistrée avec succès.<br/>
                      Cliquez ci-dessous pour envoyer le récapitulatif au restaurant via WhatsApp.
                  </p>
                  
                  <a 
                      href={whatsappUrl} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      onClick={handleCloseModal}
                      className="block w-full bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold py-4 rounded-xl shadow-lg shadow-green-500/30 transition-all transform hover:scale-105 mb-4 flex flex-col items-center justify-center leading-tight"
                  >
                      <span className="text-lg flex items-center gap-2"><WhatsAppIcon className="w-5 h-5" /> Envoyer</span>
                      <span className="text-sm opacity-90">sur WhatsApp</span>
                  </a>
                  
                  <button 
                      onClick={handleCloseModal}
                      className="text-stone-400 hover:text-stone-600 text-sm font-medium py-2"
                  >
                      Fermer
                  </button>
              </div>
              <style>{`
                @keyframes fade-in-up {
                    0% { opacity: 0; transform: translateY(20px); }
                    100% { opacity: 1; transform: translateY(0); }
                }
                .animate-fade-in-up {
                    animation: fade-in-up 0.4s ease-out forwards;
                }
              `}</style>
          </div>
      )}

    </section>
  );
};

export default ClientCartPage;
