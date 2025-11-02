import React from 'react';
import { Mail, Linkedin } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import Footer from '../components/Footer';

export default function Contact() {
  return (
    <div className="min-h-screen bg-black text-white">
      <div className="pt-32 pb-12">
        <div className="max-w-4xl mx-auto px-6">
          <h1 className="text-5xl font-bold mb-12 text-center" style={{color: '#C084FC'}}>Contact</h1>

          <div className="bg-gradient-to-br from-indigo-900 to-purple-900 rounded-3xl p-8 border border-purple-600">
            <h2 className="text-2xl font-bold mb-6 text-center">Get in Touch</h2>
            
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-yellow-400 flex items-center justify-center">
                  <Mail className="w-6 h-6 text-black" />
                </div>
                <div>
                  <h3 className="font-bold">Email</h3>
                  <a href={`mailto:${portfolioData.email}`} className="text-purple-300 hover:text-yellow-400 transition">
                    {portfolioData.email}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-yellow-400 flex items-center justify-center">
                  <Linkedin className="w-6 h-6 text-black" />
                </div>
                <div>
                  <h3 className="font-bold">LinkedIn</h3>
                  <a href={portfolioData.linkedin} target="_blank" rel="noopener noreferrer" className="text-purple-300 hover:text-yellow-400 transition">
                    View Profile
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-yellow-400 flex items-center justify-center text-2xl text-black">
                  📍
                </div>
                <div>
                  <h3 className="font-bold">Location</h3>
                  <p className="text-gray-300">{portfolioData.location}</p>
                </div>
              </div>
            </div>

            <div className="mt-8 p-6 bg-gray-800 rounded-2xl">
              <p className="text-center text-gray-300">
                📩 Looking for internship opportunities (PFE) in Business Intelligence, Data Analysis, and Full Stack Development.
              </p>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}