import React from 'react';
import { Menu, X } from 'lucide-react';

export default function Navbar({ currentPage, setCurrentPage, mobileMenuOpen, setMobileMenuOpen }) {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50" style={{background: 'linear-gradient(135deg, #6B21A8 0%, #7C3AED 100%)'}}>
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden text-white"
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>

          <div className="hidden lg:flex items-center gap-6">
            <button 
              onClick={() => setCurrentPage('about')}
              className={`px-6 py-2 rounded-full font-medium transition ${
                currentPage === 'about' 
                  ? 'bg-yellow-400 text-black' 
                  : 'text-white hover:text-yellow-400'
              }`}
            >
              About me
            </button>
            <button 
              onClick={() => setCurrentPage('projects')}
              className={`px-6 py-2 rounded-full font-medium transition ${
                currentPage === 'projects' 
                  ? 'bg-yellow-400 text-black' 
                  : 'text-white hover:text-yellow-400'
              }`}
            >
              Projects
            </button>
            <button 
              onClick={() => setCurrentPage('experience')}
              className={`px-6 py-2 rounded-full font-medium transition ${
                currentPage === 'experience' 
                  ? 'bg-yellow-400 text-black' 
                  : 'text-white hover:text-yellow-400'
              }`}
            >
              Experience
            </button>
            <button 
              onClick={() => setCurrentPage('education')}
              className={`px-6 py-2 rounded-full font-medium transition ${
                currentPage === 'education' 
                  ? 'bg-yellow-400 text-black' 
                  : 'text-white hover:text-yellow-400'
              }`}
            >
              Education
            </button>
            <button 
              onClick={() => setCurrentPage('skills')}
              className={`px-6 py-2 rounded-full font-medium transition ${
                currentPage === 'skills' 
                  ? 'bg-yellow-400 text-black' 
                  : 'text-white hover:text-yellow-400'
              }`}
            >
              Skills
            </button>
            <button 
              onClick={() => setCurrentPage('contact')}
              className={`px-6 py-2 rounded-full font-medium transition ${
                currentPage === 'contact' 
                  ? 'bg-yellow-400 text-black' 
                  : 'text-white hover:text-yellow-400'
              }`}
            >
              Contact
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden mt-4 pb-4 flex flex-col gap-3">
            <button onClick={() => { setCurrentPage('about'); setMobileMenuOpen(false); }} className="text-white hover:text-yellow-400 transition text-left">About me</button>
            <button onClick={() => { setCurrentPage('projects'); setMobileMenuOpen(false); }} className="text-white hover:text-yellow-400 transition text-left">Projects</button>
            <button onClick={() => { setCurrentPage('experience'); setMobileMenuOpen(false); }} className="text-white hover:text-yellow-400 transition text-left">Experience</button>
            <button onClick={() => { setCurrentPage('education'); setMobileMenuOpen(false); }} className="text-white hover:text-yellow-400 transition text-left">Education</button>
            <button onClick={() => { setCurrentPage('skills'); setMobileMenuOpen(false); }} className="text-white hover:text-yellow-400 transition text-left">Skills</button>
            <button onClick={() => { setCurrentPage('contact'); setMobileMenuOpen(false); }} className="text-white hover:text-yellow-400 transition text-left">Contact</button>
          </div>
        )}
      </div>
    </nav>
  );
}