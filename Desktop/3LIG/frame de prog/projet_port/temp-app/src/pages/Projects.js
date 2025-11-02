import React, { useState } from 'react';
import { portfolioData } from '../data/portfolioData';
import ProjectCard from '../components/ProjectCard';
import Footer from '../components/Footer';

export default function Projects({ setCurrentPage, setSelectedProject }) {
  const [filterCategory, setFilterCategory] = useState('all');
  
  const categories = ['all', ...new Set(portfolioData.projects.map(p => p.category))];
  const filteredProjects = filterCategory === 'all' 
    ? portfolioData.projects 
    : portfolioData.projects.filter(p => p.category === filterCategory);

  return (
    <div className="min-h-screen text-white" style={{background: 'linear-gradient(135deg, #0a192f 0%, #112240 100%)'}}>
      <div className="pt-32 pb-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <p className="text-blue-400 text-sm tracking-widest mb-4">MY PORTFOLIO</p>
            <h1 className="text-5xl font-bold mb-6">ALL PROJECTS</h1>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Découvrez mes réalisations en développement web, data science et business intelligence
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setFilterCategory(cat)}
                className={`px-6 py-2 rounded-full transition ${
                  filterCategory === cat 
                    ? 'bg-blue-500 text-white' 
                    : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                }`}
              >
                {cat === 'all' ? 'All Projects' : cat}
              </button>
            ))}
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onClick={() => {
                  setSelectedProject(project);
                  setCurrentPage('project-detail');
                }}
              />
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}