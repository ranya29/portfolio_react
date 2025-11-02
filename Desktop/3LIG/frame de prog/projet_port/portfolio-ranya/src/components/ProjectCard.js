import React from 'react';
import { ChevronRight } from 'lucide-react';

export default function ProjectCard({ project, onClick }) {
  return (
    <div 
      onClick={onClick}
      className="group cursor-pointer"
    >
      <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl overflow-hidden border border-gray-700 hover:border-blue-500 transition transform hover:-translate-y-2">
        <div className="aspect-video bg-gray-700 flex items-center justify-center text-5xl">
          💻
        </div>
        <div className="p-6">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs text-blue-400 bg-blue-400 bg-opacity-10 px-3 py-1 rounded-full">
              {project.category}
            </span>
            <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center group-hover:scale-110 transition">
              <ChevronRight className="w-5 h-5" />
            </div>
          </div>
          <h3 className="text-xl font-bold mb-2 group-hover:text-blue-400 transition">{project.title}</h3>
          <p className="text-gray-400 text-sm mb-4 line-clamp-2">{project.description}</p>
          <div className="flex flex-wrap gap-2">
            {project.technologies.slice(0, 3).map((tech, idx) => (
              <span key={idx} className="text-xs bg-gray-700 px-2 py-1 rounded">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}