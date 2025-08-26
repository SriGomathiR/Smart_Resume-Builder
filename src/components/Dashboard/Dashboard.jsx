import React, { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useTheme } from '../../contexts/ThemeContext';
import StatsGrid from './StatsGrid';
import DashboardControls from './DashboardControls';
import ResumesGrid from './ResumesGrid';

const Dashboard = ({ onNewResume, onEditResume, onLogout }) => {
  const { currentUser, logout } = useAuth();
  const { isDarkTheme } = useTheme();
  const [resumes, setResumes] = useState([]);
  const [filteredResumes, setFilteredResumes] = useState([]);
  const [filters, setFilters] = useState({
    search: '',
    template: '',
    sort: 'newest'
  });

  useEffect(() => {
    loadResumes();
  }, [currentUser]);

  useEffect(() => {
    applyFilters();
  }, [resumes, filters]);

  const loadResumes = () => {
    if (!currentUser) return;
    
    const allResumes = JSON.parse(localStorage.getItem('userResumes') || '{}');
    const userResumes = allResumes[currentUser.id] || [];
    setResumes(userResumes);
  };

  const applyFilters = () => {
    let filtered = [...resumes];
    
    // Search filter
    if (filters.search) {
      const searchTerm = filters.search.toLowerCase();
      filtered = filtered.filter(resume => 
        (resume.data.fullName || '').toLowerCase().includes(searchTerm) ||
        (resume.data.jobTitle || '').toLowerCase().includes(searchTerm)
      );
    }
    
    // Template filter
    if (filters.template) {
      filtered = filtered.filter(resume => resume.template === filters.template);
    }
    
    // Sort
    filtered.sort((a, b) => {
      switch (filters.sort) {
        case 'newest':
          return new Date(b.createdAt) - new Date(a.createdAt);
        case 'oldest':
          return new Date(a.createdAt) - new Date(b.createdAt);
        case 'name':
          return (a.data.fullName || '').localeCompare(b.data.fullName || '');
        case 'template':
          return a.template.localeCompare(b.template);
        case 'updated':
          return new Date(b.updatedAt) - new Date(a.updatedAt);
        default:
          return 0;
      }
    });
    
    setFilteredResumes(filtered);
  };

  const handleLogout = () => {
    logout();
    onLogout();
  };

  const handleDeleteResume = (resumeId) => {
    if (!window.confirm('Are you sure you want to delete this resume? This action cannot be undone.')) {
      return;
    }
    
    const allResumes = JSON.parse(localStorage.getItem('userResumes') || '{}');
    if (allResumes[currentUser.id]) {
      allResumes[currentUser.id] = allResumes[currentUser.id].filter(r => r.id !== resumeId);
      localStorage.setItem('userResumes', JSON.stringify(allResumes));
    }
    
    loadResumes();
  };

  return (
    <div className={`dashboard-container ${isDarkTheme ? 'dark-theme' : ''}`}>
      <div className="dashboard-header">
        <div className="header-content">
          <div>
            <h1>📊 Resume Dashboard</h1>
            <p>Manage all your professional resumes in one place</p>
          </div>
          <div className="user-info">
            <span>Welcome, {currentUser?.name}!</span>
            <button onClick={handleLogout} className="logout-btn">Logout</button>
          </div>
        </div>
      </div>

      <div className="dashboard-main">
        <StatsGrid resumes={resumes} />
        
        <DashboardControls
          filters={filters}
          onFiltersChange={setFilters}
          resumeCount={filteredResumes.length}
          onNewResume={onNewResume}
        />
        
        <ResumesGrid
          resumes={filteredResumes}
          onEditResume={onEditResume}
          onDeleteResume={handleDeleteResume}
          onNewResume={onNewResume}
        />
      </div>
    </div>
  );
};

export default Dashboard;