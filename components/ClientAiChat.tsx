
import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import ChatBubbleIcon from './icons/ChatBubbleIcon';
import SendIcon from './icons/SendIcon';
import { Dish, Settings } from './data';

interface ClientAiChatProps {
    dishes: Dish[];
    settings: Settings;
}

type Message = {
    id: number;
    text: string;
    sender: 'bot' | 'user';
};

const ClientAiChat: React.FC<ClientAiChatProps> = ({ dishes, settings }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [unreadPulse, setUnreadPulse] = useState(true);
    const [messages, setMessages] = useState<Message[]>([
        { id: 1, text: "Bonjour ! Je suis l'assistant virtuel de DigitRestau. Je peux vous aider à choisir un plat, connaître les délais de livraison ou les horaires. Que souhaitez-vous savoir ?", sender: 'bot' }
    ]);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        if (isOpen) {
            scrollToBottom();
            setUnreadPulse(false);
        }
    }, [messages, isOpen]);

    const handleSend = async () => {
        if (!input.trim()) return;

        const userText = input;
        setInput('');
        setMessages(prev => [...prev, { id: Date.now(), text: userText, sender: 'user' }]);
        setIsTyping(true);

        // Simulation de réponse intelligente
        setTimeout(() => {
            let response = "Je n'ai pas bien compris. Pourriez-vous reformuler ?";
            const lowerInput = userText.toLowerCase();

            if (lowerInput.includes('livraison') || lowerInput.includes('delai') || lowerInput.includes('temps')) {
                response = "Nos délais de livraison sont généralement de 45 à 60 minutes à Niamey.";
            } else if (lowerInput.includes('horaire') || lowerInput.includes('ouvert')) {
                response = `Nous sommes ouverts du Lundi au Samedi de ${settings.openingHours.weekdays} et le Dimanche de ${settings.openingHours.sunday}.`;
            } else if (lowerInput.includes('paiement') || lowerInput.includes('payer')) {
                response = `Vous pouvez payer en espèces à la livraison ou par Mobile Money (${settings.paymentMethods.join(', ')}).`;
            } else if (lowerInput.includes('menu') || lowerInput.includes('plat') || lowerInput.includes('manger')) {
                const randomDish = dishes[Math.floor(Math.random() * dishes.length)];
                response = `Je vous recommande notre délicieux ${randomDish.name} ! C'est un excellent choix aujourd'hui.`;
            } else if (lowerInput.includes('bonjour') || lowerInput.includes('salut')) {
                response = "Bonjour ! Comment puis-je vous aider à vous régaler aujourd'hui ?";
            } else if (lowerInput.includes('merci')) {
                response = "Avec plaisir ! Bon appétit !";
            }

            setMessages(prev => [...prev, { id: Date.now() + 1, text: response, sender: 'bot' }]);
            setIsTyping(false);
        }, 1200);
    };

    return (
        <>
            {/* Icône Flottante Dynamique & Positionnement Adaptatif */}
            <motion.div 
                className="fixed bottom-20 sm:bottom-24 right-4 sm:right-6 z-50 flex items-center justify-center"
                animate={!isOpen ? { y: [0, -6, 0] } : { y: 0 }}
                transition={!isOpen ? { duration: 3.5, repeat: Infinity, ease: "easeInOut" } : { duration: 0.2 }}
            >
                {/* Badge d'indication dynamique */}
                {unreadPulse && !isOpen && (
                    <span className="absolute -top-1 -right-1 flex h-4 w-4 z-10">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-4 w-4 bg-red-500 border-2 border-white"></span>
                    </span>
                )}

                <motion.button 
                    whileHover={{ scale: 1.12 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setIsOpen(!isOpen)}
                    aria-label="Assistant virtuel"
                    className={`w-14 h-14 rounded-full shadow-2xl flex items-center justify-center transition-colors duration-300 backdrop-blur-md cursor-pointer border ${
                        isOpen 
                        ? 'bg-stone-900 text-white border-stone-700 shadow-stone-900/40' 
                        : 'bg-gradient-to-br from-amber-400 to-orange-500 text-stone-900 border-amber-300 shadow-orange-500/30'
                    }`}
                >
                    <AnimatePresence mode="wait">
                        {isOpen ? (
                            <motion.span 
                                key="close"
                                initial={{ rotate: -90, opacity: 0 }}
                                animate={{ rotate: 0, opacity: 1 }}
                                exit={{ rotate: 90, opacity: 0 }}
                                transition={{ duration: 0.2 }}
                                className="text-2xl font-black leading-none"
                            >
                                &times;
                            </motion.span>
                        ) : (
                            <motion.div
                                key="chat"
                                initial={{ scale: 0.6, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                exit={{ scale: 0.6, opacity: 0 }}
                                transition={{ duration: 0.2 }}
                            >
                                <ChatBubbleIcon className="w-7 h-7 text-stone-900 drop-shadow-xs" />
                            </motion.div>
                        )}
                    </AnimatePresence>
                </motion.button>
            </motion.div>

            {/* Fenêtre de Chat Adaptative */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div 
                        initial={{ opacity: 0, y: 20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.95 }}
                        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                        className="fixed bottom-36 sm:bottom-40 right-3 sm:right-6 z-50 w-[calc(100vw-1.5rem)] sm:w-96 h-[460px] bg-white dark:bg-stone-900 rounded-3xl shadow-2xl border border-orange-200/60 dark:border-stone-800 flex flex-col overflow-hidden origin-bottom-right"
                    >
                        {/* Header */}
                        <div className="bg-gradient-to-r from-red-600 via-orange-500 to-amber-500 p-4 flex items-center justify-between shadow-xs">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-white/90 backdrop-blur rounded-full flex items-center justify-center shadow-inner">
                                    <span className="text-2xl">🤖</span>
                                </div>
                                <div>
                                    <h3 className="text-white font-bold text-sm tracking-wide">Assistant DigitRestau</h3>
                                    <p className="text-amber-100 text-xs flex items-center gap-1.5 font-medium">
                                        <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></span> En ligne
                                    </p>
                                </div>
                            </div>
                            <button 
                                onClick={() => setIsOpen(false)} 
                                className="text-white/80 hover:text-white p-1 rounded-lg hover:bg-white/10 transition"
                            >
                                ✕
                            </button>
                        </div>

                        {/* Messages */}
                        <div className="flex-1 overflow-y-auto p-4 space-y-3.5 bg-stone-50/60 dark:bg-stone-950/60">
                            {messages.map(msg => (
                                <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                                    <div className={`max-w-[82%] p-3.5 rounded-2xl text-xs leading-relaxed shadow-xs ${
                                        msg.sender === 'user' 
                                        ? 'bg-gradient-to-r from-orange-500 to-amber-600 text-white rounded-br-xs font-medium' 
                                        : 'bg-white dark:bg-stone-800 text-stone-800 dark:text-stone-100 border border-stone-200/70 dark:border-stone-700/60 rounded-bl-xs'
                                    }`}>
                                        {msg.text}
                                    </div>
                                </div>
                            ))}
                            {isTyping && (
                                <div className="flex justify-start">
                                    <div className="bg-white dark:bg-stone-800 p-3 rounded-2xl rounded-bl-xs border border-stone-200/70 dark:border-stone-700/60 shadow-xs flex items-center gap-1.5">
                                        <span className="w-1.5 h-1.5 bg-orange-500 rounded-full animate-bounce"></span>
                                        <span className="w-1.5 h-1.5 bg-orange-500 rounded-full animate-bounce [animation-delay:0.15s]"></span>
                                        <span className="w-1.5 h-1.5 bg-orange-500 rounded-full animate-bounce [animation-delay:0.3s]"></span>
                                    </div>
                                </div>
                            )}
                            <div ref={messagesEndRef} />
                        </div>

                        {/* Input */}
                        <div className="p-3 bg-white dark:bg-stone-900 border-t border-stone-200/80 dark:border-stone-800">
                            <div className="flex gap-2 items-center">
                                <input 
                                    type="text" 
                                    value={input}
                                    onChange={(e) => setInput(e.target.value)}
                                    onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                                    placeholder="Posez votre question..."
                                    className="flex-1 bg-stone-100 dark:bg-stone-800 text-stone-900 dark:text-stone-100 border border-transparent focus:border-orange-500 dark:focus:border-orange-500 rounded-2xl px-4 py-2.5 text-xs font-medium outline-none transition-all placeholder:text-stone-400"
                                />
                                <motion.button 
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    onClick={handleSend}
                                    className="w-10 h-10 bg-orange-500 text-white rounded-2xl flex items-center justify-center hover:bg-orange-600 transition-colors shadow-md shrink-0"
                                >
                                    <SendIcon className="w-4 h-4" />
                                </motion.button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default ClientAiChat;
