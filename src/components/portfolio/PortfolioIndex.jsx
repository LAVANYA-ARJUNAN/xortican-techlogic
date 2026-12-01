import React from 'react';
import PortfolioHero from './PortfolioHero';
import PortfolioGrid from './PortfolioGrid';
import PortfolioProcess from './PortfolioProcess';
import PortfolioImpact from './PortfolioImpact';
import PortfolioTestimonials from './PortfolioTestimonials';
import PortfolioCTA from './PortfolioCTA';

const PortfolioIndex = () => {
  return (
    <main>
      <PortfolioHero />
      <PortfolioGrid />
      <PortfolioProcess />
      <PortfolioImpact />
      <PortfolioTestimonials />
      <PortfolioCTA />
    </main>
  );
};

export default PortfolioIndex;
