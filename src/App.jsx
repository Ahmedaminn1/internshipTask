import React, { useState, useCallback } from 'react';
import Navbar from './components/Navbar';
import Home from './pages/Home';

export default function App() {
  const [productCount, setProductCount] = useState(0);

  // Memoize callback to prevent re-creation on every render
  const handleProductsLoaded = useCallback((count) => {
    setProductCount(count);
  }, []);

  return (
    <>
      <Navbar productCount={productCount} />
      
      <Home onProductsLoaded={handleProductsLoaded} />
      
      <footer className="app-footer" id="app-footer">
        <p>&copy; {new Date().getFullYear()} AuraMarket Inc. All rights reserved. Designed for excellence.</p>
      </footer>
    </>
  );
}
