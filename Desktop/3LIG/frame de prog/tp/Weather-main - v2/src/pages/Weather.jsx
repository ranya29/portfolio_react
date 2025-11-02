import React, { useState, useEffect } from 'react';
import { Sun, Cloud, CloudRain, X } from 'lucide-react';
import '../style/Weather.css';

const Weather = () => {
  const [currentDate, setCurrentDate] = useState('');
  const [searchCity, setSearchCity] = useState('');
  const [cities, setCities] = useState([
    { id: 1, name: 'Tunis', temp: 23, condition: 'sunny', description: 'Clair' },
    { id: 2, name: 'Nabeul', temp: 20, condition: 'rainy', description: 'Pluie' },
    { id: 3, name: 'Sousse', temp: 22, condition: 'cloudy', description: 'Nuageux' },
    { id: 4, name: 'Sfax', temp: 25, condition: 'sunny', description: 'Clair' }
  ]);

  useEffect(() => {
    const updateDate = () => {
      const now = new Date();
      const options = { day: 'numeric', month: 'short', year: 'numeric' };
      setCurrentDate(now.toLocaleDateString('fr-FR', options));
    };
    updateDate();
  }, []);

  const handleSearch = () => {
    if (searchCity.trim() === '') {
      alert('Veuillez entrer un nom de ville');
      return;
    }

    // Vérifier si la ville existe déjà
    const cityExists = cities.find(
      city => city.name.toLowerCase() === searchCity.toLowerCase()
    );

    if (cityExists) {
      alert('Cette ville est déjà dans la liste');
      return;
    }

    // Générer des données aléatoires pour la nouvelle ville
    const conditions = ['sunny', 'cloudy', 'rainy'];
    const descriptions = ['Clair', 'Nuageux', 'Pluie'];
    const randomIndex = Math.floor(Math.random() * 3);

    const newCity = {
      id: Date.now(),
      name: searchCity,
      temp: Math.floor(Math.random() * 15) + 15, // Température entre 15 et 30
      condition: conditions[randomIndex],
      description: descriptions[randomIndex]
    };

    setCities([...cities, newCity]);
    setSearchCity('');
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const removeCity = (cityId) => {
    setCities(cities.filter(city => city.id !== cityId));
  };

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
            value={searchCity}
            onChange={(e) => setSearchCity(e.target.value)}
            onKeyPress={handleKeyPress}
          />
          <button className="weather-ok-btn" onClick={handleSearch}>
            OK
          </button>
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
              <button 
                className="remove-city-btn" 
                onClick={() => removeCity(city.id)}
                title="Supprimer cette ville"
              >
                <X size={20} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Weather;