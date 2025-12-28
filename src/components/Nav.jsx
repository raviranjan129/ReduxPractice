import { ShoppingCartIcon } from 'lucide-react';
import React from 'react';
import { useNavigate } from 'react-router-dom';

const Nav = () => {
  const navigate = useNavigate();

  const goToCart = () => {
    navigate('/cart'); 
  };

  return (
    <div className='h-15 flex justify-between items-center bg-gray-500 text-white'>
      <div>
        <p className='ml-6 text-lg font-bold'>Online Shopping</p>
      </div>

      <div>
        <button 
          onClick={goToCart} 
          className='flex items-center gap-2 mr-5 hover:text-gray-300'
        >
          Cart <ShoppingCartIcon />
        </button>
      </div>
    </div>
  );
}

export default Nav;
