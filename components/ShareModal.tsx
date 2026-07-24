import React, { useState } from 'react';

interface ShareModalProps {
    isOpen: boolean;
    onClose: () => void;
    title?: string;
    text?: string;
    url?: string;
}

const ShareModal: React.FC<ShareModalProps> = ({
    isOpen,
    onClose,
    title = 'DigitRestau - Gastronomie Africaine & Traiteur Premium',
    text = 'Découvrez la cuisine africaine raffinée sur DigitRestau ! Commandes en ligne, livraisons express et traiteur à Niamey.',
    url = window.location.origin || 'https://digitrestau.com'
}) => {
    const [copied, setCopied] = useState(false);
    const [showQr, setShowQr] = useState(false);

    if (!isOpen) return null;

    const encodedUrl = encodeURIComponent(url);
    const encodedText = encodeURIComponent(`${title} - ${text}\n${url}`);

    const sharePlatforms = [
        {
            name: 'WhatsApp',
            icon: '💬',
            bgColor: 'bg-emerald-600 hover:bg-emerald-700',
            href: `https://api.whatsapp.com/send?text=${encodedText}`
        },
        {
            name: 'Facebook',
            icon: '📘',
            bgColor: 'bg-blue-600 hover:bg-blue-700',
            href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`
        },
        {
            name: 'X / Twitter',
            icon: '🐦',
            bgColor: 'bg-stone-800 hover:bg-stone-900',
            href: `https://twitter.com/intent/tweet?text=${encodedText}`
        },
        {
            name: 'Telegram',
            icon: '✈️',
            bgColor: 'bg-sky-500 hover:bg-sky-600',
            href: `https://t.me/share/url?url=${encodedUrl}&text=${encodeURIComponent(text)}`
        },
        {
            name: 'Email',
            icon: '✉️',
            bgColor: 'bg-amber-600 hover:bg-amber-700',
            href: `mailto:?subject=${encodeURIComponent(title)}&body=${encodedText}`
        }
    ];

    const handleCopyLink = () => {
        navigator.clipboard.writeText(url).then(() => {
            setCopied(true);
            setTimeout(() => setCopied(false), 2500);
        }).catch(() => {
            // Fallback
            const input = document.createElement('input');
            input.value = url;
            document.body.appendChild(input);
            input.select();
            document.execCommand('copy');
            document.body.removeChild(input);
            setCopied(true);
            setTimeout(() => setCopied(false), 2500);
        });
    };

    const handleNativeShare = async () => {
        if (navigator.share) {
            try {
                await navigator.share({ title, text, url });
            } catch (err) {
                console.log('Partage annulé ou non supporté', err);
            }
        } else {
            handleCopyLink();
        }
    };

    const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodedUrl}&color=1c1917&bgcolor=ffffff`;

    return (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center z-[70] p-4 animate-fade-in" onClick={onClose}>
            <div 
                className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-3xl shadow-2xl w-full max-w-md overflow-hidden transform transition-all"
                onClick={e => e.stopPropagation()}
            >
                {/* En-tête */}
                <div className="bg-gradient-to-r from-amber-500 to-orange-600 p-6 text-white text-center relative">
                    <button 
                        onClick={onClose} 
                        className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/20 hover:bg-black/40 text-white flex items-center justify-center transition-colors text-lg"
                        aria-label="Fermer"
                    >
                        ✕
                    </button>
                    <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-3 backdrop-blur-sm text-2xl shadow-inner">
                        📲
                    </div>
                    <h3 className="text-xl font-bold font-serif">{title}</h3>
                    <p className="text-xs opacity-90 mt-1 max-w-xs mx-auto">
                        Partagez l'expérience DigitRestau avec vos proches !
                    </p>
                </div>

                {/* Corps */}
                <div className="p-6 space-y-5">

                    {/* Web Share Native (si disponible) */}
                    {'share' in navigator && (
                        <button
                            onClick={handleNativeShare}
                            className="w-full bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold py-3 px-4 rounded-2xl flex items-center justify-center gap-2 shadow-md transition transform active:scale-95"
                        >
                            <span className="text-lg">✨</span>
                            <span>Partager via votre mobile</span>
                        </button>
                    )}

                    {/* Grille de réseaux sociaux */}
                    <div className="grid grid-cols-3 sm:grid-cols-5 gap-3">
                        {sharePlatforms.map((platform) => (
                            <a
                                key={platform.name}
                                href={platform.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex flex-col items-center gap-1.5 p-3 rounded-2xl hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors group text-center"
                            >
                                <div className={`w-11 h-11 rounded-2xl ${platform.bgColor} text-white flex items-center justify-center text-xl shadow-md group-hover:scale-110 transition-transform`}>
                                    {platform.icon}
                                </div>
                                <span className="text-[11px] font-semibold text-stone-700 dark:text-stone-300">
                                    {platform.name}
                                </span>
                            </a>
                        ))}
                    </div>

                    {/* Lien direct à copier */}
                    <div className="space-y-2 pt-2 border-t border-stone-100 dark:border-stone-800">
                        <label className="text-xs font-bold text-stone-500 dark:text-stone-400 uppercase tracking-wider block">
                            Lien direct à copier
                        </label>
                        <div className="flex items-center gap-2 bg-stone-100 dark:bg-stone-800/80 p-2 rounded-2xl border border-stone-200 dark:border-stone-700">
                            <input 
                                type="text" 
                                readOnly 
                                value={url} 
                                className="bg-transparent text-xs text-stone-800 dark:text-stone-200 font-mono flex-grow outline-none px-2 truncate"
                            />
                            <button
                                onClick={handleCopyLink}
                                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                                    copied 
                                        ? 'bg-emerald-600 text-white' 
                                        : 'bg-stone-900 dark:bg-amber-500 text-white dark:text-stone-950 hover:opacity-90'
                                }`}
                            >
                                {copied ? 'Copié ! ✓' : 'Copier'}
                            </button>
                        </div>
                    </div>

                    {/* QR Code Toggle */}
                    <div className="text-center pt-2">
                        <button
                            onClick={() => setShowQr(!showQr)}
                            className="text-xs font-bold text-amber-600 dark:text-amber-400 hover:underline inline-flex items-center gap-1"
                        >
                            <span>{showQr ? 'Masquer le QR Code' : '📷 Afficher le QR Code pour scanner'}</span>
                        </button>

                        {showQr && (
                            <div className="mt-3 p-4 bg-white dark:bg-stone-950 rounded-2xl border border-stone-200 dark:border-stone-800 inline-block shadow-inner">
                                <img 
                                    src={qrCodeUrl} 
                                    alt="QR Code DigitRestau" 
                                    className="w-36 h-36 mx-auto rounded-lg shadow-sm"
                                />
                                <p className="text-[10px] text-stone-400 mt-2 font-mono">
                                    Scannez avec la caméra de votre smartphone
                                </p>
                            </div>
                        )}
                    </div>

                </div>

                {/* Footer */}
                <div className="bg-stone-50 dark:bg-stone-900/50 p-4 border-t border-stone-100 dark:border-stone-800 text-center">
                    <p className="text-[11px] text-stone-400">
                        DigitRestau • Merci de partager le goût de l'excellence 🧡
                    </p>
                </div>
            </div>
        </div>
    );
};

export default ShareModal;
