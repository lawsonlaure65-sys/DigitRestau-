import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Order, OrderDriver, DeliveryIncident, availableDrivers, OrderStatus } from './data';
import WhatsAppIcon from './icons/WhatsAppIcon';
import MapPinIcon from './icons/MapPinIcon';

interface DriverTrackingModalProps {
    order: Order | null;
    isAdminView?: boolean;
    onClose: () => void;
    onUpdateOrder?: (updatedOrder: Order) => void;
    showNotification?: (message: string, type: 'success' | 'error' | 'info') => void;
}

const RESTAURANT_COORDS = { lat: 13.5136, lng: 2.1154 };

const DriverTrackingModal: React.FC<DriverTrackingModalProps> = ({
    order,
    isAdminView = false,
    onClose,
    onUpdateOrder,
    showNotification
}) => {
    if (!order) return null;

    const [selectedDriver, setSelectedDriver] = useState<OrderDriver>(
        order.driver || availableDrivers[0]
    );
    const [progress, setProgress] = useState<number>(0.45);
    const [driverStatus, setDriverStatus] = useState<string>(
        order.driverStatus || (order.status === 'Livrée' ? 'Livrée avec succès' : 'En cours de route')
    );
    const [incidents, setIncidents] = useState<DeliveryIncident[]>(order.incidents || []);
    
    // Incident form state
    const [showIncidentForm, setShowIncidentForm] = useState(false);
    const [incidentType, setIncidentType] = useState<DeliveryIncident['type']>('client_injoignable');
    const [incidentDesc, setIncidentDesc] = useState('');
    const [adminNoteInput, setAdminNoteInput] = useState(order.adminNotes || '');

    // Simuler le déplacement du livreur sur la carte
    useEffect(() => {
        const timer = setInterval(() => {
            setProgress(prev => (prev >= 0.95 ? 0.95 : prev + 0.02));
        }, 3000);
        return () => clearInterval(timer);
    }, []);

    const currentDriver = order.driver || selectedDriver;

    // Actions Admin
    const handleAssignDriver = (driverId: string) => {
        const found = availableDrivers.find(d => d.id === driverId) || availableDrivers[0];
        setSelectedDriver(found);
        if (onUpdateOrder) {
            const updated = {
                ...order,
                driver: found,
                driverStatus: 'Assigné' as const,
                status: 'En cours de livraison' as OrderStatus
            };
            onUpdateOrder(updated);
            if (showNotification) showNotification(`Livreur ${found.name} assigné à la commande #${order.id}`, 'success');
        }
    };

    const handleConfirmDelivery = () => {
        if (onUpdateOrder) {
            const updated: Order = {
                ...order,
                status: 'Livrée',
                driverStatus: 'Livrée avec succès'
            };
            onUpdateOrder(updated);
            if (showNotification) showNotification(`Livraison de la commande #${order.id} confirmée avec succès !`, 'success');
        }
    };

    const handleAddIncident = (e: React.FormEvent) => {
        e.preventDefault();
        if (!incidentDesc.trim()) return;

        const newIncident: DeliveryIncident = {
            id: `inc-${Date.now()}`,
            date: new Date().toISOString(),
            reportedBy: isAdminView ? 'admin' : 'client',
            type: incidentType,
            description: incidentDesc.trim(),
            status: 'Ouvert'
        };

        const updatedIncidents = [newIncident, ...incidents];
        setIncidents(updatedIncidents);

        if (onUpdateOrder) {
            onUpdateOrder({
                ...order,
                incidents: updatedIncidents,
                driverStatus: 'Problème signalé'
            });
        }

        setIncidentDesc('');
        setShowIncidentForm(false);
        if (showNotification) showNotification("Signalement enregistré et transmis à l'équipe.", 'info');
    };

    const handleResolveIncident = (incidentId: string) => {
        const updatedIncidents = incidents.map(inc => 
            inc.id === incidentId ? { ...inc, status: 'Résolu' as const, resolution: 'Résolu par l\'admin' } : inc
        );
        setIncidents(updatedIncidents);
        if (onUpdateOrder) {
            onUpdateOrder({
                ...order,
                incidents: updatedIncidents,
                driverStatus: 'En cours de route'
            });
        }
        if (showNotification) showNotification("Incident marqué comme résolu.", 'success');
    };

    const handleSaveAdminNote = () => {
        if (onUpdateOrder) {
            onUpdateOrder({ ...order, adminNotes: adminNoteInput });
            if (showNotification) showNotification("Note administrative mise à jour.", 'success');
        }
    };

    const handleWhatsAppDriver = () => {
        const text = `Bonjour ${currentDriver.name}, concernant la commande #${order.id} (Client: ${order.customerName}, Tél: ${order.customerPhone}, Adresse: ${order.deliveryAddress}) : `;
        const url = `https://wa.me/${currentDriver.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(text)}`;
        window.open(url, '_blank');
    };

    const handleWhatsAppClient = () => {
        const text = `Bonjour ${order.customerName}, nous faisons un point sur votre commande DigitRestau #${order.id}. Notre livreur ${currentDriver.name} (${currentDriver.vehicle}) est en route !`;
        const url = `https://wa.me/${order.customerPhone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(text)}`;
        window.open(url, '_blank');
    };

    return (
        <AnimatePresence>
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-md p-3 sm:p-5 overflow-y-auto">
                <motion.div
                    initial={{ opacity: 0, scale: 0.92, y: 15 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.92, y: 15 }}
                    transition={{ duration: 0.25, ease: 'easeOut' }}
                    className="relative w-full max-w-2xl bg-white dark:bg-stone-900 rounded-3xl shadow-2xl border border-stone-200 dark:border-stone-800 overflow-hidden my-auto"
                >
                    {/* Header bar */}
                    <div className="bg-gradient-to-r from-stone-900 via-stone-800 to-amber-950 p-5 text-white flex justify-between items-center">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-2xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-xl">
                                🚚
                            </div>
                            <div>
                                <h3 className="font-bold text-base text-amber-400">
                                    Suivi Livreur • Commande #{order.id}
                                </h3>
                                <p className="text-xs text-stone-300 flex items-center gap-2">
                                    <span>Client: {order.customerName}</span>
                                    <span>•</span>
                                    <span className="text-amber-300 font-semibold">{order.total.toLocaleString('fr-FR')} F</span>
                                </p>
                            </div>
                        </div>
                        <button
                            onClick={onClose}
                            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition"
                        >
                            ✕
                        </button>
                    </div>

                    <div className="p-5 space-y-5 max-h-[80vh] overflow-y-auto">
                        
                        {/* Simulation Carte Visuelle Interactives */}
                        <div className="relative h-44 rounded-2xl bg-stone-950 border border-stone-800 overflow-hidden shadow-inner flex flex-col justify-between p-4">
                            {/* Map grid lines background */}
                            <div className="absolute inset-0 bg-[radial-gradient(#334155_1px,transparent_1px)] [background-size:16px_16px] opacity-30"></div>
                            
                            {/* Route Path visual */}
                            <div className="absolute left-10 right-10 top-1/2 h-1.5 bg-stone-800 rounded-full -translate-y-1/2 overflow-hidden">
                                <motion.div 
                                    className="h-full bg-gradient-to-r from-orange-500 via-amber-400 to-emerald-400"
                                    style={{ width: `${progress * 100}%` }}
                                ></motion.div>
                            </div>

                            {/* Restaurant Point */}
                            <div className="absolute left-6 top-1/2 -translate-y-1/2 flex flex-col items-center z-10">
                                <div className="w-9 h-9 rounded-full bg-orange-600 border-2 border-white text-white flex items-center justify-center text-xs font-bold shadow-lg">
                                    🍳
                                </div>
                                <span className="text-[10px] text-stone-300 font-bold mt-1 bg-stone-900/80 px-2 py-0.5 rounded-full border border-stone-700">DigitRestau</span>
                            </div>

                            {/* Driver Moving Point */}
                            <motion.div 
                                className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 flex flex-col items-center z-20"
                                style={{ left: `${Math.max(12, Math.min(88, progress * 100))}%` }}
                            >
                                <div className="w-10 h-10 rounded-full bg-amber-400 border-2 border-stone-900 text-stone-900 flex items-center justify-center text-lg shadow-xl animate-bounce">
                                    🛵
                                </div>
                                <span className="text-[10px] text-amber-300 font-bold bg-amber-950/90 px-2 py-0.5 rounded-full border border-amber-600/50 shadow-md">
                                    {currentDriver.name.split(' ')[0]}
                                </span>
                            </motion.div>

                            {/* Customer Point */}
                            <div className="absolute right-6 top-1/2 -translate-y-1/2 flex flex-col items-center z-10">
                                <div className="w-9 h-9 rounded-full bg-emerald-600 border-2 border-white text-white flex items-center justify-center text-xs font-bold shadow-lg">
                                    📍
                                </div>
                                <span className="text-[10px] text-stone-300 font-bold mt-1 bg-stone-900/80 px-2 py-0.5 rounded-full border border-stone-700 truncate max-w-[100px]">
                                    {order.deliveryAddress.split(',')[0]}
                                </span>
                            </div>

                            {/* Top info badge */}
                            <div className="relative z-10 flex justify-between items-center text-xs">
                                <span className="bg-emerald-500/20 text-emerald-400 font-bold px-3 py-1 rounded-full border border-emerald-500/30 flex items-center gap-1.5">
                                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                                    Estimation: {Math.max(2, Math.round((1 - progress) * 20))} min
                                </span>
                                <span className="bg-stone-800/90 text-stone-300 px-3 py-1 rounded-full border border-stone-700 text-[11px]">
                                    Statut: <strong className="text-amber-400">{driverStatus}</strong>
                                </span>
                            </div>

                            {/* Bottom info */}
                            <div className="relative z-10 text-right">
                                <span className="text-[10px] text-stone-400 italic">
                                    Position GPS synchronisée en temps réel (Niamey)
                                </span>
                            </div>
                        </div>

                        {/* Driver Info Card */}
                        <div className="bg-stone-50 dark:bg-stone-800/60 rounded-2xl p-4 border border-stone-200 dark:border-stone-700/80 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                            <div className="flex items-center gap-3.5">
                                <img 
                                    src={currentDriver.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200'} 
                                    alt={currentDriver.name}
                                    className="w-14 h-14 rounded-2xl object-cover border-2 border-amber-500 shadow-md"
                                />
                                <div>
                                    <div className="flex items-center gap-2">
                                        <h4 className="font-bold text-stone-900 dark:text-stone-100">{currentDriver.name}</h4>
                                        <span className="bg-amber-100 dark:bg-amber-900/50 text-amber-800 dark:text-amber-300 text-[11px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                                            ⭐ {currentDriver.rating}
                                        </span>
                                    </div>
                                    <p className="text-xs text-stone-500 dark:text-stone-400 font-medium">
                                        Véhicule: <strong className="text-stone-700 dark:text-stone-300">{currentDriver.vehicle}</strong>
                                    </p>
                                    <p className="text-xs text-stone-500 dark:text-stone-400 font-mono">
                                        📞 {currentDriver.phone}
                                    </p>
                                </div>
                            </div>

                            {/* Quick Action Buttons for Driver */}
                            <div className="flex items-center gap-2 w-full sm:w-auto">
                                <button
                                    onClick={handleWhatsAppDriver}
                                    className="flex-1 sm:flex-initial bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-3.5 py-2.5 rounded-xl flex items-center justify-center gap-1.5 transition shadow-sm"
                                >
                                    <WhatsAppIcon className="w-4 h-4" />
                                    <span>Livreur</span>
                                </button>

                                {isAdminView && (
                                    <button
                                        onClick={handleWhatsAppClient}
                                        className="flex-1 sm:flex-initial bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs px-3.5 py-2.5 rounded-xl flex items-center justify-center gap-1.5 transition shadow-sm"
                                    >
                                        <WhatsAppIcon className="w-4 h-4" />
                                        <span>Client</span>
                                    </button>
                                )}
                            </div>
                        </div>

                        {/* ADMIN CONTROLS SECTION */}
                        {isAdminView && (
                            <div className="bg-amber-50/60 dark:bg-stone-950 p-4 rounded-2xl border border-amber-200 dark:border-stone-800 space-y-4">
                                <div className="flex items-center justify-between border-b border-amber-200 dark:border-stone-800 pb-2">
                                    <h5 className="font-bold text-xs uppercase tracking-wider text-amber-900 dark:text-amber-400 flex items-center gap-1.5">
                                        <span>⚙️</span> Control Panel Admin Livreur
                                    </h5>
                                    <span className="text-[11px] font-bold text-stone-500">
                                        Statut actuel: <span className="text-orange-600">{order.status}</span>
                                    </span>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                    {/* Assign Driver Dropdown */}
                                    <div>
                                        <label className="block text-[11px] font-bold text-stone-700 dark:text-stone-300 mb-1">
                                            Changer / Assigner un livreur
                                        </label>
                                        <select
                                            value={currentDriver.id}
                                            onChange={(e) => handleAssignDriver(e.target.value)}
                                            className="w-full bg-white dark:bg-stone-900 text-stone-900 dark:text-stone-100 border border-stone-300 dark:border-stone-700 rounded-xl px-3 py-2 text-xs font-semibold focus:ring-2 focus:ring-amber-500"
                                        >
                                            {availableDrivers.map(drv => (
                                                <option key={drv.id} value={drv.id}>
                                                    {drv.name} ({drv.vehicle}) - ⭐ {drv.rating}
                                                </option>
                                            ))}
                                        </select>
                                    </div>

                                    {/* Action de confirmation directe */}
                                    <div className="flex items-end">
                                        <button
                                            onClick={handleConfirmDelivery}
                                            disabled={order.status === 'Livrée'}
                                            className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:bg-stone-400 text-white font-bold text-xs py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 shadow-md transition"
                                        >
                                            <span>✅</span>
                                            <span>{order.status === 'Livrée' ? 'Livraison déjà validée' : 'Confirmer la Livraison avec le Livreur'}</span>
                                        </button>
                                    </div>
                                </div>

                                {/* Admin Note */}
                                <div className="pt-2 border-t border-amber-200/80 dark:border-stone-800">
                                    <label className="block text-[11px] font-bold text-stone-700 dark:text-stone-300 mb-1">
                                        Note interne Admin / Instructions Livreur
                                    </label>
                                    <div className="flex gap-2">
                                        <input
                                            type="text"
                                            value={adminNoteInput}
                                            onChange={(e) => setAdminNoteInput(e.target.value)}
                                            placeholder="Ex: Livrer à la porte arrière, appeler avant d'arriver..."
                                            className="flex-1 bg-white dark:bg-stone-900 text-stone-900 dark:text-stone-100 border border-stone-300 dark:border-stone-700 rounded-xl px-3 py-1.5 text-xs outline-none focus:border-amber-500"
                                        />
                                        <button
                                            onClick={handleSaveAdminNote}
                                            className="bg-stone-900 dark:bg-stone-800 text-white font-bold text-xs px-3 py-1.5 rounded-xl hover:bg-stone-800 transition"
                                        >
                                            Enregistrer
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* SECTION DES INCIDENTS & SIGNALEMENTS */}
                        <div className="space-y-3">
                            <div className="flex justify-between items-center">
                                <h5 className="font-bold text-xs uppercase tracking-wider text-stone-700 dark:text-stone-300 flex items-center gap-1.5">
                                    <span>⚠️</span> Problèmes & Incidents ({incidents.length})
                                </h5>
                                <button
                                    onClick={() => setShowIncidentForm(!showIncidentForm)}
                                    className="text-xs font-bold text-red-600 dark:text-red-400 hover:underline flex items-center gap-1"
                                >
                                    <span>+</span> Signaler un problème
                                </button>
                            </div>

                            {/* Formulaire de signalement d'incident */}
                            {showIncidentForm && (
                                <motion.form
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: 'auto' }}
                                    onSubmit={handleAddIncident}
                                    className="bg-red-50 dark:bg-red-950/40 p-4 rounded-2xl border border-red-200 dark:border-red-900 space-y-3 text-xs"
                                >
                                    <h6 className="font-bold text-red-900 dark:text-red-300">Nouveau signalement de problème :</h6>
                                    
                                    <div>
                                        <label className="block text-stone-700 dark:text-stone-300 mb-1 font-semibold">Type de problème :</label>
                                        <select
                                            value={incidentType}
                                            onChange={(e) => setIncidentType(e.target.value as any)}
                                            className="w-full bg-white dark:bg-stone-900 border border-red-300 dark:border-red-800 rounded-xl p-2 font-medium"
                                        >
                                            <option value="client_injoignable">📞 Client injoignable par téléphone</option>
                                            <option value="adresse_incorrecte">📍 Adresse introuvable / incorrecte</option>
                                            <option value="retard">⏱️ Retard important (trafic / pluie)</option>
                                            <option value="panne">🛵 Panne de moto / tricycle</option>
                                            <option value="autre">❓ Autre problème rencontré</option>
                                        </select>
                                    </div>

                                    <div>
                                        <label className="block text-stone-700 dark:text-stone-300 mb-1 font-semibold">Détails de la situation :</label>
                                        <textarea
                                            value={incidentDesc}
                                            onChange={(e) => setIncidentDesc(e.target.value)}
                                            placeholder="Ex: Le livreur est sur place mais le client ne décroche pas après 3 appels."
                                            rows={2}
                                            className="w-full bg-white dark:bg-stone-900 border border-red-300 dark:border-red-800 rounded-xl p-2 outline-none"
                                        />
                                    </div>

                                    <div className="flex justify-end gap-2">
                                        <button
                                            type="button"
                                            onClick={() => setShowIncidentForm(false)}
                                            className="px-3 py-1.5 rounded-xl bg-stone-200 dark:bg-stone-800 text-stone-700 dark:text-stone-300 font-bold"
                                        >
                                            Annuler
                                        </button>
                                        <button
                                            type="submit"
                                            className="px-4 py-1.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold shadow-sm"
                                        >
                                            Enregistrer l'incident
                                        </button>
                                    </div>
                                </motion.form>
                            )}

                            {/* Liste des incidents */}
                            {incidents.length === 0 ? (
                                <p className="text-xs text-stone-400 italic bg-stone-50 dark:bg-stone-800/40 p-3 rounded-xl text-center border border-dashed border-stone-200 dark:border-stone-800">
                                    Aucun problème signalé pour cette livraison.
                                </p>
                            ) : (
                                <div className="space-y-2">
                                    {incidents.map(inc => (
                                        <div
                                            key={inc.id}
                                            className={`p-3 rounded-2xl border text-xs flex justify-between items-start gap-2 ${
                                                inc.status === 'Résolu' 
                                                ? 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800' 
                                                : 'bg-red-50 dark:bg-red-950/30 border-red-200 dark:border-red-800'
                                            }`}
                                        >
                                            <div>
                                                <div className="flex items-center gap-2 mb-1">
                                                    <span className={`font-bold px-2 py-0.5 rounded-full text-[10px] ${
                                                        inc.status === 'Résolu' ? 'bg-emerald-200 text-emerald-900' : 'bg-red-200 text-red-900'
                                                    }`}>
                                                        {inc.status}
                                                    </span>
                                                    <span className="font-bold capitalize text-stone-800 dark:text-stone-200">
                                                        {inc.type.replace('_', ' ')}
                                                    </span>
                                                    <span className="text-[10px] text-stone-400">
                                                        ({new Date(inc.date).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })})
                                                    </span>
                                                </div>
                                                <p className="text-stone-700 dark:text-stone-300">{inc.description}</p>
                                            </div>

                                            {isAdminView && inc.status === 'Ouvert' && (
                                                <button
                                                    onClick={() => handleResolveIncident(inc.id)}
                                                    className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[11px] px-2.5 py-1 rounded-lg shrink-0 shadow-sm transition"
                                                >
                                                    Marquer Résolu
                                                </button>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                    </div>
                </motion.div>
            </div>
        </AnimatePresence>
    );
};

export default DriverTrackingModal;
