import React from 'react';
import { Home, Cloud, Info, LogIn } from 'lucide-react';
import '../style/NavBar.css';

const NavBar = ({ currentPage, setCurrentPage, onLogout }) => {
  const links = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'weather', label: 'Météo', icon: Cloud },
    { id: 'about', label: 'À propos', icon: Info },
    { id: 'auth', label: "S'authentifier", icon: LogIn }
  ];

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-links">
          {links.map(link => {
            const Icon = link.icon;
            return (
              <button
                key={link.id}
                onClick={() => {
                  if (link.id === 'auth') {
                    onLogout();
                  } else {
                    setCurrentPage(link.id);
                  }
                }}
                className={`nav-link ${currentPage === link.id ? 'active' : ''}`}
              >
                <Icon size={20} />
                <span>{link.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
};

export default NavBar;