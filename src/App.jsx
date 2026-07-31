import React, { useState, useEffect } from 'react';
import { BrowserRouter } from 'react-router-dom';
import { ShopContextProvider } from './context/ShopContext';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import AppRoutes from './routes/AppRoutes';
import Toast from './components/UI/Toast';
import Preloader from './components/UI/Preloader';
import BottomNav from './components/BottomNav/BottomNav';
import './App.css';

function App() {
  const [appLoading, setAppLoading] = useState(true);

  useEffect(() => {
    // Simulate initial boutique data fetching and setup loading delay
    const timer = setTimeout(() => {
      setAppLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <ShopContextProvider>
      {appLoading && <Preloader />}
      <BrowserRouter>
        <div className="app-container">
          <Header />
          <main className="main-content">
            <AppRoutes />
          </main>
          <Toast />
          <BottomNav />
          <Footer />
        </div>
      </BrowserRouter>
    </ShopContextProvider>
  );
}

export default App;
