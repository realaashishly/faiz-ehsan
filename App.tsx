import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { HashRouter } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import ProjectList from './components/ProjectList';
import ProjectDetail from './components/ProjectDetail';
import { PROJECTS } from './constants';
import { Project, ViewState } from './types';

const App: React.FC = () => {
  const [viewState, setViewState] = useState<ViewState>('list');
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const handleProjectSelect = (project: Project) => {
    setActiveProject(project);
    setViewState('detail');
  };

  const handleBackToList = () => {
    setViewState('list');
    setTimeout(() => setActiveProject(null), 500);
  };

  return (
    <HashRouter>
      <div className="min-h-screen bg-forest-800 text-cream relative selection:bg-cream selection:text-forest-800">
        <Header 
            currentProject={activeProject} 
            onLogoClick={handleBackToList}
            viewState={viewState}
        />
        
        <main className="relative z-10">
          <AnimatePresence mode='wait'>
            {viewState === 'list' ? (
              <ProjectList 
                key="list" 
                projects={PROJECTS} 
                onProjectSelect={handleProjectSelect} 
              />
            ) : (
              activeProject && (
                <ProjectDetail 
                    key="detail" 
                    project={activeProject} 
                />
              )
            )}
          </AnimatePresence>
        </main>
        
        {/* Footer is only visible in detail view or at the very bottom of list if we decide to scroll that far, but typically list handles its own 'footer' area */}
        {viewState === 'detail' && <Footer />}
      </div>
    </HashRouter>
  );
};

export default App;