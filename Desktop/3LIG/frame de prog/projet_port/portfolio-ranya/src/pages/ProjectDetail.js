import React from 'react';
import { ChevronRight } from 'lucide-react';
import Footer from '../components/Footer';

export default function ProjectDetail({ project, setCurrentPage }) {
  if (!project) return null;

  return (
    <div className="min-h-screen text-white" style={{background: 'linear-gradient(135deg, #0a192f 0%, #112240 100%)'}}>
      <div className="pt-32 pb-12">
        <div className="max-w-5xl mx-auto px-6">
          <button 
            onClick={() => setCurrentPage('projects')}
            className="flex items-center gap-2 text-gray-400 hover:text-white transition mb-8"
          >
            <ChevronRight className="w-5 h-5 rotate-180" />
            Back to Projects
          </button>

          <div className="mb-8">
            <span className="text-blue-400 text-sm tracking-widest">{project.category}</span>
            <h1 className="text-5xl font-bold mt-4 mb-6">{project.title}</h1>
            <p className="text-gray-400 text-lg">{project.description}</p>
          </div>

          <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl overflow-hidden border border-gray-700 mb-12">
            <div className="aspect-video bg-gray-700 flex items-center justify-center text-9xl">
              🖥️
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="bg-gray-800 bg-opacity-50 backdrop-blur-lg rounded-xl p-6 border border-gray-700">
              <h3 className="text-xl font-bold mb-4">Technologies Used</h3>
              <div className="flex flex-wrap gap-3">
                {project.technologies.map((tech, idx) => (
                  <span key={idx} className="bg-blue-500 bg-opacity-20 text-blue-400 px-4 py-2 rounded-lg">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-gray-800 bg-opacity-50 backdrop-blur-lg rounded-xl p-6 border border-gray-700">
              <h3 className="text-xl font-bold mb-4">Project Details</h3>
              <p className="text-gray-400 leading-relaxed">{project.details}</p>
            </div>
          </div>

          <div className="bg-gray-800 bg-opacity-50 backdrop-blur-lg rounded-xl p-8 border border-gray-700">
            <h3 className="text-2xl font-bold mb-4">About This Project</h3>
            <p className="text-gray-400 leading-relaxed mb-6">{project.details}</p>
            <p className="text-gray-400 leading-relaxed">
              Ce projet démontre mes compétences en {project.technologies.join(', ')} et ma capacité 
              à créer des solutions complètes et fonctionnelles.
            </p>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}