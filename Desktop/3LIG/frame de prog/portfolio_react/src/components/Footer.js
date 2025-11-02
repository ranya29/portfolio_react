import React from 'react';
import { Mail, Linkedin } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Footer() {
  return (
    <footer className="py-8 border-t border-gray-800 mt-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-gray-400">
            © 2025 Ranya Mathlouthi. All rights reserved.
          </div>
          <div className="flex gap-4">
            <a href={portfolioData.linkedin} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-purple-600 flex items-center justify-center hover:bg-purple-700 transition">
              <Linkedin className="w-5 h-5 text-white" />
            </a>
            <a href={`mailto:${portfolioData.email}`} className="w-10 h-10 rounded-full bg-purple-600 flex items-center justify-center hover:bg-purple-700 transition">
              <Mail className="w-5 h-5 text-white" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}