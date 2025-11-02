import React, { useState, useEffect } from 'react';
import '../style/Header.css';

const Header = () => {
  const [currentDate, setCurrentDate] = useState('');
  const [currentTime, setCurrentTime] = useState('');

  useEffect(() => {
    const updateDateTime = () => {
      const now = new Date();
      const dateOptions = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
      setCurrentDate(now.toLocaleDateString('fr-FR', dateOptions));
      setCurrentTime(now.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    };

    updateDateTime();
    const interval = setInterval(updateDateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="header">
      <div className="header-container">
        <h1 className="header-title">☀️ Météo App</h1>
        <div className="header-datetime">
          <span>{currentDate}</span>
          <span className="separator">•</span>
          <span className="time">{currentTime}</span>
        </div>
      </div>
    </header>
  );
};

export default Header;