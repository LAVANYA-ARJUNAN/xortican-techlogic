import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import Navbar from './components/navbar/Navbar';
import Footer from './components/footer/Footer';
import AppRoutes from './routes/AppRoutes'; 
import ScrollToTop from './components/ScrollToTop';

const App = () => {
  return (
    <Router>
      <ScrollToTop/>
      <div className="">
        <Navbar />
        <main className="">
          <AppRoutes />
        </main>
        <Footer />
      </div>
    </Router>
  );
};

export default App;