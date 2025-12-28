import React from 'react';
import {  Routes, Route } from 'react-router-dom';
import Products from './pages/Products';
import Cart from './pages/Cart';



const AppRoutes = () => {
  return (
    
      <Routes>
        <Route path="/" element={<Products />} />  
        <Route path="/cart" element={<Cart />} />  
      </Routes>
   
  );
}

export default AppRoutes;
