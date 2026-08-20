import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ShoppingBag, Heart, Share2 } from 'lucide-react';

const products = {
  1: {
    id: 1,
    name: "Bolso Artesanal",
    category: "Bolsos",
    price: "$45.000",
    description: "Hermoso bolso artesanal hecho a mano con materiales de alta calidad. Perfecto para uso diario y ocasiones especiales.",
    image: "https://images.unsplash.com/photo-1594223274512-ad4803739b7c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
  },
  // Add more products as needed
};

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products[Number(id)];

  if (!product) {
    return <div>Producto no encontrado</div>;
  }

  const handleContact = () => {
    navigate('/contact', { 
      state: { 
        product: product,
        subject: `Consulta sobre ${product.name}`,
        message: `Me interesa obtener más información sobre ${product.name} (ID: ${product.id})`
      } 
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="relative">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-[500px] object-cover rounded-lg"
          />
        </div>
        
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">{product.name}</h1>
            <p className="text-lg text-gray-500">{product.category}</p>
          </div>
          
          <p className="text-2xl font-semibold text-pink-600">{product.price}</p>
          
          <div className="prose prose-sm text-gray-700">
            <p>{product.description}</p>
          </div>
          
          <div className="flex space-x-4">
            <button
              onClick={handleContact}
              className="flex-1 bg-pink-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-pink-700 transition-colors duration-200 flex items-center justify-center space-x-2"
            >
              <ShoppingBag className="h-5 w-5" />
              <span>Consultar Producto</span>
            </button>
            
            <button className="p-3 rounded-lg border border-gray-300 hover:border-pink-600 transition-colors duration-200">
              <Heart className="h-5 w-5 text-gray-600 hover:text-pink-600" />
            </button>
            
            <button className="p-3 rounded-lg border border-gray-300 hover:border-pink-600 transition-colors duration-200">
              <Share2 className="h-5 w-5 text-gray-600 hover:text-pink-600" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;