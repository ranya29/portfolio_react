import React, { useState } from 'react';
import { Search } from 'lucide-react';
import '../style/Search.css';

const SearchBar = ({ onSearch }) => {
  const [city, setCity] = useState('');

  const handleSearch = () => {
    if (city.trim()) {
      onSearch(city);
      setCity('');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <div className="search-container">
      <div className="search-wrapper">
        <div className="search-input-wrapper">
          <Search className="search-icon" size={20} />
          <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Rechercher une ville..."
            className="search-input"
          />
        </div>
        <button onClick={handleSearch} className="search-btn">
          Rechercher
        </button>
      </div>
    </div>
  );
};

export default SearchBar;