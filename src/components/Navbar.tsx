import React from 'react';
import { Link } from 'react-router-dom';
import { Home, ShoppingBag, Info, Mail } from 'lucide-react';

const Navbar = () => {
  return (
    <nav className="bg-white shadow-md">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center space-x-2">
            <ShoppingBag className="h-6 w-6 text-pink-600" />
            <span className="text-xl font-semibold text-gray-800">MS Hecho a Mano</span>
          </Link>
          <div className="flex space-x-6">
            <Link to="/" className="flex items-center text-gray-600 hover:text-pink-600">
              <Home className="h-5 w-5 mr-1" />
              <span>Inicio</span>
            </Link>
            <Link to="/products" className="flex items-center text-gray-600 hover:text-pink-600">
              <ShoppingBag className="h-5 w-5 mr-1" />
              <span>Productos</span>
            </Link>
            <Link to="/about" className="flex items-center text-gray-600 hover:text-pink-600">
              <Info className="h-5 w-5 mr-1" />
              <span>Nosotros</span>
            </Link>
            <Link to="/contact" className="flex items-center text-gray-600 hover:text-pink-600">
              <Mail className="h-5 w-5 mr-1" />
              <span>Contacto</span>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;