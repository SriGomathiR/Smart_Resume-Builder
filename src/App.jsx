import React, { useState } from 'react';
import { AuthProvider } from './contexts/AuthContext';
import { ThemeProvider } from './contexts/ThemeContext';
import AuthContainer from './components/Auth/AuthContainer';
import Dashboard from './components/Dashboard/Dashboard';
import TemplateSelection from './components/Templates/TemplateSelection';
import ResumeBuilder from './components/ResumeBuilder/ResumeBuilder';
import ThemeToggle from './components/UI/ThemeToggle';
import './App.css';

function App() {
  const [currentView, setCurrentView] = useState('auth');
  const [selectedTemplate, setSelectedTemplate] = useState('modern');
  const [editingResumeId, setEditingResumeId] = useState(null);

  const handleViewChange = (view, options = {}) => {
    setCurrentView(view);
    if (options.template) setSelectedTemplate(options.template);
    if (options.resumeId !== undefined) setEditingResumeId(options.resumeId);
  };

  return (
    <ThemeProvider>
      <AuthProvider>
        <div className="app">
          <ThemeToggle />
          
          {currentView === 'auth' && (
            <AuthContainer onSuccess={() => handleViewChange('dashboard')} />
          )}
          
          {currentView === 'dashboard' && (
            <Dashboard 
              onNewResume={() => handleViewChange('templates')}
              onEditResume={(resumeId) => handleViewChange('builder', { resumeId })}
              onLogout={() => handleViewChange('auth')}
            />
          )}
          
          {currentView === 'templates' && (
            <TemplateSelection
              onSelectTemplate={(template) => handleViewChange('builder', { template })}
              onBackToDashboard={() => handleViewChange('dashboard')}
            />
          )}
          
          {currentView === 'builder' && (
            <ResumeBuilder
              template={selectedTemplate}
              editingResumeId={editingResumeId}
              onBackToDashboard={() => handleViewChange('dashboard')}
              onBackToTemplates={() => handleViewChange('templates')}
            />
          )}
        </div>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;