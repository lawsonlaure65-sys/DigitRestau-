
import React, { useState, useEffect } from 'react';
import LockClosedIcon from './icons/LockClosedIcon';
import CreditCardIcon from './icons/CreditCardIcon';
import PhoneIcon from './icons/PhoneIcon';
import XCircleIcon from './icons/XCircleIcon';

interface PaymentModalProps {
    isOpen: boolean;
    onClose: () => void;
    amount: number;
    onPaymentSuccess: (method: string) => void;
}

const PaymentModal: React.FC<PaymentModalProps> = ({ isOpen, onClose, amount, onPaymentSuccess }) => {
    const [activeTab, setActiveTab] = useState<'card' | 'mobile'>('mobile');
    const [isProcessing, setIsProcessing] = useState(false);
    const [step, setStep] = useState(1); // 1: Input, 2: Processing, 3: Success
    const [selectedProvider, setSelectedProvider] = useState('Mynita');

    // Reset state when opening
    useEffect(() => {
        if (isOpen) {
            setStep(1);
            setIsProcessing(false);
        }
    }, [isOpen]);

    if (!isOpen) return null;

    const handlePay = (e: React.FormEvent) => {
        e.preventDefault();
        setIsProcessing(true);
        setStep(2);

        // Simulation du traitement bancaire
        setTimeout(() => {
            setStep(3);
            setTimeout(() => {
                onPaymentSuccess(activeTab === 'card' ? 'Carte Bancaire (En Ligne)' : `${selectedProvider} (Mobile Money)`);
                onClose();
            }, 1500);
        }, 3000);
    };

    return (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[70] flex items-center justify-center p-4" onClick={onClose}>
            <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl overflow-hidden relative" onClick={e => e.stopPropagation()}>
                
                {/* Header */}
                <div className="bg-gray-50 p-6 border-b border-gray-200 flex justify-between items-center">
                    <div>
                        <h3 className="text-stone-800 font-bold text-xl flex items-center gap-2">
                            <LockClosedIcon className="w-5 h-5 text-green-600" />
                            Paiement Sécurisé
                        </h3>
                        <p className="text-stone-500 text-xs mt-1">Transaction chiffrée SSL 256-bit</p>
                    </div>
                    <div className="text-right">
                        <p className="text-amber-600 font-bold text-lg">{amount.toLocaleString('fr-FR')} F</p>
                        <p className="text-stone-400 text-xs uppercase">Total à payer</p>
                    </div>
                </div>

                <div className="p-6">
                    {step === 1 && (
                        <>
                            {/* Tabs */}
                            <div className="flex bg-gray-100 p-1 rounded-lg mb-6">
                                <button 
                                    onClick={() => setActiveTab('mobile')}
                                    className={`flex-1 py-2 px-4 rounded-md text-sm font-bold transition-all flex items-center justify-center gap-2 ${activeTab === 'mobile' ? 'bg-white text-amber-600 shadow' : 'text-stone-500 hover:text-stone-700'}`}
                                >
                                    <PhoneIcon className="w-4 h-4" /> Mobile Money
                                </button>
                                <button 
                                    onClick={() => setActiveTab('card')}
                                    className={`flex-1 py-2 px-4 rounded-md text-sm font-bold transition-all flex items-center justify-center gap-2 ${activeTab === 'card' ? 'bg-white text-amber-600 shadow' : 'text-stone-500 hover:text-stone-700'}`}
                                >
                                    <CreditCardIcon className="w-4 h-4" /> Carte Bancaire
                                </button>
                            </div>

                            <form onSubmit={handlePay} className="space-y-4 animate-fade-in">
                                {activeTab === 'mobile' ? (
                                    <>
                                        <label className="block text-stone-600 text-xs font-bold uppercase mb-2">Choisir l'opérateur</label>
                                        <div className="grid grid-cols-4 gap-2 mb-4">
                                            {['Mynita', 'Amanata', 'Alliza', 'Zeyna'].map(provider => (
                                                <div 
                                                    key={provider} 
                                                    onClick={() => setSelectedProvider(provider)}
                                                    className={`border rounded p-2 text-center text-xs font-semibold cursor-pointer transition ${selectedProvider === provider ? 'bg-amber-50 border-amber-500 text-amber-700' : 'bg-gray-50 border-gray-200 text-stone-600 hover:border-amber-300'}`}
                                                >
                                                    {provider}
                                                </div>
                                            ))}
                                        </div>
                                        <div>
                                            <label className="block text-stone-600 text-xs font-bold uppercase mb-2">Numéro de téléphone</label>
                                            <div className="flex">
                                                <span className="bg-gray-100 border border-gray-300 border-r-0 text-stone-600 px-3 py-3 rounded-l-lg font-mono">+227</span>
                                                <input type="tel" placeholder="00 00 00 00" required pattern="[0-9]{8}" className="flex-1 bg-white border border-gray-300 text-stone-900 px-4 py-3 rounded-r-lg focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-colors font-mono" />
                                            </div>
                                        </div>
                                    </>
                                ) : (
                                    <>
                                        <div>
                                            <label className="block text-stone-600 text-xs font-bold uppercase mb-2">Numéro de Carte</label>
                                            <input type="text" placeholder="0000 0000 0000 0000" required className="w-full bg-white border border-gray-300 text-stone-900 px-4 py-3 rounded-lg focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-colors font-mono" />
                                        </div>
                                        <div className="grid grid-cols-2 gap-4">
                                            <div>
                                                <label className="block text-stone-600 text-xs font-bold uppercase mb-2">Expiration</label>
                                                <input type="text" placeholder="MM/AA" required className="w-full bg-white border border-gray-300 text-stone-900 px-4 py-3 rounded-lg focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-colors font-mono" />
                                            </div>
                                            <div>
                                                <label className="block text-stone-600 text-xs font-bold uppercase mb-2">CVC</label>
                                                <input type="text" placeholder="123" required className="w-full bg-white border border-gray-300 text-stone-900 px-4 py-3 rounded-lg focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-colors font-mono" />
                                            </div>
                                        </div>
                                    </>
                                )}

                                <button type="submit" className="w-full bg-green-600 hover:bg-green-500 text-white font-bold py-4 rounded-xl shadow-lg shadow-green-600/20 transition-all transform hover:scale-105 mt-6 flex items-center justify-center gap-2">
                                    <LockClosedIcon className="w-5 h-5" />
                                    Payer {amount.toLocaleString('fr-FR')} F
                                </button>
                            </form>
                        </>
                    )}

                    {step === 2 && (
                        <div className="text-center py-10 animate-fade-in">
                            <div className="relative w-20 h-20 mx-auto mb-6">
                                <div className="absolute inset-0 border-4 border-gray-200 rounded-full"></div>
                                <div className="absolute inset-0 border-4 border-amber-500 rounded-full border-t-transparent animate-spin"></div>
                            </div>
                            <h4 className="text-stone-900 font-bold text-lg mb-2">Traitement en cours...</h4>
                            <p className="text-stone-500 text-sm">Veuillez valider la transaction sur votre téléphone.</p>
                        </div>
                    )}

                    {step === 3 && (
                        <div className="text-center py-10 animate-fade-in">
                            <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-green-500/30">
                                <svg className="w-10 h-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                </svg>
                            </div>
                            <h4 className="text-stone-900 font-bold text-xl mb-2">Paiement Réussi !</h4>
                            <p className="text-stone-500 text-sm">Redirection vers votre commande...</p>
                        </div>
                    )}
                </div>
                
                {/* Close button only on step 1 */}
                {step === 1 && (
                    <button onClick={onClose} className="absolute top-4 right-4 text-stone-400 hover:text-stone-600 transition-colors">
                        <XCircleIcon className="w-6 h-6" />
                    </button>
                )}
            </div>
             <style>{`
                @keyframes fade-in {
                    from { opacity: 0; transform: translateY(10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .animate-fade-in {
                    animation: fade-in 0.3s ease-out forwards;
                }
            `}</style>
        </div>
    );
};

export default PaymentModal;
