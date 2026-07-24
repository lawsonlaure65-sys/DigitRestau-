
import React, { useState } from 'react';
import ClipboardListIcon from './icons/ClipboardListIcon';
import { User, Order, OrderStatus, Settings } from './data';
import ClockIcon from './icons/ClockIcon';
import TicketCaisseModal from './TicketCaisseModal';
import DriverTrackingModal from './DriverTrackingModal';

// Badge Statut Style "Ticket"
const StatusBadge: React.FC<{ status: OrderStatus }> = ({ status }) => {
  const statusStyles: { [key in OrderStatus]: { bg: string, text: string } } = {
    'En attente': { bg: 'bg-orange-100 dark:bg-orange-900/40', text: 'text-orange-700 dark:text-orange-300' },
    'Confirmée': { bg: 'bg-purple-100 dark:bg-purple-900/40', text: 'text-purple-700 dark:text-purple-300' },
    'En préparation': { bg: 'bg-yellow-100 dark:bg-yellow-900/40', text: 'text-yellow-700 dark:text-yellow-300' },
    'Prête': { bg: 'bg-cyan-100 dark:bg-cyan-900/40', text: 'text-cyan-700 dark:text-cyan-300' },
    'En cours de livraison': { bg: 'bg-blue-100 dark:bg-blue-900/40', text: 'text-blue-700 dark:text-blue-300' },
    'En route': { bg: 'bg-indigo-100 dark:bg-indigo-900/40', text: 'text-indigo-700 dark:text-indigo-300' },
    'Livrée': { bg: 'bg-green-100 dark:bg-green-900/40', text: 'text-green-700 dark:text-green-300' },
    'Annulée': { bg: 'bg-red-100 dark:bg-red-900/40', text: 'text-red-700 dark:text-red-300' },
  };

  const style = statusStyles[status] || { bg: 'bg-gray-100', text: 'text-gray-700' };

  return (
    <span className={`px-3 py-1 text-xs font-bold uppercase tracking-wider rounded-md ${style.bg} ${style.text}`}>
      {status}
    </span>
  );
};

interface ClientOrdersPageProps {
    currentUser: User | null;
    orders: Order[];
    settings: Settings;
    onUpdateOrders?: (orders: Order[]) => void;
}

const ClientOrdersPage: React.FC<ClientOrdersPageProps> = ({ currentUser, orders, settings, onUpdateOrders }) => {
  const [selectedTicketOrder, setSelectedTicketOrder] = useState<Order | null>(null);
  const [selectedTrackingOrder, setSelectedTrackingOrder] = useState<Order | null>(null);

  const myOrders = currentUser
    ? orders.filter(order => order.customerId === currentUser.id)
    : orders; // If guest, show all recent orders created in session

  const handleUpdateOrder = (updatedOrder: Order) => {
      if (onUpdateOrders) {
          const updated = orders.map(o => o.id === updatedOrder.id ? updatedOrder : o);
          onUpdateOrders(updated);
      }
      setSelectedTrackingOrder(updatedOrder);
  };

  return (
    <section id="orders" className="pt-28 pb-10 min-h-screen bg-gray-50 dark:bg-stone-950">
      <div className="container mx-auto px-6">
        
        {/* En-tête Section */}
        <div className="text-center mb-8">
            <h2 className="text-3xl font-bold font-serif text-gray-900 dark:text-stone-100 mb-2">Mes Commandes</h2>
            <p className="text-gray-500 dark:text-stone-400 text-sm">Historique, ticket de caisse et suivi en direct</p>
        </div>
        
        <div className="max-w-md mx-auto space-y-6">
            {!currentUser && myOrders.length === 0 ? (
                <div className="text-center p-8 bg-white dark:bg-stone-900 rounded-2xl shadow-md">
                    <p className="text-gray-500 dark:text-stone-400">Connectez-vous pour voir vos commandes.</p>
                </div>
            ) : myOrders.length > 0 ? (
                myOrders.map(order => (
                    <div key={order.id} className="bg-white dark:bg-stone-900 rounded-3xl shadow-xl overflow-hidden border border-gray-100 dark:border-stone-800 transition hover:shadow-2xl">
                        
                        {/* Header Carte */}
                        <div className="p-5 pb-0">
                            <div className="flex justify-between items-start mb-1">
                                <p className="text-gray-400 text-xs font-mono">
                                    N° #{order.id} • {new Date(order.date).toLocaleDateString('fr-FR')} {new Date(order.date).toLocaleTimeString('fr-FR', {hour: '2-digit', minute:'2-digit'})}
                                </p>
                                <StatusBadge status={order.status} />
                            </div>
                            <h3 className="text-3xl font-black text-amber-600 dark:text-amber-400 mb-1">{order.total.toLocaleString('fr-FR')} F</h3>
                            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">{order.paymentMethod}</p>
                        </div>

                        <div className="p-5 space-y-4">
                            
                            {/* Carte CLIENT */}
                            <div className="bg-gray-50 dark:bg-stone-800/50 rounded-2xl p-4 border border-gray-100 dark:border-stone-800">
                                <p className="text-xs font-bold text-gray-400 uppercase mb-2 tracking-wider">LIVRAISON</p>
                                <p className="font-bold text-gray-900 dark:text-stone-100 text-base">{order.customerName}</p>
                                <p className="text-gray-600 dark:text-stone-300 text-xs">{order.customerPhone}</p>
                                <p className="text-gray-600 dark:text-stone-300 text-xs mt-1">📍 {order.deliveryAddress}</p>
                            </div>

                            {/* Carte PANIER */}
                            <div className="bg-gray-50 dark:bg-stone-800/50 rounded-2xl p-4 border border-gray-100 dark:border-stone-800">
                                <p className="text-xs font-bold text-gray-400 uppercase mb-2 tracking-wider">CONTENU</p>
                                <ul className="space-y-2">
                                    {order.items.map((item, idx) => (
                                        <li key={idx} className="flex items-start text-gray-700 dark:text-stone-300 text-sm border-b border-gray-100 dark:border-stone-800 last:border-0 pb-2 last:pb-0">
                                            <span className="font-bold text-amber-600 dark:text-amber-400 mr-2">{item.quantity}x</span>
                                            <div className="flex-grow">
                                                <span className="font-medium text-gray-900 dark:text-stone-100">{item.name}</span>
                                                {item.specialInstructions && (
                                                    <p className="text-xs text-stone-400 italic mt-0.5">Note: {item.specialInstructions}</p>
                                                )}
                                            </div>
                                            <span className="font-mono text-xs text-stone-500">{(item.price * item.quantity).toLocaleString('fr-FR')} F</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                        </div>

                        {/* Interactive Action Buttons */}
                        <div className="px-5 pb-5 pt-0 grid grid-cols-2 gap-2">
                            <button
                                onClick={() => setSelectedTicketOrder(order)}
                                className="w-full bg-stone-900 dark:bg-stone-800 hover:bg-stone-800 dark:hover:bg-stone-700 text-white font-bold text-xs py-2.5 px-3 rounded-xl flex items-center justify-center gap-1.5 transition shadow-sm"
                            >
                                <span>🧾</span>
                                <span>Ticket de Caisse</span>
                            </button>

                            <button
                                onClick={() => setSelectedTrackingOrder(order)}
                                className="w-full bg-amber-500 hover:bg-amber-400 text-stone-900 font-bold text-xs py-2.5 px-3 rounded-xl flex items-center justify-center gap-1.5 transition shadow-sm"
                            >
                                <span>🚚</span>
                                <span>Suivi Livreur</span>
                            </button>
                        </div>

                    </div>
                ))
            ) : (
                <div className="text-center py-12">
                    <ClipboardListIcon className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                    <p className="text-gray-500">Aucune commande pour le moment.</p>
                </div>
            )}
        </div>
      </div>

      {/* Ticket Modal */}
      {selectedTicketOrder && (
          <TicketCaisseModal
              order={selectedTicketOrder}
              onClose={() => setSelectedTicketOrder(null)}
          />
      )}

      {/* Driver Tracking Modal */}
      {selectedTrackingOrder && (
          <DriverTrackingModal
              order={selectedTrackingOrder}
              isAdminView={false}
              onClose={() => setSelectedTrackingOrder(null)}
              onUpdateOrder={handleUpdateOrder}
          />
      )}
    </section>
  );
};

export default ClientOrdersPage;
