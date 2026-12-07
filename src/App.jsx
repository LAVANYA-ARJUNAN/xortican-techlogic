import { BrowserRouter as Router } from 'react-router-dom';
import Navbar from './components/navbar/Navbar';
import Footer from './components/footer/Footer';
import AppRoutes from './routes/AppRoutes';
import ScrollToTop from './components/ScrollToTop';
import PageTitle from './components/PageTitle';

const App = () => {
  return (
    <Router>
      <PageTitle />
      <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-white text-[#667085] selection:bg-[#E6F5FB] selection:text-[#202B45]">
        <Navbar />
        <main className="flex-1">
          <AppRoutes />
        </main>
        <Footer />
      </div>
    </Router>
  );
};

export default App;
