
import React from 'react';
import { ChevronRight, Code, Database, BarChart3, Layout, Server, Mail, Linkedin } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import Footer from '../components/Footer';

export default function Home({ setCurrentPage, setSelectedProject }) {
  return (
    <div className="min-h-screen text-white" style={{background: 'linear-gradient(135deg, #0a192f 0%, #112240 100%)'}}>
      <div className="pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-6">
          {/* Hero Section */}
          <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[80vh]">
            <div>
              <p className="text-blue-400 text-sm tracking-widest mb-4">{portfolioData.title}</p>
              <h1 className="text-5xl lg:text-6xl font-bold mb-6">
                Hi! I'M RANYA<br/>
                <span className="text-blue-400">{portfolioData.subtitle}</span>
              </h1>
              <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                {portfolioData.description}
              </p>
              <div className="flex flex-wrap gap-4">
                <button 
                  onClick={() => setCurrentPage('projects')}
                  className="px-8 py-3 bg-blue-500 text-white rounded-full hover:bg-blue-600 transition flex items-center gap-2"
                >
                  SEE MY WORK <ChevronRight className="w-5 h-5" />
                </button>
                <div className="flex gap-3">
                  <a href={portfolioData.linkedin} target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-pink-500 flex items-center justify-center hover:bg-pink-600 transition">
                    <Linkedin className="w-5 h-5" />
                  </a>
                  <a href={`mailto:${portfolioData.email}`} className="w-12 h-12 rounded-full bg-blue-400 flex items-center justify-center hover:bg-blue-500 transition">
                    <Mail className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="absolute inset-0 bg-blue-500 rounded-full blur-3xl opacity-20"></div>
              <div className="relative bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl p-8 border border-gray-700">
                <div className="aspect-square bg-gray-700 rounded-2xl flex items-center justify-center text-6xl">
                  👩‍💻
                </div>
              </div>
            </div>
          </div>

          {/* Skills Section */}
          <div className="mt-20 grid grid-cols-2 md:grid-cols-5 gap-6">
            {[
              { icon: Database, label: "SQL & Databases" },
              { icon: Code, label: "Python & Java" },
              { icon: BarChart3, label: "Power BI" },
              { icon: Layout, label: "Web Dev" },
              { icon: Server, label: "Full Stack" }
            ].map((item, idx) => (
              <div key={idx} className="bg-gray-800 bg-opacity-50 backdrop-blur-lg rounded-xl p-6 border border-gray-700 hover:border-blue-500 transition text-center">
                <item.icon className="w-8 h-8 text-blue-400 mx-auto mb-2" />
                <p className="text-sm text-gray-300">{item.label}</p>
              </div>
            ))}
          </div>

          {/* About Section */}
          <div className="mt-32 grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="absolute inset-0 bg-blue-500 rounded-full blur-3xl opacity-10"></div>
              <div className="relative bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl p-8 border border-gray-700">
                <div className="aspect-square bg-gray-700 rounded-2xl flex items-center justify-center text-6xl">
                  💼
                </div>
              </div>
            </div>

            <div>
              <p className="text-blue-400 text-sm tracking-widest mb-4">ABOUT ME</p>
              <h2 className="text-4xl font-bold mb-6">
                I AM AVAILABLE FOR <span className="text-blue-400">UI/UX DESIGN</span> & <span className="text-blue-400">DATA</span> PROJECTS
              </h2>
              <p className="text-gray-400 leading-relaxed mb-8">
                Étudiante passionnée à l'Institut Supérieur de Gestion de Bizerte, spécialisée en Business Intelligence. 
                Mon expertise couvre le développement Full Stack, l'analyse de données avec Power BI, et la création 
                d'applications décisionnelles.
              </p>

              <div className="grid grid-cols-3 gap-6 mb-8">
                <div className="text-center">
                  <div className="text-4xl font-bold text-blue-400 mb-2">{portfolioData.stats.projects}</div>
                  <div className="text-sm text-gray-400">Complete Project</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-blue-400 mb-2">{portfolioData.stats.experience}</div>
                  <div className="text-sm text-gray-400">Years Experience</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-blue-400 mb-2">{portfolioData.stats.achievements}</div>
                  <div className="text-sm text-gray-400">Award Winning</div>
                </div>
              </div>

              <button 
                onClick={() => setCurrentPage('contact')}
                className="px-8 py-3 bg-blue-500 text-white rounded-full hover:bg-blue-600 transition"
              >
                GET IN TOUCH
              </button>
            </div>
          </div>

          {/* Recent Projects */}
          <div className="mt-32">
            <p className="text-blue-400 text-sm tracking-widest mb-4 text-center">MY WORK</p>
            <h2 className="text-4xl font-bold mb-12 text-center">RECENT PROJECTS</h2>
            
            <div className="grid md:grid-cols-3 gap-8">
              {portfolioData.projects.slice(0, 3).map((project) => (
                <div 
                  key={project.id}
                  onClick={() => {
                    setSelectedProject(project);
                    setCurrentPage('project-detail');
                  }}
                  className="group cursor-pointer"
                >
                  <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl overflow-hidden border border-gray-700 hover:border-blue-500 transition">
                    <div className="aspect-video bg-gray-700 flex items-center justify-center text-4xl">
                      💻
                    </div>
                    <div className="p-6">
                      <h3 className="text-xl font-bold mb-2 group-hover:text-blue-400 transition">{project.title}</h3>
                      <p className="text-gray-400 text-sm mb-4">{project.category}</p>
                      <div className="flex items-center text-blue-400 text-sm font-medium">
                        View Project <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition" />
                      </div>
                    </div>
                  </div>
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