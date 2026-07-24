import React, { useState } from 'react';
import { Driver, DriverStatus, Order, OrderStatus } from './data';
import UserIcon from './icons/UserIcon';
import ClipboardListIcon from './icons/ClipboardListIcon';

interface AdminDriversPageProps {
  drivers: Driver[];
  onUpdateDrivers: (drivers: Driver[]) => void;
  orders: Order[];
  onUpdateOrders: (orders: Order[]) => void;
  showNotification: (message: string, type: 'success' | 'error' | 'info') => void;
}

const statusBadgeStyles: Record<DriverStatus, { bg: string; text: string; dot: string }> = {
  'Disponible': { bg: 'bg-emerald-50 text-emerald-700 border-emerald-200', text: 'Disponible', dot: 'bg-emerald-500' },
  'En livraison': { bg: 'bg-blue-50 text-blue-700 border-blue-200', text: 'En livraison', dot: 'bg-blue-500 animate-pulse' },
  'En pause': { bg: 'bg-amber-50 text-amber-700 border-amber-200', text: 'En pause', dot: 'bg-amber-500' },
  'Inactif': { bg: 'bg-stone-100 text-stone-600 border-stone-200', text: 'Inactif', dot: 'bg-stone-400' },
};

const defaultAvatars = [
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200',
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200',
  'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=200',
  'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200',
];

const AdminDriversPage: React.FC<AdminDriversPageProps> = ({
  drivers,
  onUpdateDrivers,
  orders,
  onUpdateOrders,
  showNotification
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<DriverStatus | 'Tous'>('Tous');
  const [filterZone, setFilterZone] = useState<string>('Toutes');

  // Modals state
  const [isAddEditModalOpen, setIsAddEditModalOpen] = useState(false);
  const [editingDriver, setEditingDriver] = useState<Driver | null>(null);

  const [assigningDriver, setAssigningDriver] = useState<Driver | null>(null);
  const [deletingDriverId, setDeletingDriverId] = useState<string | null>(null);

  // Form State
  const [formData, setFormData] = useState<{
    name: string;
    phone: string;
    vehicle: string;
    plateNumber: string;
    zone: string;
    status: DriverStatus;
    avatarUrl: string;
  }>({
    name: '',
    phone: '+227 ',
    vehicle: 'Moto TVS 125',
    plateNumber: '',
    zone: 'Plateau / Koira Kano',
    status: 'Disponible',
    avatarUrl: defaultAvatars[0],
  });

  // Unique Zones list
  const availableZones = Array.from(
    new Set(drivers.map(d => d.zone).filter(Boolean) as string[])
  );

  // Stats calculation
  const totalDrivers = drivers.length;
  const availableCount = drivers.filter(d => d.status === 'Disponible').length;
  const deliveringCount = drivers.filter(d => d.status === 'En livraison').length;
  const totalCompletedDeliveries = drivers.reduce((sum, d) => sum + (d.totalDeliveries || 0), 0);

  // Filtered drivers
  const filteredDrivers = drivers.filter(driver => {
    const matchesSearch =
      driver.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      driver.phone.toLowerCase().includes(searchTerm.toLowerCase()) ||
      driver.vehicle.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (driver.zone && driver.zone.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesStatus = filterStatus === 'Tous' || driver.status === filterStatus;
    const matchesZone = filterZone === 'Toutes' || driver.zone === filterZone;

    return matchesSearch && matchesStatus && matchesZone;
  });

  // Handle Open Add Modal
  const handleOpenAddModal = () => {
    setEditingDriver(null);
    setFormData({
      name: '',
      phone: '+227 ',
      vehicle: 'Moto TVS HLX 125',
      plateNumber: `NI-${Math.floor(1000 + Math.random() * 9000)}-A`,
      zone: 'Plateau / Koira Kano',
      status: 'Disponible',
      avatarUrl: defaultAvatars[Math.floor(Math.random() * defaultAvatars.length)],
    });
    setIsAddEditModalOpen(true);
  };

  // Handle Open Edit Modal
  const handleOpenEditModal = (driver: Driver) => {
    setEditingDriver(driver);
    setFormData({
      name: driver.name,
      phone: driver.phone,
      vehicle: driver.vehicle,
      plateNumber: driver.plateNumber || '',
      zone: driver.zone || 'Plateau / Koira Kano',
      status: driver.status,
      avatarUrl: driver.avatarUrl || defaultAvatars[0],
    });
    setIsAddEditModalOpen(true);
  };

  // Handle Save Driver (Add or Edit)
  const handleSaveDriver = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.phone.trim()) {
      showNotification('Veuillez remplir au moins le nom et le téléphone.', 'error');
      return;
    }

    if (editingDriver) {
      // Update
      const updatedList = drivers.map(d =>
        d.id === editingDriver.id
          ? {
              ...d,
              name: formData.name,
              phone: formData.phone,
              vehicle: formData.vehicle,
              plateNumber: formData.plateNumber,
              zone: formData.zone,
              status: formData.status,
              avatarUrl: formData.avatarUrl,
            }
          : d
      );
      onUpdateDrivers(updatedList);
      showNotification(`✓ Livreur "${formData.name}" mis à jour et synchronisé sur Supabase.`, 'success');
    } else {
      // Create
      const newDriverObj: Driver = {
        id: `drv-${Date.now()}`,
        name: formData.name,
        phone: formData.phone,
        vehicle: formData.vehicle,
        plateNumber: formData.plateNumber,
        zone: formData.zone,
        status: formData.status,
        avatarUrl: formData.avatarUrl,
        rating: 5.0,
        totalDeliveries: 0,
        joinedDate: new Date().toISOString().split('T')[0],
      };
      onUpdateDrivers([newDriverObj, ...drivers]);
      showNotification(`✓ Nouveau livreur "${formData.name}" ajouté avec succès sur Supabase!`, 'success');
    }

    setIsAddEditModalOpen(false);
  };

  // Handle Delete Driver
  const handleDeleteDriver = () => {
    if (deletingDriverId) {
      const driverToDelete = drivers.find(d => d.id === deletingDriverId);
      const updatedList = drivers.filter(d => d.id !== deletingDriverId);
      onUpdateDrivers(updatedList);
      showNotification(`Livreur "${driverToDelete?.name || ''}" supprimé.`, 'info');
      setDeletingDriverId(null);
    }
  };

  // Quick Status Toggle
  const handleQuickStatusChange = (driverId: string, newStatus: DriverStatus) => {
    const updatedList = drivers.map(d =>
      d.id === driverId ? { ...d, status: newStatus } : d
    );
    onUpdateDrivers(updatedList);
    showNotification(`Statut de livreur mis à jour : ${newStatus}`, 'success');
  };

  // Handle Assign Order to Driver
  const handleAssignOrderToDriver = (orderId: string) => {
    if (!assigningDriver) return;

    const targetOrder = orders.find(o => o.id === orderId);
    if (!targetOrder) return;

    // Update Order with driver details and status
    const updatedOrders = orders.map(o => {
      if (o.id === orderId) {
        return {
          ...o,
          status: 'En route' as OrderStatus,
          driver: {
            id: assigningDriver.id,
            name: assigningDriver.name,
            phone: assigningDriver.phone,
            vehicle: assigningDriver.vehicle,
            rating: assigningDriver.rating,
            avatarUrl: assigningDriver.avatarUrl,
          },
          driverStatus: 'En cours de route' as const,
        };
      }
      return o;
    });

    // Update Driver status to 'En livraison' and record current order
    const updatedDrivers = drivers.map(d => {
      if (d.id === assigningDriver.id) {
        return {
          ...d,
          status: 'En livraison' as DriverStatus,
          currentOrderId: orderId,
        };
      }
      return d;
    });

    onUpdateOrders(updatedOrders);
    onUpdateDrivers(updatedDrivers);

    showNotification(
      `✓ Commande #${orderId} attribuée à ${assigningDriver.name}. Statut mis à jour sur 'En route'!`,
      'success'
    );
    setAssigningDriver(null);
  };

  // Eligible orders for assignment
  const pendingOrdersToAssign = orders.filter(
    o => o.status === 'En attente' || o.status === 'Confirmée' || o.status === 'En préparation' || o.status === 'Prête'
  );

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-12">
      {/* HEADER SECTION */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-6 rounded-3xl shadow-sm border border-stone-200/80">
        <div>
          <h1 className="text-2xl font-bold font-serif text-stone-900 flex items-center gap-3">
            <span className="p-2.5 bg-amber-100 text-amber-800 rounded-2xl text-xl">🛵</span>
            Gestion des Livreurs
          </h1>
          <p className="text-stone-500 text-xs mt-1">
            Gérez votre équipe de livraison, attribuez les commandes et suivez les disponibilités en temps réel.
          </p>
        </div>

        <button
          onClick={handleOpenAddModal}
          className="bg-amber-500 hover:bg-amber-600 text-stone-950 font-bold px-5 py-3 rounded-2xl transition flex items-center gap-2 shadow-md shadow-amber-500/20 text-xs uppercase tracking-wider"
        >
          <span className="text-lg font-black">+</span>
          Ajouter un Livreur
        </button>
      </div>

      {/* STATS CARDS */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-stone-200/80 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-stone-100 text-stone-800 flex items-center justify-center font-bold text-xl">
            👥
          </div>
          <div>
            <p className="text-xs text-stone-400 font-medium">Total Livreurs</p>
            <p className="text-2xl font-bold text-stone-900">{totalDrivers}</p>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-stone-200/80 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold text-xl">
            🟢
          </div>
          <div>
            <p className="text-xs text-stone-400 font-medium">Disponibles</p>
            <p className="text-2xl font-bold text-emerald-600">{availableCount}</p>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-stone-200/80 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-blue-100 text-blue-800 flex items-center justify-center font-bold text-xl">
            🚚
          </div>
          <div>
            <p className="text-xs text-stone-400 font-medium">En Livraison</p>
            <p className="text-2xl font-bold text-blue-600">{deliveringCount}</p>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-stone-200/80 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-purple-100 text-purple-800 flex items-center justify-center font-bold text-xl">
            🏆
          </div>
          <div>
            <p className="text-xs text-stone-400 font-medium">Livraisons Effectuées</p>
            <p className="text-2xl font-bold text-purple-700">{totalCompletedDeliveries}</p>
          </div>
        </div>
      </div>

      {/* SEARCH AND FILTERS BAR */}
      <div className="bg-white p-4 rounded-2xl border border-stone-200/80 shadow-sm flex flex-col md:flex-row gap-4 justify-between items-center">
        {/* Search Input */}
        <div className="relative w-full md:w-96">
          <input
            type="text"
            placeholder="Rechercher par nom, téléphone, zone, véhicule..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-amber-500 transition"
          />
          <span className="absolute left-3.5 top-3 text-stone-400 text-xs">🔍</span>
        </div>

        {/* Filter Dropdowns */}
        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto justify-end">
          <div className="flex items-center gap-2">
            <span className="text-xs text-stone-400 font-bold uppercase">Statut:</span>
            <select
              value={filterStatus}
              onChange={e => setFilterStatus(e.target.value as DriverStatus | 'Tous')}
              className="bg-stone-50 border border-stone-200 text-stone-800 rounded-xl text-xs font-bold p-2 focus:ring-2 focus:ring-amber-500"
            >
              <option value="Tous">Tous les statuts</option>
              <option value="Disponible">🟢 Disponibles</option>
              <option value="En livraison">🚚 En livraison</option>
              <option value="En pause">⏸️ En pause</option>
              <option value="Inactif">🔴 Inactifs</option>
            </select>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-stone-400 font-bold uppercase">Zone:</span>
            <select
              value={filterZone}
              onChange={e => setFilterZone(e.target.value)}
              className="bg-stone-50 border border-stone-200 text-stone-800 rounded-xl text-xs font-bold p-2 focus:ring-2 focus:ring-amber-500"
            >
              <option value="Toutes">Toutes les zones</option>
              {availableZones.map(z => (
                <option key={z} value={z}>
                  {z}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* DRIVERS GRID */}
      {filteredDrivers.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDrivers.map(driver => {
            const badge = statusBadgeStyles[driver.status] || statusBadgeStyles['Inactif'];
            const activeOrder = orders.find(o => o.id === driver.currentOrderId);

            return (
              <div
                key={driver.id}
                className="bg-white rounded-3xl p-6 border border-stone-200/80 shadow-sm hover:shadow-md transition flex flex-col justify-between relative overflow-hidden"
              >
                {/* Top Card Info */}
                <div>
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div className="flex items-center gap-3">
                      <div className="relative w-14 h-14 rounded-2xl border-2 border-stone-100 overflow-hidden shadow-sm bg-stone-100">
                        <img
                          src={
                            driver.avatarUrl ||
                            'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200'
                          }
                          alt={driver.name}
                          className="w-full h-full object-cover"
                        />
                        <span
                          className={`absolute bottom-1 right-1 w-3 h-3 rounded-full border-2 border-white ${badge.dot}`}
                        />
                      </div>
                      <div>
                        <h3 className="font-bold text-stone-900 text-base leading-tight">
                          {driver.name}
                        </h3>
                        <p className="text-xs text-stone-500 font-mono mt-0.5">{driver.phone}</p>
                        <div className="flex items-center gap-1 mt-1 text-xs text-amber-600 font-bold">
                          <span>⭐ {driver.rating.toFixed(1)}</span>
                          <span className="text-stone-300">•</span>
                          <span className="text-stone-400 font-normal">
                            {driver.totalDeliveries} livraisons
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Quick Status Switcher */}
                    <select
                      value={driver.status}
                      onChange={e =>
                        handleQuickStatusChange(driver.id, e.target.value as DriverStatus)
                      }
                      className={`text-xs font-bold px-2.5 py-1 rounded-full border cursor-pointer ${badge.bg}`}
                    >
                      <option value="Disponible">🟢 Disponible</option>
                      <option value="En livraison">🚚 En livraison</option>
                      <option value="En pause">⏸️ En pause</option>
                      <option value="Inactif">🔴 Inactif</option>
                    </select>
                  </div>

                  {/* Vehicle & Zone Info */}
                  <div className="space-y-2 bg-stone-50 p-3.5 rounded-2xl border border-stone-100 text-xs">
                    <div className="flex items-center justify-between text-stone-700">
                      <span className="text-stone-400 font-medium">Véhicule :</span>
                      <span className="font-bold">{driver.vehicle}</span>
                    </div>
                    {driver.plateNumber && (
                      <div className="flex items-center justify-between text-stone-700">
                        <span className="text-stone-400 font-medium">Immatriculation :</span>
                        <span className="font-mono bg-stone-200 px-2 py-0.5 rounded text-[11px] font-bold">
                          {driver.plateNumber}
                        </span>
                      </div>
                    )}
                    <div className="flex items-center justify-between text-stone-700">
                      <span className="text-stone-400 font-medium">Zone couverte :</span>
                      <span className="font-semibold text-amber-800 bg-amber-50 px-2 py-0.5 rounded border border-amber-200/60">
                        {driver.zone || 'Toutes zones'}
                      </span>
                    </div>
                  </div>

                  {/* Active Order Banner if assigned */}
                  {driver.status === 'En livraison' && (
                    <div className="mt-3 p-3 bg-blue-50 border border-blue-200 rounded-2xl text-xs text-blue-900 flex justify-between items-center">
                      <div>
                        <p className="font-bold">Commande en cours :</p>
                        <p className="text-[11px] text-blue-700 font-mono">
                          {activeOrder ? `#${activeOrder.id} (${activeOrder.customerName})` : `#${driver.currentOrderId || 'N/A'}`}
                        </p>
                      </div>
                      <span className="text-lg">🚚</span>
                    </div>
                  )}
                </div>

                {/* Bottom Actions */}
                <div className="mt-5 pt-4 border-t border-stone-100 flex flex-col gap-2">
                  <div className="flex items-center gap-2">
                    {/* WhatsApp Button */}
                    <a
                      href={`https://wa.me/${driver.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
                        `Bonjour ${driver.name}, un message de l'administration DigitRestau Niamey.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold py-2 px-3 rounded-xl flex items-center justify-center gap-1.5 transition shadow-sm"
                      title="Contacter sur WhatsApp"
                    >
                      <span>💬 WhatsApp</span>
                    </a>

                    {/* Direct Call Button */}
                    <a
                      href={`tel:${driver.phone}`}
                      className="bg-stone-100 hover:bg-stone-200 text-stone-800 text-xs font-bold p-2 rounded-xl transition"
                      title="Appeler par téléphone"
                    >
                      📞
                    </a>

                    {/* Edit Button */}
                    <button
                      onClick={() => handleOpenEditModal(driver)}
                      className="bg-stone-100 hover:bg-stone-200 text-stone-800 text-xs font-bold p-2 rounded-xl transition"
                      title="Modifier les infos"
                    >
                      ✏️
                    </button>

                    {/* Delete Button */}
                    <button
                      onClick={() => setDeletingDriverId(driver.id)}
                      className="bg-red-50 hover:bg-red-100 text-red-600 text-xs font-bold p-2 rounded-xl transition"
                      title="Supprimer le livreur"
                    >
                      🗑️
                    </button>
                  </div>

                  {/* Assign Order Button */}
                  <button
                    onClick={() => setAssigningDriver(driver)}
                    className="w-full bg-stone-900 hover:bg-stone-800 text-white text-xs font-bold py-2.5 rounded-xl transition flex items-center justify-center gap-2"
                  >
                    <span>📦</span>
                    <span>Assigner une commande</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="bg-white p-12 rounded-3xl text-center border border-stone-200/80 shadow-sm">
          <div className="text-4xl mb-3">🛵</div>
          <h3 className="text-lg font-bold text-stone-800">Aucun livreur trouvé</h3>
          <p className="text-stone-500 text-xs mt-1">
            Aucun livreur ne correspond aux filtres sélectionnés.
          </p>
          <button
            onClick={handleOpenAddModal}
            className="mt-4 bg-amber-500 text-stone-950 font-bold px-4 py-2 rounded-xl text-xs"
          >
            + Ajouter un livreur
          </button>
        </div>
      )}

      {/* MODAL ADD / EDIT DRIVER */}
      {isAddEditModalOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg p-6 border border-stone-200 animate-in fade-in zoom-in duration-200 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-5 pb-3 border-b border-stone-100">
              <h2 className="text-lg font-bold text-stone-900 flex items-center gap-2">
                <span>{editingDriver ? '✏️ Modifier' : '🛵 Ajouter'} un Livreur</span>
              </h2>
              <button
                onClick={() => setIsAddEditModalOpen(false)}
                className="w-8 h-8 rounded-full bg-stone-100 hover:bg-stone-200 flex items-center justify-center font-bold text-stone-500 text-sm"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveDriver} className="space-y-4 text-xs">
              {/* Avatar Selection */}
              <div>
                <label className="block font-bold text-stone-700 mb-2">Photo de profil :</label>
                <div className="flex items-center gap-3">
                  <img
                    src={formData.avatarUrl || defaultAvatars[0]}
                    alt="Aperçu"
                    className="w-14 h-14 rounded-2xl object-cover border-2 border-amber-500"
                  />
                  <div className="flex-1 space-y-2">
                    <input
                      type="url"
                      placeholder="URL de la photo (ex: https://...)"
                      value={formData.avatarUrl}
                      onChange={e => setFormData({ ...formData, avatarUrl: e.target.value })}
                      className="w-full p-2.5 bg-stone-50 border border-stone-200 rounded-xl font-mono text-[11px]"
                    />
                    <div className="flex items-center gap-1.5 overflow-x-auto py-1">
                      <span className="text-[10px] text-stone-400 font-bold">Avatars suggérés :</span>
                      {defaultAvatars.map((url, i) => (
                        <button
                          key={i}
                          type="button"
                          onClick={() => setFormData({ ...formData, avatarUrl: url })}
                          className={`w-6 h-6 rounded-full overflow-hidden border ${
                            formData.avatarUrl === url ? 'ring-2 ring-amber-500 border-white' : 'opacity-70'
                          }`}
                        >
                          <img src={url} alt="suggestion" className="w-full h-full object-cover" />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Name & Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-stone-700 mb-1">Nom & Prénom *</label>
                  <input
                    type="text"
                    required
                    placeholder="Ex: Ibrahim Oumarou"
                    value={formData.name}
                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                    className="w-full p-2.5 bg-stone-50 border border-stone-200 rounded-xl font-bold"
                  />
                </div>

                <div>
                  <label className="block font-bold text-stone-700 mb-1">Téléphone WhatsApp *</label>
                  <input
                    type="text"
                    required
                    placeholder="+227 96 12 34 56"
                    value={formData.phone}
                    onChange={e => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full p-2.5 bg-stone-50 border border-stone-200 rounded-xl font-mono"
                  />
                </div>
              </div>

              {/* Vehicle & Plate */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-stone-700 mb-1">Type de Véhicule</label>
                  <select
                    value={formData.vehicle}
                    onChange={e => setFormData({ ...formData, vehicle: e.target.value })}
                    className="w-full p-2.5 bg-stone-50 border border-stone-200 rounded-xl font-bold"
                  >
                    <option value="Moto TVS HLX 125">Moto TVS HLX 125</option>
                    <option value="Moto Yamaha Crux">Moto Yamaha Crux</option>
                    <option value="Moto Haojue 110">Moto Haojue 110</option>
                    <option value="Tricycle Kargo 200">Tricycle Kargo 200</option>
                    <option value="Scooter Honda Ace">Scooter Honda Ace</option>
                    <option value="Voiture Compacte">Voiture Compacte</option>
                    <option value="Bicyclette Express">Bicyclette Express</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-stone-700 mb-1">Plaque d'immatriculation</label>
                  <input
                    type="text"
                    placeholder="Ex: NI-8492-A"
                    value={formData.plateNumber}
                    onChange={e => setFormData({ ...formData, plateNumber: e.target.value })}
                    className="w-full p-2.5 bg-stone-50 border border-stone-200 rounded-xl font-mono uppercase"
                  />
                </div>
              </div>

              {/* Zone & Initial Status */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-stone-700 mb-1">Zone Principale</label>
                  <input
                    type="text"
                    placeholder="Ex: Plateau / Koira Kano"
                    value={formData.zone}
                    onChange={e => setFormData({ ...formData, zone: e.target.value })}
                    className="w-full p-2.5 bg-stone-50 border border-stone-200 rounded-xl"
                  />
                </div>

                <div>
                  <label className="block font-bold text-stone-700 mb-1">Statut Initial</label>
                  <select
                    value={formData.status}
                    onChange={e => setFormData({ ...formData, status: e.target.value as DriverStatus })}
                    className="w-full p-2.5 bg-stone-50 border border-stone-200 rounded-xl font-bold"
                  >
                    <option value="Disponible">🟢 Disponible</option>
                    <option value="En livraison">🚚 En livraison</option>
                    <option value="En pause">⏸️ En pause</option>
                    <option value="Inactif">🔴 Inactif</option>
                  </select>
                </div>
              </div>

              {/* Form Actions */}
              <div className="pt-4 border-t border-stone-100 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsAddEditModalOpen(false)}
                  className="px-4 py-2.5 bg-stone-200 hover:bg-stone-300 text-stone-800 font-bold rounded-xl"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-amber-500 hover:bg-amber-600 text-stone-950 font-bold rounded-xl shadow-md"
                >
                  {editingDriver ? 'Enregistrer les modifications' : 'Créer le livreur'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL ASSIGN ORDER */}
      {assigningDriver && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg p-6 border border-stone-200 max-h-[85vh] flex flex-col">
            <div className="flex justify-between items-center mb-4 pb-3 border-b border-stone-100">
              <div>
                <h2 className="text-lg font-bold text-stone-900">
                  Assigner une commande à {assigningDriver.name}
                </h2>
                <p className="text-stone-500 text-xs">
                  Sélectionnez une commande en attente pour lui attribuer.
                </p>
              </div>
              <button
                onClick={() => setAssigningDriver(null)}
                className="w-8 h-8 rounded-full bg-stone-100 hover:bg-stone-200 flex items-center justify-center font-bold text-stone-500 text-sm"
              >
                ✕
              </button>
            </div>

            <div className="flex-1 overflow-y-auto space-y-3 pr-1">
              {pendingOrdersToAssign.length > 0 ? (
                pendingOrdersToAssign.map(order => (
                  <div
                    key={order.id}
                    className="p-4 bg-stone-50 hover:bg-amber-50 border border-stone-200 hover:border-amber-300 rounded-2xl transition flex items-center justify-between gap-4"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold font-mono text-stone-900 text-sm">
                          #{order.id}
                        </span>
                        <span className="px-2 py-0.5 bg-amber-100 text-amber-800 rounded font-bold text-[10px]">
                          {order.status}
                        </span>
                      </div>
                      <p className="text-xs font-bold text-stone-800 mt-1">
                        Client : {order.customerName} ({order.customerPhone})
                      </p>
                      <p className="text-[11px] text-stone-500 truncate max-w-xs">
                        📍 {order.deliveryAddress}
                      </p>
                      <p className="text-xs font-bold text-amber-800 mt-1">
                        Total : {order.total.toLocaleString('fr-FR')} CFA
                      </p>
                    </div>

                    <button
                      onClick={() => handleAssignOrderToDriver(order.id)}
                      className="bg-amber-500 hover:bg-amber-600 text-stone-950 font-bold px-3 py-2 rounded-xl text-xs whitespace-nowrap shadow-sm"
                    >
                      Assigner ➔
                    </button>
                  </div>
                ))
              ) : (
                <div className="text-center py-10 text-stone-400 text-xs">
                  <ClipboardListIcon className="w-10 h-10 mx-auto mb-2 opacity-50" />
                  <p>Aucune commande disponible à assigner pour le moment.</p>
                </div>
              )}
            </div>

            <div className="pt-4 border-t border-stone-100 flex justify-end">
              <button
                onClick={() => setAssigningDriver(null)}
                className="px-4 py-2 bg-stone-200 text-stone-800 text-xs font-bold rounded-xl"
              >
                Fermer
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL DELETE CONFIRM */}
      {deletingDriverId && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 w-full max-w-md shadow-2xl border border-stone-200">
            <h3 className="text-lg font-bold text-stone-900">Confirmer la suppression</h3>
            <p className="text-xs text-stone-600 mt-2">
              Êtes-vous sûr de vouloir supprimer ce livreur ? Il sera retiré de Supabase et de l'application.
            </p>
            <div className="mt-6 flex justify-end gap-3">
              <button
                onClick={() => setDeletingDriverId(null)}
                className="px-4 py-2 bg-stone-200 text-stone-800 text-xs font-bold rounded-xl"
              >
                Annuler
              </button>
              <button
                onClick={handleDeleteDriver}
                className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white text-xs font-bold rounded-xl shadow-md"
              >
                Supprimer définitivement
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDriversPage;
