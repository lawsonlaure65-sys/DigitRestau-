
import React, { useState } from 'react';
import PhoneIcon from './icons/PhoneIcon';
import WhatsAppIcon from './icons/WhatsAppIcon';
import ClockIcon from './icons/ClockIcon';
import MapPinIcon from './icons/MapPinIcon';
import FacebookIcon from './icons/FacebookIcon';
import InstagramIcon from './icons/InstagramIcon';
import ChevronRightIcon from './icons/ChevronRightIcon';

const ContactInfoItem: React.FC<{ icon: React.ReactNode; children: React.ReactNode }> = ({ icon, children }) => (
    <div className="flex items-start space-x-4">
        <div className="flex-shrink-0 mt-1 text-orange-500">{icon}</div>
        <div>{children}</div>
    </div>
);

const SocialLink: React.FC<{ href: string; icon: React.ReactNode; label: string }> = ({ href, icon, label }) => (
    <a href={href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center space-x-3 text-orange-200 hover:text-white transition-transform duration-300 ease-in-out transform hover:-translate-y-1">
        {icon}
        <span className="font-medium">{label}</span>
    </a>
);

const FAQItem: React.FC<{ question: string; answer: string }> = ({ question, answer }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="border-b border-white/10 last:border-0">
            <button 
                onClick={() => setIsOpen(!isOpen)}
                className="w-full flex justify-between items-center py-4 text-left focus:outline-none group"
            >
                <span className={`font-medium transition-colors ${isOpen ? 'text-yellow-400' : 'text-orange-100 group-hover:text-yellow-400'}`}>
                    {question}
                </span>
                <ChevronRightIcon className={`w-5 h-5 text-orange-300 transition-transform duration-300 ${isOpen ? 'rotate-90 text-yellow-400' : ''}`} />
            </button>
            <div 
                className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-40 opacity-100 mb-4' : 'max-h-0 opacity-0'}`}
            >
                <p className="text-orange-100/80 text-sm leading-relaxed pl-2 border-l-2 border-yellow-500/50 ml-1 font-light">
                    {answer}
                </p>
            </div>
        </div>
    );
};


const Contact: React.FC = () => {
  return (
    <section id="contact" className="pt-28 pb-10 min-h-screen bg-stone-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
           <div className="inline-block bg-white p-4 rounded-full mb-4 border border-orange-200 shadow-lg">
                <PhoneIcon className="w-10 h-10 text-orange-600" />
            </div>
          {/* Titre Orange */}
          <h2 className="text-4xl font-bold font-serif text-orange-600 mb-4">Contactez-Nous & Commandez</h2>
          <p className="text-lg text-orange-900/70 max-w-2xl mx-auto">
            Une question ? Une envie ? Nous sommes à votre écoute pour prendre votre commande.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Info Block - Fond Gradient Orange */}
            <div className="bg-gradient-to-br from-orange-600 to-red-600 p-8 md:p-12 rounded-xl shadow-2xl shadow-orange-500/30 border border-white/10 h-fit text-white">
                <div className="grid md:grid-cols-2 gap-12">
                    <div className="space-y-8">
                        <ContactInfoItem icon={<PhoneIcon className="w-6 h-6 text-yellow-300" />}>
                            <p className="text-lg font-semibold text-white">Par Téléphone</p>
                            <a href="tel:+22770032552" className="block text-orange-100 hover:text-white transition-transform duration-300 ease-in-out transform hover:-translate-y-1 font-bold">+227 70 03 25 52</a>
                            <a href="tel:+22774441621" className="block text-orange-100 hover:text-white transition-transform duration-300 ease-in-out transform hover:-translate-y-1 font-bold">+227 74 44 16 21</a>
                        </ContactInfoItem>

                        <ContactInfoItem icon={<WhatsAppIcon className="w-6 h-6 text-yellow-300" />}>
                            <p className="text-lg font-semibold text-white">Via WhatsApp</p>
                            <a href="https://wa.me/22770032552" target="_blank" rel="noopener noreferrer" className="block text-orange-100 hover:text-white transition-transform duration-300 ease-in-out transform hover:-translate-y-1 font-bold">+227 70 03 25 52</a>
                            <a href="https://wa.me/22774441621" target="_blank" rel="noopener noreferrer" className="block text-orange-100 hover:text-white transition-transform duration-300 ease-in-out transform hover:-translate-y-1 font-bold">+227 74 44 16 21</a>
                        </ContactInfoItem>
                        
                        <ContactInfoItem icon={<ClockIcon className="w-6 h-6 text-yellow-300" />}>
                            <p className="text-lg font-semibold text-white">Horaires d'Ouverture</p>
                            <p className="text-orange-100">7/7 jours, de 09h à 22h</p>
                        </ContactInfoItem>

                        <ContactInfoItem icon={<MapPinIcon className="w-6 h-6 text-yellow-300" />}>
                            <p className="text-lg font-semibold text-white">Emplacement</p>
                            <p className="text-orange-100">Niamey, Niger (Service 100% en ligne)</p>
                        </ContactInfoItem>
                    </div>
                    <div className="space-y-8">
                        <div>
                            <h3 className="text-2xl font-bold font-serif text-white mb-6">Suivez nos aventures</h3>
                            <div className="space-y-4">
                                <SocialLink href="#" icon={<FacebookIcon className="w-7 h-7" />} label="@Allorestau" />
                                <SocialLink href="#" icon={<InstagramIcon className="w-7 h-7" />} label="@digitrestau" />
                            </div>
                        </div>
                        <div>
                            <h3 className="text-2xl font-bold font-serif text-white mb-6">Partenaire de Livraison</h3>
                            <div className="flex items-center space-x-4 bg-white/10 p-4 rounded-lg border border-white/20">
                            <img src="https://i.ibb.co/fmk3GrP/1763890789220.jpg" alt="Billo Express logo" className="rounded-full border-2 border-white w-16 h-16 object-cover" />
                            <div>
                                <p className="text-lg font-semibold text-white">Billo Express</p>
                                <p className="text-yellow-300 text-xs font-bold uppercase tracking-wider mb-1">Rapide - Fiable - Sécurisé</p>
                                <a href="tel:+22792080822" className="text-orange-100 hover:text-white transition-transform duration-300 ease-in-out transform hover:-translate-y-1 block font-mono text-sm font-bold">+227 92 08 08 22</a>
                            </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* FAQ Section - Fond Sombre mais chaud (Marron/Orange très foncé) */}
            <div className="bg-[#431407] p-8 rounded-xl shadow-lg border border-orange-900/50 h-fit">
                <h3 className="text-2xl font-bold font-serif text-white mb-6 flex items-center gap-2">
                    <span className="text-orange-500">?</span> Questions Fréquentes
                </h3>
                <div className="space-y-2">
                    <FAQItem 
                        question="Quels sont les délais de livraison ?" 
                        answer="Nous livrons généralement en 45 à 60 minutes après confirmation de votre commande, selon votre localisation à Niamey et l'affluence." 
                    />
                    <FAQItem 
                        question="Quels moyens de paiement acceptez-vous ?" 
                        answer="Vous pouvez payer en espèces à la livraison ou via Mobile Money (Mynita, Amanata, Alliza, Zeyna)." 
                    />
                    <FAQItem 
                        question="Livrez-vous partout à Niamey ?" 
                        answer="Nous couvrons la majorité des quartiers de Niamey. Les tarifs varient selon la zone (Centre-ville ou Périphérie)." 
                    />
                    <FAQItem 
                        question="Proposez-vous un service traiteur ?" 
                        answer="Oui ! Pour vos événements (mariages, anniversaires, réunions), contactez-nous au moins 48h à l'avance pour un devis personnalisé." 
                    />
                    <FAQItem 
                        question="Comment fonctionnent les points de fidélité ?" 
                        answer="Chaque commande vous rapporte des points (1000F = 10 points). Échangez-les ensuite contre des boissons gratuites ou des réductions depuis votre espace compte." 
                    />
                </div>
            </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
