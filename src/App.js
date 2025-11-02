import React, { useState } from 'react';
import Navbar from './components/Navbar';
import About from './pages/About';
import Projects from './pages/Projects';
import ProjectDetail from './pages/ProjectDetail';
import Experience from './pages/Experience';
import Education from './pages/Education';
import Skills from './pages/Skills';
import Contact from './pages/Contact';
import './App.css';

export default function App() {
  const [currentPage, setCurrentPage] = useState('about');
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
      
      {currentPage === 'about' && <About />}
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
      {currentPage === 'experience' && <Experience />}
      {currentPage === 'education' && <Education />}
      {currentPage === 'skills' && <Skills />}
      {currentPage === 'contact' && <Contact />}
    </div>
  );
}