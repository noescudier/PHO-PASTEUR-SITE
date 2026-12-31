import React, { useState } from 'react';
import { MenuCategoryId } from './data/menu';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { MenuSection } from './components/MenuSection';
import { ReviewsSection, StorySection } from './components/StoryAndReviews';
import { FooterSection } from './components/FooterSection';
import { LegalModal, ReservationModal } from './components/Modals';

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<MenuCategoryId>('all');
  const [reservationOpen, setReservationOpen] = useState(false);
  const [legalOpen, setLegalOpen] = useState(false);

  const scrollToMenuSection = () => {
    const menuEl = document.getElementById('la-carte');
    if (menuEl) {
      menuEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#080606] text-[#F4ECE1]">
      <Navbar
        onOpenReservation={() => setReservationOpen(true)}
        onOpenMenu={scrollToMenuSection}
      />

      <main>
        {/* 1. Page d'accueil (Hero) */}
        <HeroSection onExploreMenu={scrollToMenuSection} />
        {/* 2. Menu de Phó Pasteur */}
        <MenuSection
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
        />
        {/* 3. L'Esprit de la maison */}
        <StorySection />
        {/* 4. Les Avis clients */}
        <ReviewsSection />
      </main>

      {/* 5. Infos pratiques & accès / Footer */}
      <FooterSection
        onOpenReservation={() => setReservationOpen(true)}
        onOpenLegal={() => setLegalOpen(true)}
      />

      <ReservationModal
        open={reservationOpen}
        onClose={() => setReservationOpen(false)}
      />
      <LegalModal open={legalOpen} onClose={() => setLegalOpen(false)} />
    </div>
  );
}
