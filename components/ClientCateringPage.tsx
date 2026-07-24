
import React, { useState } from 'react';
import CateringIcon from './icons/CateringIcon';
import CalendarIcon from './icons/CalendarIcon';
import WhatsAppIcon from './icons/WhatsAppIcon';
import CheckCircleIcon from './icons/CheckCircleIcon';

const eventsList = [
  { name: 'Mariage', emoji: '💒' },
  { name: 'Baptême', emoji: '👶' },
  { name: 'Anniversaire', emoji: '🎂' },
  { name: 'Brunch famille', emoji: '🥰' },
  { name: 'Fiançailles', emoji: '💍' },
  { name: 'Dot', emoji: '🎁' },
  { name: 'Réunion de travail', emoji: '💼' },
  { name: 'Pique-nique', emoji: '🧺' },
  { name: 'Pause petit déjeuner', emoji: '🥐' },
  { name: 'Pause déjeuner', emoji: '🍛' },
  { name: 'Pause dîner', emoji: '🌙' },
  { name: 'Pause café', emoji: '☕' },
  { name: 'Séminaire', emoji: '🎤' },
  { name: 'Conférence', emoji: '🗣️' },
  { name: 'Entreprise', emoji: '🏢' },
];

const ClientCateringPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    eventType: '',
    date: '',
    location: '',
    guests: '',
    details: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const message = `
*DEMANDE DE DEVIS TRAITEUR - DigitRestau* 👨‍🍳

*Client :* ${formData.name}
*Téléphone :* ${formData.phone}

*Type d'événement :* ${formData.eventType}
*Date :* ${formData.date}
*Lieu :* ${formData.location}
*Nombre de personnes :* ${formData.guests}

*Exigences / Souhaits :*
${formData.details}

--------------------------------
*Conditions acceptées :*
- Réservation 3 semaines à l'avance
- Acompte de 75% à la confirmation
`;

    const whatsappUrl = `https://wa.me/22770032552?text=${encodeURIComponent(message.trim())}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section id="catering" className="pt-28 pb-10 min-h-screen bg-stone-50">
      
      {/* Hero Section */}
      <div className="container mx-auto px-6 mb-16">
        <div className="text-center">
            <div className="inline-block bg-white p-4 rounded-full mb-4 border border-orange-200 shadow-lg">
                <CateringIcon className="w-12 h-12 text-orange-600" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold font-serif text-stone-900 mb-6">Service Traiteur & Événementiel</h2>
            <p className="text-lg text-stone-600 max-w-3xl mx-auto leading-relaxed">
                Transformez vos moments spéciaux en souvenirs inoubliables. 
                De la petite réunion de famille aux grands événements d'entreprise, 
                <span className="font-bold text-orange-600"> DigitRestau</span> s'occupe de tout avec passion et professionnalisme.
            </p>
        </div>
      </div>

      {/* Events Grid */}
      <div className="bg-white py-16 shadow-inner">
          <div className="container mx-auto px-6">
              <h3 className="text-3xl font-bold font-serif text-center text-stone-800 mb-12">Nous vous accompagnons pour...</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
                  {eventsList.map((evt, idx) => (
                      <div key={idx} className="bg-stone-50 border border-stone-100 rounded-xl p-6 text-center hover:shadow-lg hover:border-orange-200 transition-all transform hover:-translate-y-1 group">
                          <span className="text-4xl mb-3 block group-hover:scale-110 transition-transform">{evt.emoji}</span>
                          <h4 className="font-semibold text-stone-800 group-hover:text-orange-600 transition-colors">{evt.name}</h4>
                      </div>
                  ))}
              </div>
          </div>
      </div>

      <div className="container mx-auto px-6 py-16 grid lg:grid-cols-2 gap-12">
          
          {/* Formulaire de Devis */}
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100 order-2 lg:order-1">
              <div className="bg-gradient-to-r from-orange-600 to-red-600 p-6 text-white text-center">
                  <h3 className="text-2xl font-bold font-serif">Fiche Demande de Devis</h3>
                  <p className="text-orange-100 text-sm mt-1">Réponse rapide sous 24h</p>
              </div>
              <div className="p-8">
                  <form onSubmit={handleSubmit} className="space-y-5">
                      <div className="grid md:grid-cols-2 gap-5">
                          <div>
                              <label className="block text-xs font-bold text-stone-500 uppercase mb-1">Nom Complet</label>
                              <input required type="text" name="name" value={formData.name} onChange={handleChange} className="w-full bg-stone-50 border border-stone-200 rounded-lg px-4 py-3 focus:ring-2 focus:ring-orange-500 outline-none" placeholder="Votre nom" />
                          </div>
                          <div>
                              <label className="block text-xs font-bold text-stone-500 uppercase mb-1">Téléphone</label>
                              <input required type="tel" name="phone" value={formData.phone} onChange={handleChange} className="w-full bg-stone-50 border border-stone-200 rounded-lg px-4 py-3 focus:ring-2 focus:ring-orange-500 outline-none" placeholder="Votre numéro" />
                          </div>
                      </div>

                      <div className="grid md:grid-cols-2 gap-5">
                          <div>
                              <label className="block text-xs font-bold text-stone-500 uppercase mb-1">Type d'événement</label>
                              <select required name="eventType" value={formData.eventType} onChange={handleChange} className="w-full bg-stone-50 border border-stone-200 rounded-lg px-4 py-3 focus:ring-2 focus:ring-orange-500 outline-none">
                                  <option value="">Sélectionner...</option>
                                  {eventsList.map(e => <option key={e.name} value={e.name}>{e.name} {e.emoji}</option>)}
                                  <option value="Autre">Autre</option>
                              </select>
                          </div>
                          <div>
                               <label className="block text-xs font-bold text-stone-500 uppercase mb-1">Date Prévue</label>
                               <input required type="date" name="date" value={formData.date} onChange={handleChange} className="w-full bg-stone-50 border border-stone-200 rounded-lg px-4 py-3 focus:ring-2 focus:ring-orange-500 outline-none" />
                          </div>
                      </div>

                      <div className="grid md:grid-cols-2 gap-5">
                          <div>
                              <label className="block text-xs font-bold text-stone-500 uppercase mb-1">Lieu</label>
                              <input required type="text" name="location" value={formData.location} onChange={handleChange} className="w-full bg-stone-50 border border-stone-200 rounded-lg px-4 py-3 focus:ring-2 focus:ring-orange-500 outline-none" placeholder="Adresse ou Quartier" />
                          </div>
                          <div>
                              <label className="block text-xs font-bold text-stone-500 uppercase mb-1">Nbre de Personnes</label>
                              <input required type="number" name="guests" value={formData.guests} onChange={handleChange} className="w-full bg-stone-50 border border-stone-200 rounded-lg px-4 py-3 focus:ring-2 focus:ring-orange-500 outline-none" placeholder="Ex: 50" />
                          </div>
                      </div>

                      <div>
                          <label className="block text-xs font-bold text-stone-500 uppercase mb-1">Exigences ou Souhaits</label>
                          <textarea required name="details" value={formData.details} onChange={handleChange} rows={4} className="w-full bg-stone-50 border border-stone-200 rounded-lg px-4 py-3 focus:ring-2 focus:ring-orange-500 outline-none" placeholder="Menu souhaité, allergies, décoration, heure de service..."></textarea>
                      </div>

                      <button type="submit" className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-4 rounded-xl shadow-lg transition-transform transform hover:-translate-y-1 flex items-center justify-center gap-2">
                          <WhatsAppIcon className="w-6 h-6" />
                          Envoyer la demande sur WhatsApp
                      </button>
                  </form>
              </div>
          </div>

          {/* Conditions & Info */}
          <div className="order-1 lg:order-2 space-y-8">
              
              {/* Carte Conditions */}
              <div className="bg-amber-50 rounded-2xl p-8 border border-amber-200 shadow-lg">
                  <h3 className="text-2xl font-bold font-serif text-amber-900 mb-6 flex items-center gap-2">
                      <CalendarIcon className="w-7 h-7" /> Nos Conditions
                  </h3>
                  <ul className="space-y-6">
                      <li className="flex items-start">
                          <div className="flex-shrink-0 w-8 h-8 bg-amber-200 rounded-full flex items-center justify-center text-amber-800 font-bold mr-4">1</div>
                          <div>
                              <h4 className="font-bold text-amber-900">Réservation</h4>
                              <p className="text-amber-800 text-sm">Prévenir de <span className="font-bold">3 semaines à 1 mois</span> d'avance pour garantir la disponibilité.</p>
                          </div>
                      </li>
                      <li className="flex items-start">
                          <div className="flex-shrink-0 w-8 h-8 bg-amber-200 rounded-full flex items-center justify-center text-amber-800 font-bold mr-4">2</div>
                          <div>
                              <h4 className="font-bold text-amber-900">Confirmation</h4>
                              <p className="text-amber-800 text-sm">Confirmer le menu et le nombre d'invités à <span className="font-bold">1 ou 2 semaines</span> de l'événement.</p>
                          </div>
                      </li>
                      <li className="flex items-start">
                          <div className="flex-shrink-0 w-8 h-8 bg-amber-200 rounded-full flex items-center justify-center text-amber-800 font-bold mr-4">3</div>
                          <div>
                              <h4 className="font-bold text-amber-900">Paiement</h4>
                              <p className="text-amber-800 text-sm">Verser la totalité ou un acompte de <span className="font-bold">75%</span> lors de la confirmation.</p>
                          </div>
                      </li>
                  </ul>
              </div>

              {/* Carte Expertise */}
              <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-lg">
                  <h3 className="text-2xl font-bold font-serif text-stone-800 mb-4">L'Expertise DigitRestau</h3>
                  <div className="space-y-4">
                      <div className="flex items-center gap-3">
                          <CheckCircleIcon className="w-6 h-6 text-green-500" />
                          <span className="text-stone-700 font-medium">Cuisine authentique et produits frais</span>
                      </div>
                      <div className="flex items-center gap-3">
                          <CheckCircleIcon className="w-6 h-6 text-green-500" />
                          <span className="text-stone-700 font-medium">Respect strict des horaires</span>
                      </div>
                      <div className="flex items-center gap-3">
                          <CheckCircleIcon className="w-6 h-6 text-green-500" />
                          <span className="text-stone-700 font-medium">Présentation soignée et service premium</span>
                      </div>
                      <div className="flex items-center gap-3">
                          <CheckCircleIcon className="w-6 h-6 text-green-500" />
                          <span className="text-stone-700 font-medium">Flexibilité selon votre budget</span>
                      </div>
                  </div>
              </div>

          </div>
      </div>
    </section>
  );
};

export default ClientCateringPage;
