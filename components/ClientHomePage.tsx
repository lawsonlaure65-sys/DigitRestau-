
import React, { useState, useEffect } from 'react';
import { Page } from '../App';
import Hero from './Hero';
import About from './About';
import Services from './Services';
import MenuHighlight from './MenuHighlight';
import Testimonials from './Testimonials';
import LoyaltyProgram from './LoyaltyProgram';
import Contact from './Contact';
import Footer from './Footer';
import MarketingModal from './MarketingModal';
import { Dish } from './data';

interface ClientHomePageProps {
  setPage: (page: Page) => void;
  dishes?: Dish[]; 
}

const ClientHomePage: React.FC<ClientHomePageProps> = ({ setPage, dishes = [] }) => {
  const [showPromo, setShowPromo] = useState(false);

  useEffect(() => {
      // Afficher la promo après 4 secondes pour ne pas agresser immédiatement
      const timer = setTimeout(() => {
          // On vérifie si l'utilisateur a déjà fermé la promo dans cette session (optionnel, ici on l'affiche pour la démo)
          const hasSeenPromo = sessionStorage.getItem('digitrestau_promo_seen');
          if (!hasSeenPromo) {
              setShowPromo(true);
              sessionStorage.setItem('digitrestau_promo_seen', 'true');
          }
      }, 4000);
      return () => clearTimeout(timer);
  }, []);

  return (
    <div className="flex flex-col min-h-screen">
      <Hero setPage={setPage} />
      <About />
      <Services />
      <MenuHighlight setPage={setPage} dishes={dishes} />
      <Testimonials />
      <LoyaltyProgram />
      <Contact />
      <Footer />
      {showPromo && <MarketingModal onClose={() => setShowPromo(false)} />}
    </div>
  );
};

export default ClientHomePage;
