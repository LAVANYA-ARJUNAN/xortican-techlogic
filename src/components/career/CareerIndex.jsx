import { useState } from 'react';
import CareerHero from './CareerHero';
import CareerValues from './CareerValues';
import CareerPerks from './CareerPerks';
import CareerJobListings from './CareerJobListings';
import CareerProcess from './CareerProcess';
import CareerApplicationForm from './CareerApplicationForm';
import CareerCTA from './CareerCTA';

const CareerIndex = () => {
  const [selectedPosition, setSelectedPosition] = useState('');

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectJobToApply = (job) => {
    setSelectedPosition(job.title || '');
    scrollToSection('apply-form');
  };

  const handleGeneralApply = () => {
    setSelectedPosition('General Speculative Application');
    scrollToSection('apply-form');
  };

  return (
    <main className="bg-white min-h-screen text-[#667085]">
      <CareerHero
        onExploreRoles={() => scrollToSection('open-roles')}
        onPitchProfile={() => scrollToSection('apply-form')}
      />
      <CareerValues />
      <CareerPerks />
      <CareerJobListings onSelectJobToApply={handleSelectJobToApply} />
      <CareerProcess />
      <CareerApplicationForm
        selectedPosition={selectedPosition}
        onPositionChange={setSelectedPosition}
      />
      <CareerCTA onGeneralApply={handleGeneralApply} />
    </main>
  );
};

export default CareerIndex;
