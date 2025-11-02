import React from 'react';
import Footer from '../components/Footer';

export default function ProjectDetail({ project, setCurrentPage }) {
  if (!project) return null;

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="pt-32 pb-12">
        <div className="max-w-5xl mx-auto px-6">
          <button 
            onClick={() => setCurrentPage('projects')}
            className="mb-8 text-purple-400 hover:text-yellow-400 transition"
          >
            ← Back to Projects
          </button>

          <div className="bg-gradient-to-br from-indigo-900 to-purple-900 rounded-3xl p-8 border border-purple-600">
            <span className="text-purple-300 text-sm">{project.category}</span>
            <h1 className="text-4xl font-bold mt-2 mb-4">{project.title}</h1>
            <p className="text-gray-300 mb-8">{project.fullDescription}</p>

            {/* ✅ MODIFIÉ : Image réelle au lieu de l'emoji */}
            <div className="aspect-video bg-gray-800 rounded-2xl overflow-hidden mb-8">
              <img 
                src={project.image} 
                alt={project.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-xl font-bold mb-4 text-yellow-400">Technologies Used</h3>
                <div className="flex flex-wrap gap-3">
                  {project.technologies.map((tech, idx) => (
                    <span key={idx} className="bg-purple-700 px-4 py-2 rounded-lg">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold mb-4 text-yellow-400">Category</h3>
                <p className="text-gray-300">{project.category}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}