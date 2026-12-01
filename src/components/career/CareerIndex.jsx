import { useState } from 'react';
import CareerHero from './CareerHero';
import CareerValues from './CareerValues';
import CareerPerks from './CareerPerks';
import CareerJobListings from './CareerJobListings';
import CareerProcess from './CareerProcess';
import CareerApplicationForm from './CareerApplicationForm';
import CareerCTA from './CareerCTA';

const CareerIndex = () => {
  const [selectedJob, setSelectedJob] = useState(null);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectJobToApply = (job) => {
    setSelectedJob(job);
    scrollToSection('apply-form');
  };

  const handleGeneralApply = () => {
    setSelectedJob({ title: 'General Speculative Application' });
    scrollToSection('apply-form');
  };

  return (
    <main className="bg-[#0a0a0a] min-h-screen text-white selection:bg-green-500 selection:text-black">
      {/* 1. Hero Section */}
      <CareerHero 
        onExploreRoles={() => scrollToSection('open-roles')} 
        onPitchProfile={() => scrollToSection('apply-form')}
      />

      {/* 2. Culture & Engineering Ethos */}
      <CareerValues />

      {/* 3. Perks & Benefits Bento Grid */}
      <CareerPerks />

      {/* 4. Active Requisitions & Role Specs Modal */}
      <CareerJobListings onSelectJobToApply={handleSelectJobToApply} />

      {/* 5. Recruitment Journey & Candidate FAQs */}
      <CareerProcess />

      {/* 6. Direct Application Portal */}
      <CareerApplicationForm preselectedJob={selectedJob} />

      {/* 7. Speculative Pitch CTA */}
      <CareerCTA onGeneralApply={handleGeneralApply} />
    </main>
  );
};

export default CareerIndex;
