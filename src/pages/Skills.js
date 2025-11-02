import React from 'react';
import { portfolioData } from '../data/portfolioData';
import Footer from '../components/Footer';

export default function Skills() {
  return (
    <div className="min-h-screen bg-black text-white">
      <div className="pt-32 pb-12">
        <div className="max-w-5xl mx-auto px-6">
          <h1 className="text-5xl font-bold mb-12 text-center" style={{color: '#C084FC'}}>Skills</h1>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-indigo-900 to-purple-900 rounded-3xl p-8 border border-purple-600">
              <h2 className="text-2xl font-bold mb-6 text-yellow-400">Programming Languages</h2>
              <div className="flex flex-wrap gap-3">
                {portfolioData.skills.languages.map((skill, idx) => (
                  <span key={idx} className="px-4 py-2 bg-purple-700 rounded-full">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-br from-indigo-900 to-purple-900 rounded-3xl p-8 border border-purple-600">
              <h2 className="text-2xl font-bold mb-6 text-yellow-400">Tools & Frameworks</h2>
              <div className="flex flex-wrap gap-3">
                {portfolioData.skills.tools.map((skill, idx) => (
                  <span key={idx} className="px-4 py-2 bg-purple-700 rounded-full">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-br from-indigo-900 to-purple-900 rounded-3xl p-8 border border-purple-600">
              <h2 className="text-2xl font-bold mb-6 text-yellow-400">Databases & BI</h2>
              <div className="flex flex-wrap gap-3">
                {portfolioData.skills.databases.map((skill, idx) => (
                  <span key={idx} className="px-4 py-2 bg-purple-700 rounded-full">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-br from-indigo-900 to-purple-900 rounded-3xl p-8 border border-purple-600">
              <h2 className="text-2xl font-bold mb-6 text-yellow-400">Other Skills</h2>
              <div className="flex flex-wrap gap-3">
                {portfolioData.skills.other.map((skill, idx) => (
                  <span key={idx} className="px-4 py-2 bg-purple-700 rounded-full">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-12 bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl p-8 border border-purple-600">
            <h2 className="text-2xl font-bold mb-6 text-center text-yellow-400">Languages</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {portfolioData.languages.map((lang, idx) => (
                <div key={idx} className="text-center">
                  <h3 className="text-xl font-bold mb-2">{lang.name}</h3>
                  <p className="text-gray-400">{lang.level}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}