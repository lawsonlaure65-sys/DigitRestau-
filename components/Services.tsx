
import React from 'react';
import DeliveryIcon from './icons/DeliveryIcon';
import CateringIcon from './icons/CateringIcon';
import BoxIcon from './icons/BoxIcon';

interface ServiceCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ icon, title, description }) => (
  <div className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl hover:shadow-orange-100 transition-all duration-300 ease-in-out transform hover:-translate-y-2 flex flex-col items-center text-center border border-gray-100 group">
    <div className="bg-gradient-to-br from-orange-100 to-yellow-50 p-6 rounded-full mb-6 group-hover:from-orange-200 group-hover:to-yellow-100 transition-colors border border-orange-100">
      {icon}
    </div>
    {/* Titre Gris Foncé */}
    <h3 className="text-2xl font-bold font-serif text-stone-900 mb-3 group-hover:text-orange-600 transition-colors">{title}</h3>
    {/* Texte Gris Moyen */}
    <p className="text-stone-600 leading-relaxed text-base font-normal">{description}</p>
  </div>
);

const Services: React.FC = () => {
  return (
    <section id="services" className="py-24 bg-white relative">
      {/* Pattern de fond subtil */}
      <div className="absolute inset-0 opacity-[0.03]" style={{backgroundImage: 'radial-gradient(#292524 1px, transparent 1px)', backgroundSize: '40px 40px'}}></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          {/* Titre Principal Noir */}
          <h2 className="text-4xl md:text-5xl font-bold font-serif mb-6 text-stone-900">
            Nos Services <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-red-600">Exclusifs</span>
          </h2>
          <div className="w-20 h-1.5 bg-yellow-400 mx-auto rounded-full mb-6"></div>
          <p className="text-lg text-stone-600 max-w-2xl mx-auto">
            Plus qu'un restaurant, votre partenaire de bonheur au quotidien.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-10">
          <ServiceCard
            icon={<DeliveryIcon className="w-12 h-12 text-orange-600" />}
            title="Livraison Express"
            description="Vos plats préférés arrivent chauds en 45-60 min. Livraison fiable avec le sourire par Billo Express."
          />
          <ServiceCard
            icon={<CateringIcon className="w-12 h-12 text-orange-600" />}
            title="Traiteur Événementiel"
            description="Mariages, fêtes, anniversaires... Nous apportons la magie culinaire à vos plus beaux moments."
          />
          <ServiceCard
            icon={<BoxIcon className="w-12 h-12 text-orange-600" />}
            title="Boxs Savoureuses"
            description="Emportez le goût de la maison ! Nos sauces mijotées prêtes à déguster pour toute la famille."
          />
        </div>
      </div>
    </section>
  );
};

export default Services;
