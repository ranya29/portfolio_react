

import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Projects from './pages/Projects';
import ProjectDetail from './pages/ProjectDetail';
import Contact from './pages/Contact';
import './App.css';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedProject, setSelectedProject] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="App">
      <Navbar 
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
      />
      
      {currentPage === 'home' && (
        <Home 
          setCurrentPage={setCurrentPage}
          setSelectedProject={setSelectedProject}
        />
      )}
      
      {currentPage === 'projects' && (
        <Projects 
          setCurrentPage={setCurrentPage}
          setSelectedProject={setSelectedProject}
        />
      )}
      
      {currentPage === 'project-detail' && (
        <ProjectDetail 
          project={selectedProject}
          setCurrentPage={setCurrentPage}
        />
      )}
      
      {currentPage === 'contact' && (
        <Contact />
      )}
    </div>
  );
}