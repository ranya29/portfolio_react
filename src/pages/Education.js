import React from 'react';
import { GraduationCap, Award } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import Footer from '../components/Footer';

export default function Education() {
  return (
    <div className="min-h-screen bg-black text-white">
      <div className="pt-32 pb-12">
        <div className="max-w-4xl mx-auto px-6">
          <h1 className="text-5xl font-bold mb-12 text-center" style={{color: '#C084FC'}}>Education</h1>

          <div className="space-y-6">
            {portfolioData.education.map((edu, idx) => (
              <div key={idx} className="bg-gradient-to-br from-indigo-900 to-purple-900 rounded-3xl p-8 border border-purple-600">
                <div className="flex items-start gap-4">
                  <GraduationCap className="w-12 h-12 text-yellow-400 flex-shrink-0" />
                  <div className="flex-1">
                    <h2 className="text-2xl font-bold mb-2">{edu.degree}</h2>
                    <h3 className="text-xl text-purple-300 mb-2">{edu.school}</h3>
                    <div className="flex items-center gap-4">
                      <p className="text-gray-400">{edu.period}</p>
                      <span className="px-3 py-1 bg-yellow-400 text-black rounded-full text-sm font-medium">
                        {edu.status}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12">
            <h2 className="text-3xl font-bold mb-6 text-center text-purple-300">Awards & Certifications</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {portfolioData.awards.map((award, idx) => (
                <div key={idx} className="bg-gradient-to-br from-indigo-900 to-purple-900 rounded-2xl p-6 border border-purple-600">
                  <Award className="w-8 h-8 text-yellow-400 mb-3" />
                  <h3 className="font-bold mb-1">{award.title}</h3>
                  <p className="text-sm text-gray-400">{award.org} - {award.date}</p>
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