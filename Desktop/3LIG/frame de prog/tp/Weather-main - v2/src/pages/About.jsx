import React from 'react';
import { Cloud, Sun, Wind, Droplets } from 'lucide-react';

const About = () => {
  return (
    <div className="max-w-4xl mx-auto animate-fadeIn">
      <div className="bg-white rounded-lg shadow-md p-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-6">À propos de Météo App</h2>
        
        <div className="space-y-6 text-gray-700">
          <section>
            <h3 className="text-xl font-semibold mb-3 text-blue-600 flex items-center gap-2">
              <Cloud size={24} />
              Notre Mission
            </h3>
            <p className="leading-relaxed">
              Météo App vous permet de consulter facilement les prévisions météorologiques en temps réel 
              pour n'importe quelle ville dans le monde. Notre interface moderne et intuitive vous offre 
              toutes les informations essentielles en un coup d'œil.
            </p>
          </section>

          <section>
            <h3 className="text-xl font-semibold mb-3 text-blue-600 flex items-center gap-2">
              <Sun size={24} />
              Fonctionnalités
            </h3>
            <ul className="space-y-2 ml-6">
              <li className="flex items-start gap-2">
                <span className="text-blue-600 mt-1">✓</span>
                <span>Recherche de météo par ville</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 mt-1">✓</span>
                <span>Informations détaillées : température, vent, humidité, pression</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 mt-1">✓</span>
                <span>Interface responsive et moderne</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 mt-1">✓</span>
                <span>Mise à jour en temps réel de l'heure et de la date</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 mt-1">✓</span>
                <span>Design élégant avec dégradés et animations</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 mt-1">✓</span>
                <span>Système d'authentification sécurisé</span>
              </li>
            </ul>
          </section>

          <section>
            <h3 className="text-xl font-semibold mb-3 text-blue-600 flex items-center gap-2">
              <Wind size={24} />
              Technologies Utilisées
            </h3>
            <div className="flex flex-wrap gap-3">
              {['React', 'Tailwind CSS', 'Lucide Icons', 'JavaScript ES6+', 'React Hooks'].map(tech => (
                <span key={tech} className="px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                  {tech}
                </span>
              ))}
            </div>
          </section>

          <section>
            <h3 className="text-xl font-semibold mb-3 text-blue-600 flex items-center gap-2">
              <Droplets size={24} />
              Contact
            </h3>
            <p className="leading-relaxed">
              Pour toute question ou suggestion, n'hésitez pas à nous contacter à : 
              <a href="mailto:contact@meteoapp.com" className="text-blue-600 font-medium hover:underline ml-1">
                contact@meteoapp.com
              </a>
            </p>
          </section>

          <div className="mt-8 p-4 bg-blue-50 rounded-lg border border-blue-200">
            <p className="text-sm text-gray-600">
              <strong>Note :</strong> Les données météo affichées sont simulées à des fins de démonstration. 
              Pour une application en production, intégrez une API météo réelle comme OpenWeatherMap.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;