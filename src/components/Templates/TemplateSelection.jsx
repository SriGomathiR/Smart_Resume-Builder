import React from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useTheme } from '../../contexts/ThemeContext';
import TemplateCard from './TemplateCard';

const TemplateSelection = ({ onSelectTemplate, onBackToDashboard }) => {
  const { currentUser, logout } = useAuth();
  const { isDarkTheme } = useTheme();

  const templates = [
    {
      id: 'modern',
      name: 'Modern Professional',
      description: 'Clean, minimalist design perfect for tech and creative roles',
      badge: 'Most Popular',
      badgeClass: ''
    },
    {
      id: 'classic',
      name: 'Classic Business',
      description: 'Traditional format ideal for corporate and business positions',
      badge: 'Professional',
      badgeClass: 'classic-badge'
    },
    {
      id: 'creative',
      name: 'Creative Sidebar',
      description: 'Eye-catching design with sidebar layout for creative professionals',
      badge: 'Creative',
      badgeClass: 'creative-badge'
    },
    {
      id: 'executive',
      name: 'Executive Elite',
      description: 'Sophisticated design for senior management and executive roles',
      badge: 'Executive',
      badgeClass: 'executive-badge'
    }
  ];

  const handleLogout = () => {
    logout();
  };

  return (
    <div className={`template-container ${isDarkTheme ? 'dark-theme' : ''}`}>
      <div className="template-header">
        <div className="header-content">
          <div>
            <button onClick={onBackToDashboard} className="back-btn">
              ← Dashboard
            </button>
            <h1>🎨 Choose Your Template</h1>
            <p>Select a professional template that matches your style</p>
          </div>
          <div className="user-info">
            <span>Welcome, {currentUser?.name}!</span>
            <button onClick={handleLogout} className="logout-btn">Logout</button>
          </div>
        </div>
      </div>
      
      <div className="templates-grid">
        {templates.map(template => (
          <TemplateCard
            key={template.id}
            template={template}
            onSelect={() => onSelectTemplate(template.id)}
          />
        ))}
      </div>
    </div>
  );
};

export default TemplateSelection;