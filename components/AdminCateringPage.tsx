
import React from 'react';
import CalendarIcon from './icons/CalendarIcon';
import WhatsAppIcon from './icons/WhatsAppIcon';

const AdminCateringPage: React.FC = () => {
  return (
    <div>
      <h1 className="text-3xl font-bold font-serif text-stone-900 mb-6">Gestion des Demandes Traiteur</h1>
      
      <div className="bg-white p-8 rounded-xl shadow-lg flex flex-col items-center text-center max-w-2xl mx-auto">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6">
            <WhatsAppIcon className="w-10 h-10 text-green-600" />
        </div>
        
        <h2 className="text-2xl font-bold mb-4 text-stone-900">Gestion via WhatsApp</h2>
        
        <p className="text-gray-600 mb-6 leading-relaxed">
          Le formulaire de demande de devis sur l'application client est configuré pour envoyer les détails 
          <strong> directement sur votre WhatsApp professionnel</strong>.
        </p>

        <div className="bg-stone-50 border border-stone-200 rounded-lg p-6 w-full text-left">
            <h3 className="font-bold text-stone-800 mb-2 border-b border-stone-200 pb-2">Informations reçues :</h3>
            <ul className="list-disc list-inside space-y-2 text-stone-600 text-sm">
                <li>Nom et Téléphone du client</li>
                <li>Type d'événement (Mariage, Baptême, etc.)</li>
                <li>Date et Lieu</li>
                <li>Nombre d'invités</li>
                <li>Exigences particulières</li>
            </ul>
        </div>

        <p className="text-xs text-stone-400 mt-6">
            Note : Une future mise à jour pourra intégrer l'archivage automatique ici si nécessaire.
        </p>
      </div>
    </div>
  );
};

export default AdminCateringPage;
