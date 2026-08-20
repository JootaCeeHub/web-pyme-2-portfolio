import React from 'react';
import { Heart, Star, Award } from 'lucide-react';

const About = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Sobre MS Hecho a Mano</h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Creamos productos artesanales únicos con amor y dedicación, manteniendo vivas las tradiciones
          y técnicas artesanales.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
        <div className="text-center p-6 bg-white rounded-lg shadow-md">
          <Heart className="w-12 h-12 text-pink-600 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-900 mb-2">Hecho con Amor</h3>
          <p className="text-gray-600">
            Cada pieza es creada con dedicación y atención al detalle, asegurando la más alta calidad.
          </p>
        </div>

        <div className="text-center p-6 bg-white rounded-lg shadow-md">
          <Star className="w-12 h-12 text-pink-600 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-900 mb-2">Diseños Únicos</h3>
          <p className="text-gray-600">
            Creamos piezas exclusivas que reflejan la belleza de la artesanía tradicional.
          </p>
        </div>

        <div className="text-center p-6 bg-white rounded-lg shadow-md">
          <Award className="w-12 h-12 text-pink-600 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-900 mb-2">Calidad Garantizada</h3>
          <p className="text-gray-600">
            Utilizamos los mejores materiales para garantizar la durabilidad de nuestros productos.
          </p>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Nuestra Historia</h2>
        <p className="text-gray-600 mb-4">
          MS Hecho a Mano nació de la pasión por la artesanía y el deseo de crear productos únicos
          que combinen la tradición con el diseño contemporáneo. Desde nuestros inicios, nos hemos
          dedicado a perfeccionar nuestras técnicas y a seleccionar los mejores materiales para
          ofrecer productos de la más alta calidad.
        </p>
        <p className="text-gray-600">
          Cada pieza que creamos cuenta una historia y lleva consigo el amor y la dedicación que
          ponemos en nuestro trabajo. Nos enorgullece poder compartir nuestra pasión por la artesanía
          con nuestros clientes y seguir creando productos que traen belleza y alegría a sus vidas.
        </p>
      </div>
    </div>
  );
}

export default About;