import React from 'react';
import { Award, Briefcase, GraduationCap } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import Footer from '../components/Footer';
import p1 from '../assets/p1.jpg'; // Import de la photo locale

export default function About() {
  return (
    <div className="min-h-screen bg-black text-white">
      <div className="pt-32 pb-12">
        <div className="max-w-6xl mx-auto px-6">
          <div className="bg-gradient-to-br from-indigo-900 to-purple-900 rounded-3xl p-12 border border-purple-600">
            <h1 className="text-5xl font-bold mb-12" style={{color: '#C9A7E8'}}>About me</h1>
            
            <div className="grid lg:grid-cols-2 gap-12">
              <div className="flex justify-center lg:justify-start">
                <div className="w-72 h-96 bg-gray-900 rounded-3xl overflow-hidden border-4 border-gray-800 relative">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <img 
                      src={p1} alt="My profile photo" 
                      className="object-cover w-full h-full rounded-3xl" 
                    />
                  </div>
                </div>
              </div>
              
              <div className="flex flex-col justify-center">
                <h2 className="text-3xl font-bold mb-4">Hi!</h2>
                <p className="text-xl mb-4">
                  My name is <span className="font-bold text-white">{portfolioData.name}</span>.
                </p>
                <p className="text-gray-200 mb-6 text-lg">
                  I am a Business Intelligence student at the Higher Institute of Management of Bizerte, Tunisia.
                </p>
                
                <div className="mb-6">
                  <h3 className="font-bold mb-3 text-purple-300 text-xl">Résumé:</h3>
                  <p className="text-gray-200 leading-relaxed">
                    {portfolioData.description}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 grid md:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-indigo-900 to-purple-900 rounded-2xl p-6 border border-purple-600 text-center">
              <Award className="w-12 h-12 text-yellow-400 mx-auto mb-3" />
              <h3 className="text-3xl font-bold text-purple-300 mb-2">2+</h3>
              <p className="text-gray-300">Awards</p>
            </div>
            <div className="bg-gradient-to-br from-indigo-900 to-purple-900 rounded-2xl p-6 border border-purple-600 text-center">
              <Briefcase className="w-12 h-12 text-yellow-400 mx-auto mb-3" />
              <h3 className="text-3xl font-bold text-purple-300 mb-2">5+</h3>
              <p className="text-gray-300">Projects</p>
            </div>
            <div className="bg-gradient-to-br from-indigo-900 to-purple-900 rounded-2xl p-6 border border-purple-600 text-center">
              <GraduationCap className="w-12 h-12 text-yellow-400 mx-auto mb-3" />
              <h3 className="text-3xl font-bold text-purple-300 mb-2">3rd Year</h3>
              <p className="text-gray-300">Student</p>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
