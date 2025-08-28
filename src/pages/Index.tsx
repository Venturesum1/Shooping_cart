
import React from 'react';
import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import PropertyCategories from '@/components/PropertyCategories';
import VillasSection from '@/components/VillasSection';
import ApartmentsSection from '@/components/ApartmentsSection';
import HousesSection from '@/components/HousesSection';
import CommercialSection from '@/components/CommercialSection';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <PropertyCategories />
        <VillasSection />  
        <ApartmentsSection />
        <HousesSection />
        <CommercialSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
