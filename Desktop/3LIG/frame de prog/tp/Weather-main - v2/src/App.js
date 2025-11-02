import React, { useState } from 'react';
import NavBar from './components/NavBar';
import Home from './pages/Home';
import Weather from './pages/Weather';
import About from './pages/About';
import Auth from './pages/Auth';
import './App.css';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);
  const [currentPage, setCurrentPage] = useState('home');

  const handleLogin = (userData) => {
    setUser(userData);
    setIsAuthenticated(true);
    setCurrentPage('home');
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUser(null);
    setCurrentPage('home');
  };

  if (!isAuthenticated) {
    return <Auth onLogin={handleLogin} />;
  }

  return (
    <div className="App">
      <NavBar 
        currentPage={currentPage} 
        setCurrentPage={setCurrentPage}
        onLogout={handleLogout}
      />
      
      <main>
        {currentPage === 'home' && <Home onNavigateToWeather={() => setCurrentPage('weather')} />}
        {currentPage === 'weather' && <Weather />}
        {currentPage === 'about' && <About />}
      </main>

      <footer className="footer">
        <p>© 2025 Météo App - Tous droits réservés</p>
      </footer>
    </div>
  );
}

export default App;