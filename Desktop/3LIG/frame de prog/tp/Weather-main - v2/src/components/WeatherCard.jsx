import React, { useState, useEffect } from 'react';
import { Sun, Cloud, CloudRain } from 'lucide-react';
import '../style/Weather.css';

const Weather = () => {
  const [currentDate, setCurrentDate] = useState('');

  useEffect(() => {
    const updateDate = () => {
      const now = new Date();
      const options = { day: 'numeric', month: 'short', year: 'numeric' };
      setCurrentDate(now.toLocaleDateString('fr-FR', options));
    };
    updateDate();
  }, []);

  // Données des villes
  const cities = [
    {
      id: 1,
      name: 'Tunis',
      temp: 23,
      condition: 'sunny',
      description: 'Clair'
    },
    {
      id: 2,
      name: 'Nabeul',
      temp: 20,
      condition: 'rainy',
      description: 'Pluie'
    },
    {
      id: 3,
      name: 'Sousse',
      temp: 22,
      condition: 'cloudy',
      description: 'Nuageux'
    },
    {
      id: 4,
      name: 'Sfax',
      temp: 25,
      condition: 'sunny',
      description: 'Clair'
    }
  ];

  const getWeatherIcon = (condition) => {
    switch(condition) {
      case 'sunny':
        return <Sun size={60} color="#FFD700" />;
      case 'cloudy':
        return <Cloud size={60} color="#B0C4DE" />;
      case 'rainy':
        return <CloudRain size={60} color="#4682B4" />;
      default:
        return <Sun size={60} color="#FFD700" />;
    }
  };

  return (
    <div className="weather-page">
      <div className="weather-header-banner">
        <div className="weather-header-content">
          <div className="weather-logo">
            <Sun size={40} color="white" />
            <Cloud size={35} color="white" className="cloud-icon" />
          </div>
          <h1 className="weather-title">My Weather App</h1>
          <p className="weather-date">{currentDate}</p>
        </div>
      </div>

      <div className="weather-content">
        <div className="weather-input-section">
          <input 
            type="text" 
            placeholder="Entrez une ville" 
            className="weather-input"
          />
          <button className="weather-ok-btn">OK</button>
        </div>

        <div className="cities-list">
          {cities.map(city => (
            <div key={city.id} className="city-card">
              <div className="city-info">
                <h2 className="city-name">{city.name}</h2>
                <p className="city-temp">{city.temp}°C</p>
              </div>
              <div className="city-weather">
                {getWeatherIcon(city.condition)}
                <p className="city-description">{city.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Weather;