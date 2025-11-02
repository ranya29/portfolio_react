import React from 'react';
import { Menu, X, Brain } from 'lucide-react';

export default function Navbar({ currentPage, setCurrentPage, mobileMenuOpen, setMobileMenuOpen }) {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-opacity-90 backdrop-blur-md" style={{background: 'rgba(10, 25, 47, 0.9)'}}>
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Brain className="w-8 h-8 text-blue-400" />
            <span className="text-xl font-bold text-white">RANYA</span>
          </div>

          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden text-white"
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>

          <div className="hidden lg:flex items-center gap-8">
            <button onClick={() => setCurrentPage('home')} className="text-gray-300 hover:text-white transition">HOME</button>
            <button onClick={() => setCurrentPage('home')} className="text-gray-300 hover:text-white transition">ABOUT ME</button>
            <button onClick={() => setCurrentPage('projects')} className="text-gray-300 hover:text-white transition">PROJECTS</button>
            <button onClick={() => setCurrentPage('contact')} className="text-gray-300 hover:text-white transition">CONTACT</button>
            <button 
              onClick={() => setCurrentPage('contact')}
              className="px-6 py-2 bg-blue-500 text-white rounded-full hover:bg-blue-600 transition"
            >
              Let's Talk
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden mt-4 pb-4 flex flex-col gap-3">
            <button onClick={() => { setCurrentPage('home'); setMobileMenuOpen(false); }} className="text-gray-300 hover:text-white transition text-left">HOME</button>
            <button onClick={() => { setCurrentPage('projects'); setMobileMenuOpen(false); }} className="text-gray-300 hover:text-white transition text-left">PROJECTS</button>
            <button onClick={() => { setCurrentPage('contact'); setMobileMenuOpen(false); }} className="text-gray-300 hover:text-white transition text-left">CONTACT</button>
          </div>
        )}
      </div>
    </nav>
  );
}