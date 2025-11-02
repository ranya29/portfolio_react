import React from 'react';
import { Sun, Cloud, Search, MapPin } from 'lucide-react';

const Home = ({ onNavigateToWeather }) => {
  return (
    <div className="text-center animate-fadeIn">
      <div className="bg-gradient-to-br from-blue-500 to-purple-600 text-white rounded-2xl shadow-2xl p-12 mb-8">
        <Sun className="mx-auto mb-6 animate-pulse" size={100} />
        <h2 className="text-5xl font-bold mb-4">Bienvenue sur Météo App</h2>
        <p className="text-xl mb-8 opacity-90">
          Découvrez la météo en temps réel partout dans le monde
        </p>
        <button
          onClick={onNavigateToWeather}
          className="px-8 py-4 bg-white text-blue-600 rounded-lg font-bold text-lg hover:bg-blue-50 transition-all transform hover:scale-105 shadow-lg"
        >
          Consulter la météo
        </button>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition-all transform hover:-translate-y-1">
          <Cloud className="mx-auto mb-4 text-blue-500" size={50} />
          <h3 className="text-xl font-bold mb-2">Précis</h3>
          <p className="text-gray-600">Données météo actualisées en temps réel</p>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition-all transform hover:-translate-y-1">
          <Search className="mx-auto mb-4 text-purple-500" size={50} />
          <h3 className="text-xl font-bold mb-2">Facile</h3>
          <p className="text-gray-600">Recherchez n'importe quelle ville instantanément</p>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition-all transform hover:-translate-y-1">
          <MapPin className="mx-auto mb-4 text-green-500" size={50} />
          <h3 className="text-xl font-bold mb-2">Mondial</h3>
          <p className="text-gray-600">Accédez aux prévisions du monde entier</p>
        </div>
      </div>
    </div>
  );
};

export default Home;