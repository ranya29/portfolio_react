import React from 'react';
import { portfolioData } from '../data/portfolioData';
import Footer from '../components/Footer';

export default function Projects({ setCurrentPage, setSelectedProject }) {
  return (
    <div className="min-h-screen bg-black text-white">
      <div className="pt-32 pb-12">
        <div className="max-w-7xl mx-auto px-6">
          <h1 className="text-5xl font-bold mb-6 text-center" style={{color: '#C084FC'}}>Projects</h1>
          <p className="text-center text-gray-300 max-w-3xl mx-auto mb-12">
            I have worked on several interesting projects that demonstrate my skills and experience. 
            Here you can find a selection of my key projects.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {portfolioData.projects.map((project) => (
              <div 
                key={project.id}
                onClick={() => {
                  setSelectedProject(project);
                  setCurrentPage('project-detail');
                }}
                className="group cursor-pointer"
              >
                <div className="bg-gradient-to-br from-indigo-900 to-purple-900 rounded-3xl overflow-hidden border border-purple-600 hover:border-yellow-400 transition-all transform hover:-translate-y-2">
                  {/* ✅ MODIFIÉ : Image réelle au lieu de l'emoji */}
                  <div className="aspect-video bg-gray-800 overflow-hidden">
                    <img 
                      src={project.image} 
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold mb-2 text-white group-hover:text-yellow-400 transition">
                      {project.title}
                    </h3>
                    <p className="text-gray-300 text-sm mb-4">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.slice(0, 3).map((tech, idx) => (
                        <span key={idx} className="text-xs bg-purple-700 px-3 py-1 rounded-full">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}