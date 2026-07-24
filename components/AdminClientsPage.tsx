
import React, { useMemo, useState } from 'react';
import { Order } from './data';
import UserIcon from './icons/UserIcon';
import PhoneIcon from './icons/PhoneIcon';
import StarIcon from './icons/StarIcon';
import WhatsAppIcon from './icons/WhatsAppIcon';
import DownloadIcon from './icons/DownloadIcon';
import EyeIcon from './icons/EyeIcon';

interface AdminClientsPageProps {
    orders: Order[];
}

interface ClientSummary {
    id: string;
    name: string;
    phone: string;
    totalSpent: number;
    orderCount: number;
    lastOrderDate: string;
    address: string;
    clientOrders: Order[];
}

const AdminClientsPage: React.FC<AdminClientsPageProps> = ({ orders }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedClient, setSelectedClient] = useState<ClientSummary | null>(null);

    // Agrégation des données clients depuis les commandes
    const clients: ClientSummary[] = useMemo(() => {
        const clientMap = new Map<string, ClientSummary>();

        orders.forEach(order => {
            const key = order.customerPhone || 'non-renseigne';
            
            if (!clientMap.has(key)) {
                clientMap.set(key, {
                    id: order.customerId || key,
                    name: order.customerName || 'Client Inconnu',
                    phone: order.customerPhone,
                    totalSpent: 0,
                    orderCount: 0,
                    lastOrderDate: order.date,
                    address: order.deliveryAddress,
                    clientOrders: []
                });
            }

            const client = clientMap.get(key)!;
            client.totalSpent += order.total;
            client.orderCount += 1;
            client.clientOrders.push(order);
            if (new Date(order.date) > new Date(client.lastOrderDate)) {
                client.lastOrderDate = order.date;
                client.address = order.deliveryAddress;
            }
        });

        return Array.from(clientMap.values()).sort((a, b) => b.totalSpent - a.totalSpent);
    }, [orders]);

    const filteredClients = clients.filter(c => 
        c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
        c.phone.includes(searchTerm)
    );

    const handleExportClientsCSV = () => {
        if (clients.length === 0) return;

        const headers = ["Nom Client", "Téléphone", "Adresse Principale", "Nombre de Commandes", "Total Dépensé (CFA)", "Dernière Commande", "Statut VIP"];
        const rows = clients.map(c => [
            `"${c.name.replace(/"/g, '""')}"`,
            `"${c.phone}"`,
            `"${c.address.replace(/"/g, '""')}"`,
            c.orderCount,
            c.totalSpent,
            new Date(c.lastOrderDate).toLocaleDateString('fr-FR'),
            c.totalSpent > 50000 ? 'VIP' : 'Standard'
        ]);

        const csvContent = "data:text/csv;charset=utf-8,\uFEFF" + [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", `clients-digitrestau-${new Date().toISOString().slice(0, 10)}.csv`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <div>
            <div className="flex flex-col md:flex-row justify-between md:items-center mb-6 gap-4">
                <div>
                    <h1 className="text-3xl font-bold font-serif text-stone-900">Gestion Clients (CRM)</h1>
                    <p className="text-stone-500 text-sm">Fichier client, historique des achats et suivi VIP</p>
                </div>
                <button 
                    onClick={handleExportClientsCSV}
                    className="flex items-center gap-2 bg-green-600 text-white font-bold px-4 py-2 rounded-lg hover:bg-green-700 transition shadow-sm self-start md:self-auto"
                >
                    <DownloadIcon className="w-5 h-5" />
                    <span>Exporter Fichier CSV</span>
                </button>
            </div>
            
            <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100">
                <div className="p-6 border-b border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4">
                    <div className="relative w-full md:w-96">
                        <input 
                            type="text" 
                            placeholder="Rechercher un client (Nom, Tél)..." 
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-amber-500 outline-none"
                        />
                        <svg className="w-5 h-5 text-gray-400 absolute left-3 top-2.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                    </div>
                    <div className="text-sm text-stone-500">
                        <span className="font-bold text-stone-800">{clients.length}</span> clients répertoriés
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-stone-50 text-stone-600 font-semibold text-sm uppercase tracking-wider">
                            <tr>
                                <th className="p-4">Client</th>
                                <th className="p-4">Contact</th>
                                <th className="p-4 text-center">Commandes</th>
                                <th className="p-4">Total Dépensé</th>
                                <th className="p-4">Dernière commande</th>
                                <th className="p-4">Statut</th>
                                <th className="p-4 text-center">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {filteredClients.map((client, index) => (
                                <tr key={client.phone} className="hover:bg-amber-50/50 transition-colors">
                                    <td className="p-4">
                                        <div className="flex items-center gap-3">
                                            <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold shrink-0 ${index < 3 ? 'bg-amber-500 shadow-md' : 'bg-gray-300'}`}>
                                                {client.name.charAt(0).toUpperCase()}
                                            </div>
                                            <div>
                                                <p className="font-bold text-stone-800">{client.name}</p>
                                                <p className="text-xs text-stone-400 truncate max-w-[150px]">{client.address}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="p-4">
                                        <div className="flex items-center gap-2 text-stone-600">
                                            <PhoneIcon className="w-4 h-4 text-stone-400" />
                                            <span className="font-mono text-sm">{client.phone}</span>
                                        </div>
                                    </td>
                                    <td className="p-4 text-center font-bold text-stone-700">
                                        {client.orderCount}
                                    </td>
                                    <td className="p-4 font-mono font-bold text-amber-700">
                                        {client.totalSpent.toLocaleString('fr-FR')} CFA
                                    </td>
                                    <td className="p-4 text-sm text-stone-500">
                                        {new Date(client.lastOrderDate).toLocaleDateString('fr-FR')}
                                    </td>
                                    <td className="p-4">
                                        {client.totalSpent > 50000 ? (
                                            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-yellow-100 text-yellow-800 text-xs font-bold border border-yellow-300 shadow-sm">
                                                <StarIcon className="w-3 h-3 text-yellow-600 fill-yellow-500" /> Client VIP
                                            </span>
                                        ) : (
                                            <span className="inline-flex px-2.5 py-1 rounded-full bg-gray-100 text-gray-600 text-xs font-medium">
                                                Standard
                                            </span>
                                        )}
                                    </td>
                                    <td className="p-4">
                                        <div className="flex items-center justify-center gap-2">
                                            <button 
                                                onClick={() => setSelectedClient(client)}
                                                className="p-2 bg-stone-100 hover:bg-stone-200 text-stone-700 rounded-full transition"
                                                title="Voir l'historique complet"
                                            >
                                                <EyeIcon className="w-4 h-4" />
                                            </button>
                                            <a 
                                                href={`https://wa.me/${client.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(`Bonjour ${client.name}, DigitRestau vous remercie pour votre fidélité !`)}`}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="p-2 bg-green-100 hover:bg-green-200 text-green-700 rounded-full transition"
                                                title="Contacter sur WhatsApp"
                                            >
                                                <WhatsAppIcon className="w-4 h-4" />
                                            </a>
                                            <a 
                                                href={`tel:${client.phone}`}
                                                className="p-2 bg-blue-100 hover:bg-blue-200 text-blue-700 rounded-full transition"
                                                title="Appeler le client"
                                            >
                                                <PhoneIcon className="w-4 h-4" />
                                            </a>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                            {filteredClients.length === 0 && (
                                <tr>
                                    <td colSpan={7} className="p-8 text-center text-stone-400">
                                        Aucun client trouvé dans l'historique des commandes.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Modal Historique Client */}
            {selectedClient && (
                <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden animate-fade-in">
                        <div className="p-6 bg-stone-900 text-white flex justify-between items-center">
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 bg-amber-500 rounded-full flex items-center justify-center font-bold text-lg text-white">
                                    {selectedClient.name.charAt(0).toUpperCase()}
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold font-serif">{selectedClient.name}</h3>
                                    <p className="text-xs text-stone-300">{selectedClient.phone} • {selectedClient.address}</p>
                                </div>
                            </div>
                            <button 
                                onClick={() => setSelectedClient(null)} 
                                className="text-stone-400 hover:text-white text-2xl font-bold"
                            >
                                &times;
                            </button>
                        </div>

                        <div className="p-6 overflow-y-auto space-y-4 flex-1">
                            <div className="grid grid-cols-3 gap-4 text-center bg-stone-50 p-4 rounded-xl border border-gray-100">
                                <div>
                                    <span className="text-xs text-stone-500 uppercase font-bold block">Commandes</span>
                                    <span className="text-xl font-bold text-stone-800">{selectedClient.orderCount}</span>
                                </div>
                                <div>
                                    <span className="text-xs text-stone-500 uppercase font-bold block">Total Dépensé</span>
                                    <span className="text-xl font-bold text-amber-600">{selectedClient.totalSpent.toLocaleString('fr-FR')} F</span>
                                </div>
                                <div>
                                    <span className="text-xs text-stone-500 uppercase font-bold block">Statut</span>
                                    <span className="text-sm font-bold text-stone-800">
                                        {selectedClient.totalSpent > 50000 ? '⭐ VIP' : 'Standard'}
                                    </span>
                                </div>
                            </div>

                            <h4 className="font-bold text-stone-800 text-base mt-4">Historique des Commandes</h4>
                            <div className="space-y-3">
                                {selectedClient.clientOrders.map(order => (
                                    <div key={order.id} className="border border-gray-100 rounded-xl p-4 hover:border-amber-200 transition bg-white">
                                        <div className="flex justify-between items-center mb-2">
                                            <span className="font-bold text-stone-900">Commande #{order.id}</span>
                                            <span className="text-xs text-stone-500">{new Date(order.date).toLocaleDateString('fr-FR')} à {new Date(order.date).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}</span>
                                        </div>
                                        <div className="text-sm text-stone-600 space-y-1">
                                            {order.items.map(item => (
                                                <div key={item.id} className="flex justify-between text-xs">
                                                    <span>{item.quantity}x {item.name}</span>
                                                    <span className="font-mono">{(item.price * item.quantity).toLocaleString('fr-FR')} F</span>
                                                </div>
                                            ))}
                                        </div>
                                        <div className="mt-3 pt-2 border-t border-gray-100 flex justify-between items-center text-xs">
                                            <span className="font-semibold text-stone-500">Statut : <span className="text-amber-700">{order.status}</span></span>
                                            <span className="font-bold text-sm text-stone-900">{order.total.toLocaleString('fr-FR')} CFA</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="p-4 bg-gray-50 border-t border-gray-100 flex justify-end gap-3">
                            <button 
                                onClick={() => setSelectedClient(null)} 
                                className="px-5 py-2 bg-stone-200 hover:bg-stone-300 text-stone-800 text-sm font-bold rounded-lg transition"
                            >
                                Fermer
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminClientsPage;

