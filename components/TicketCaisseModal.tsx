import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Order } from './data';
import PrinterIcon from './icons/PrinterIcon';
import WhatsAppIcon from './icons/WhatsAppIcon';

interface TicketCaisseModalProps {
    order: Order | null;
    onClose: () => void;
}

const TicketCaisseModal: React.FC<TicketCaisseModalProps> = ({ order, onClose }) => {
    if (!order) return null;

    const subtotal = order.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const orderDate = new Date(order.date);
    const formattedDate = orderDate.toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit', year: 'numeric' });
    const formattedTime = orderDate.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });

    const handlePrint = () => {
        const printWindow = window.open('', '', 'width=420,height=680');
        if (!printWindow) return;

        const itemsHtml = order.items.map(item => `
            <div style="display: flex; justify-content: space-between; margin-bottom: 6px; font-size: 13px;">
                <span>${item.quantity}x ${item.name}</span>
                <span>${(item.price * item.quantity).toLocaleString('fr-FR')} F</span>
            </div>
            ${item.specialInstructions ? `<div style="font-size: 11px; color: #555; font-style: italic; margin-bottom: 4px; padding-left: 10px;">Note: ${item.specialInstructions}</div>` : ''}
        `).join('');

        printWindow.document.write(`
            <html>
            <head>
                <title>Ticket_DigitRestau_${order.id}</title>
                <style>
                    body { font-family: 'Courier New', Courier, monospace; font-size: 13px; padding: 20px; width: 300px; margin: 0 auto; background: #fff; color: #000; }
                    .center { text-align: center; }
                    .logo { width: 70px; height: 70px; border-radius: 50%; object-fit: cover; margin-bottom: 8px; }
                    .header { border-bottom: 2px dashed #000; padding-bottom: 12px; margin-bottom: 12px; text-align: center; }
                    .title { font-size: 18px; font-weight: bold; letter-spacing: 1px; }
                    .section { border-bottom: 1px dashed #000; padding-bottom: 10px; margin-bottom: 10px; }
                    .total-box { border-top: 2px solid #000; border-bottom: 2px solid #000; padding: 8px 0; margin-top: 10px; font-size: 16px; font-weight: bold; }
                    .footer { text-align: center; margin-top: 20px; font-size: 11px; }
                    .barcode { text-align: center; margin-top: 15px; font-family: 'Libre Barcode 39', monospace; font-size: 28px; }
                </style>
            </head>
            <body>
                <div class="header">
                    <img src="https://i.ibb.co/WWHPStfL/1759863774896.png" alt="DigitRestau" class="logo" />
                    <div class="title">DIGITRESTAU</div>
                    <div>Cuisine Gourmande & Authentique</div>
                    <div>Niamey, Niger • Tél: +227 70 03 25 52</div>
                </div>

                <div class="section">
                    <div><strong>TICKET DE CAISSE #${order.id}</strong></div>
                    <div>Date: ${formattedDate} à ${formattedTime}</div>
                    <div>Statut: <strong>${order.status.toUpperCase()}</strong></div>
                    <div style="margin-top: 6px;">Client: <strong>${order.customerName}</strong></div>
                    <div>Tél: ${order.customerPhone}</div>
                    <div>Livraison: ${order.deliveryAddress}</div>
                </div>

                <div class="section">
                    <div style="font-weight: bold; margin-bottom: 8px; border-bottom: 1px solid #ddd; padding-bottom: 4px;">ARTICLES</div>
                    ${itemsHtml}
                </div>

                <div>
                    <div style="display: flex; justify-content: space-between; margin-bottom: 4px;">
                        <span>Sous-total:</span>
                        <span>${subtotal.toLocaleString('fr-FR')} FCFA</span>
                    </div>
                    <div style="display: flex; justify-content: space-between; margin-bottom: 4px;">
                        <span>Frais de livraison:</span>
                        <span>${order.deliveryFee.toLocaleString('fr-FR')} FCFA</span>
                    </div>

                    <div class="total-box" style="display: flex; justify-content: space-between;">
                        <span>TOTAL À PAYER:</span>
                        <span>${order.total.toLocaleString('fr-FR')} FCFA</span>
                    </div>
                </div>

                <div style="margin-top: 10px; text-align: center; font-size: 12px; font-weight: bold;">
                    PAIEMENT: ${order.paymentMethod.toUpperCase()}
                </div>

                <div class="barcode">
                    *${order.id}*
                </div>

                <div class="footer">
                    Merci pour votre confiance !<br/>
                    DigitRestau vous souhaite un bon appétit 🍽️
                </div>
                <script>
                    window.onload = function() { window.print(); }
                </script>
            </body>
            </html>
        `);
        printWindow.document.close();
    };

    const handleShareWhatsApp = () => {
        const text = `🧾 *TICKET DE CAISSE DIGITRESTAU*
N° Commande: #${order.id}
Date: ${formattedDate} à ${formattedTime}
Client: ${order.customerName} (${order.customerPhone})
Adresse: ${order.deliveryAddress}

*Articles:*
${order.items.map(i => `• ${i.quantity}x ${i.name} (${(i.price * i.quantity).toLocaleString('fr-FR')} F)`).join('\n')}

Frais livraison: ${order.deliveryFee.toLocaleString('fr-FR')} F
*TOTAL: ${order.total.toLocaleString('fr-FR')} FCFA*
Paiement: ${order.paymentMethod}
Statut: ${order.status}`;

        const url = `https://wa.me/${order.customerPhone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(text)}`;
        window.open(url, '_blank');
    };

    const handleDownloadText = () => {
        const textContent = `----------------------------------------
               DIGITRESTAU
        Ticket de Caisse Officiel
        Niamey, Niger • +227 70 03 25 52
----------------------------------------
Commande: #${order.id}
Date: ${formattedDate} ${formattedTime}
Client: ${order.customerName}
Téléphone: ${order.customerPhone}
Adresse: ${order.deliveryAddress}
----------------------------------------
DÉTAIL DE LA COMMANDE:
${order.items.map(i => `${i.quantity}x ${i.name.padEnd(25)} ${(i.price * i.quantity).toLocaleString('fr-FR')} FCFA`).join('\n')}
----------------------------------------
Sous-total: ${subtotal.toLocaleString('fr-FR')} FCFA
Livraison: ${order.deliveryFee.toLocaleString('fr-FR')} FCFA
TOTAL GENERAL: ${order.total.toLocaleString('fr-FR')} FCFA
Mode de paiement: ${order.paymentMethod}
Statut: ${order.status}
----------------------------------------
Merci pour votre commande ! Bon appétit !
----------------------------------------`;

        const blob = new Blob([textContent], { type: 'text/plain;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `Ticket_DigitRestau_${order.id}.txt`;
        link.click();
        URL.revokeObjectURL(url);
    };

    return (
        <AnimatePresence>
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 overflow-y-auto">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9, y: 20 }}
                    transition={{ duration: 0.3, ease: 'easeOut' }}
                    className="relative w-full max-w-md bg-stone-100 dark:bg-stone-900 rounded-3xl shadow-2xl border border-stone-300 dark:border-stone-800 p-6 overflow-hidden my-8"
                >
                    {/* Header Controls */}
                    <div className="flex justify-between items-center mb-4 pb-3 border-b border-stone-200 dark:border-stone-800">
                        <div className="flex items-center gap-2">
                            <span className="text-2xl">🧾</span>
                            <h3 className="font-bold text-stone-900 dark:text-stone-100 text-lg">Ticket de Caisse</h3>
                        </div>
                        <button
                            onClick={onClose}
                            className="p-2 rounded-full bg-stone-200 dark:bg-stone-800 text-stone-600 dark:text-stone-300 hover:bg-stone-300 dark:hover:bg-stone-700 transition"
                        >
                            ✕
                        </button>
                    </div>

                    {/* Receipt Body (Paper style) */}
                    <div className="bg-amber-50/90 dark:bg-stone-950 text-stone-900 dark:text-amber-100 font-mono text-xs p-5 rounded-2xl border border-amber-200 dark:border-stone-800 shadow-inner space-y-4 relative overflow-hidden">
                        {/* Stamp watermark */}
                        <div className="absolute -right-4 -bottom-4 text-7xl font-black text-amber-500/10 dark:text-amber-500/5 select-none pointer-events-none rotate-12">
                            {order.status.toUpperCase()}
                        </div>

                        {/* Restaurant Brand Header */}
                        <div className="text-center pb-3 border-b border-dashed border-stone-400 dark:border-stone-700 space-y-1">
                            <img 
                                src="https://i.ibb.co/WWHPStfL/1759863774896.png" 
                                alt="DigitRestau Logo" 
                                className="w-14 h-14 mx-auto rounded-full object-cover shadow-sm border border-amber-300"
                            />
                            <h4 className="font-bold text-base tracking-widest text-orange-600 dark:text-amber-400">DIGITRESTAU</h4>
                            <p className="text-[10px] text-stone-500 dark:text-stone-400 font-sans">Spécialités Africaines & Européennes</p>
                            <p className="text-[10px] text-stone-500 dark:text-stone-400 font-sans">Niamey, Niger • +227 70 03 25 52</p>
                        </div>

                        {/* Order Meta Info */}
                        <div className="space-y-1 pb-3 border-b border-dashed border-stone-400 dark:border-stone-700">
                            <div className="flex justify-between font-bold text-stone-900 dark:text-stone-100">
                                <span>TICKET N° #{order.id}</span>
                                <span>{formattedDate}</span>
                            </div>
                            <div className="flex justify-between text-stone-600 dark:text-stone-400">
                                <span>Heure:</span>
                                <span>{formattedTime}</span>
                            </div>
                            <div className="flex justify-between text-stone-600 dark:text-stone-400">
                                <span>Paiement:</span>
                                <span className="font-bold text-emerald-600 dark:text-emerald-400">{order.paymentMethod}</span>
                            </div>
                            <div className="mt-2 pt-2 border-t border-stone-300 dark:border-stone-800 font-sans">
                                <p className="font-bold text-stone-900 dark:text-stone-100">👤 {order.customerName}</p>
                                <p className="text-stone-600 dark:text-stone-400 text-xs">📞 {order.customerPhone}</p>
                                <p className="text-stone-600 dark:text-stone-400 text-xs truncate">📍 {order.deliveryAddress}</p>
                            </div>
                        </div>

                        {/* Items Table */}
                        <div className="space-y-2 pb-3 border-b border-dashed border-stone-400 dark:border-stone-700">
                            <div className="flex justify-between font-bold text-stone-700 dark:text-stone-300 text-[11px]">
                                <span>ARTICLE</span>
                                <span>P.U x QTE = TOTAL</span>
                            </div>
                            {order.items.map((item, idx) => (
                                <div key={idx} className="space-y-0.5">
                                    <div className="flex justify-between text-stone-900 dark:text-stone-100">
                                        <span className="font-semibold">{item.quantity}x {item.name}</span>
                                        <span>{(item.price * item.quantity).toLocaleString('fr-FR')} F</span>
                                    </div>
                                    {item.specialInstructions && (
                                        <p className="text-[10px] text-amber-700 dark:text-amber-400 italic pl-2">
                                            Note: {item.specialInstructions}
                                        </p>
                                    )}
                                </div>
                            ))}
                        </div>

                        {/* Total Summary */}
                        <div className="space-y-1.5 pt-1">
                            <div className="flex justify-between text-stone-600 dark:text-stone-400">
                                <span>Sous-total articles:</span>
                                <span>{subtotal.toLocaleString('fr-FR')} CFA</span>
                            </div>
                            <div className="flex justify-between text-stone-600 dark:text-stone-400">
                                <span>Frais de livraison:</span>
                                <span>{order.deliveryFee.toLocaleString('fr-FR')} CFA</span>
                            </div>
                            <div className="flex justify-between text-sm font-black pt-2 border-t-2 border-stone-900 dark:border-stone-100 text-stone-900 dark:text-stone-100">
                                <span>TOTAL RÉGLÉ:</span>
                                <span className="text-orange-600 dark:text-amber-400 text-base">{order.total.toLocaleString('fr-FR')} FCFA</span>
                            </div>
                        </div>

                        {/* Barcode representation */}
                        <div className="pt-3 text-center space-y-1 border-t border-dashed border-stone-400 dark:border-stone-700">
                            <div className="font-mono text-lg tracking-[0.25em] font-bold text-stone-700 dark:text-stone-300">
                                ||| | |||| | ||| |||| |
                            </div>
                            <p className="text-[10px] text-stone-500 font-sans">Merci de votre confiance • DigitRestau Niamey</p>
                        </div>
                    </div>

                    {/* Actions Bar */}
                    <div className="mt-5 grid grid-cols-3 gap-2">
                        <button
                            onClick={handlePrint}
                            className="flex items-center justify-center gap-1.5 bg-stone-900 dark:bg-stone-800 text-white hover:bg-stone-800 dark:hover:bg-stone-700 px-3 py-2.5 rounded-xl text-xs font-bold transition shadow-sm"
                        >
                            <PrinterIcon className="w-4 h-4" />
                            <span>Imprimer</span>
                        </button>

                        <button
                            onClick={handleShareWhatsApp}
                            className="flex items-center justify-center gap-1.5 bg-emerald-600 text-white hover:bg-emerald-700 px-3 py-2.5 rounded-xl text-xs font-bold transition shadow-sm"
                        >
                            <WhatsAppIcon className="w-4 h-4" />
                            <span>WhatsApp</span>
                        </button>

                        <button
                            onClick={handleDownloadText}
                            className="flex items-center justify-center gap-1.5 bg-amber-500 text-stone-900 hover:bg-amber-400 px-3 py-2.5 rounded-xl text-xs font-bold transition shadow-sm"
                        >
                            <span>💾 Telecharger</span>
                        </button>
                    </div>
                </motion.div>
            </div>
        </AnimatePresence>
    );
};

export default TicketCaisseModal;
