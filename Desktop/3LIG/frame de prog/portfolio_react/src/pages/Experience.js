import React from 'react';
import { Briefcase } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import Footer from '../components/Footer';

export default function Experience() {
  return (
    <div className="min-h-screen bg-black text-white">
      <div className="pt-32 pb-12">
        <div className="max-w-4xl mx-auto px-6">
          <h1 className="text-5xl font-bold mb-12 text-center" style={{color: '#C084FC'}}>Experience</h1>

          <div className="bg-gradient-to-br from-indigo-900 to-purple-900 rounded-3xl p-8 border border-purple-600">
            <div className="flex items-start gap-4 mb-4">
              <Briefcase className="w-12 h-12 text-yellow-400 flex-shrink-0" />
              <div className="flex-1">
                <h2 className="text-2xl font-bold mb-2">{portfolioData.experience.role}</h2>
                <h3 className="text-xl text-purple-300 mb-2">{portfolioData.experience.company}</h3>
                <p className="text-gray-400 mb-4">
                  {portfolioData.experience.period} | {portfolioData.experience.location}
                </p>
                
                <ul className="space-y-2">
                  {portfolioData.experience.tasks.map((task, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-yellow-400">•</span>
                      <span className="text-gray-300">{task}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}