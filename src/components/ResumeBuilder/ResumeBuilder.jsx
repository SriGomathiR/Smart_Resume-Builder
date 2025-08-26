import React, { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useTheme } from '../../contexts/ThemeContext';
import ResumeForm from './ResumeForm';
import ResumePreview from './ResumePreview';

const ResumeBuilder = ({ template, editingResumeId, onBackToDashboard, onBackToTemplates }) => {
  const { currentUser, logout } = useAuth();
  const { isDarkTheme } = useTheme();
  const [formData, setFormData] = useState({
    fullName: currentUser?.name || '',
    jobTitle: '',
    phone: '',
    email: currentUser?.email || '',
    location: '',
    linkedin: '',
    github: '',
    summary: '',
    techSkills: '',
    softSkills: '',
    education: [{ degree: '', school: '', year: '', grade: '' }],
    experience: [{ title: '', company: '', start: '', end: '', desc: '' }],
    projects: [{ name: '', duration: '', tech: '', desc: '' }]
  });

  useEffect(() => {
    if (editingResumeId) {
      loadResumeData();
    }
  }, [editingResumeId]);

  const loadResumeData = () => {
    const allResumes = JSON.parse(localStorage.getItem('userResumes') || '{}');
    const userResumes = allResumes[currentUser.id] || [];
    const resume = userResumes.find(r => r.id === editingResumeId);
    
    if (resume) {
      setFormData(resume.data);
    }
  };

  const handleFormChange = (newData) => {
    setFormData(newData);
    autoSaveResume(newData);
  };

  const autoSaveResume = (data) => {
    if (!currentUser) return;
    
    const resumeData = {
      id: editingResumeId || Date.now().toString(),
      template: template,
      data: data,
      createdAt: editingResumeId ? getExistingCreatedAt() : new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      downloads: editingResumeId ? getExistingDownloads() : 0
    };
    
    const allResumes = JSON.parse(localStorage.getItem('userResumes') || '{}');
    if (!allResumes[currentUser.id]) {
      allResumes[currentUser.id] = [];
    }
    
    const existingIndex = allResumes[currentUser.id].findIndex(r => r.id === resumeData.id);
    if (existingIndex >= 0) {
      allResumes[currentUser.id][existingIndex] = resumeData;
    } else {
      allResumes[currentUser.id].push(resumeData);
    }
    
    localStorage.setItem('userResumes', JSON.stringify(allResumes));
  };

  const getExistingCreatedAt = () => {
    const allResumes = JSON.parse(localStorage.getItem('userResumes') || '{}');
    const userResumes = allResumes[currentUser.id] || [];
    const existing = userResumes.find(r => r.id === editingResumeId);
    return existing?.createdAt || new Date().toISOString();
  };

  const getExistingDownloads = () => {
    const allResumes = JSON.parse(localStorage.getItem('userResumes') || '{}');
    const userResumes = allResumes[currentUser.id] || [];
    const existing = userResumes.find(r => r.id === editingResumeId);
    return existing?.downloads || 0;
  };

  const handleLogout = () => {
    logout();
  };

  return (
    <div className={`resume-container ${isDarkTheme ? 'dark-theme' : ''}`}>
      <div className="resume-header">
        <div className="header-content">
          <div>
            <h1>🚀 Smart Resume Builder</h1>
            <p>Create your professional resume in minutes</p>
          </div>
          <div className="user-info">
            <button onClick={onBackToDashboard} className="back-btn">← Dashboard</button>
            <button onClick={onBackToTemplates} className="back-btn">← Choose Template</button>
            <span>Welcome, {currentUser?.name}!</span>
            <button onClick={handleLogout} className="logout-btn">Logout</button>
          </div>
        </div>
      </div>

      <div className="resume-main">
        <ResumeForm 
          formData={formData}
          onChange={handleFormChange}
        />
        <ResumePreview 
          formData={formData}
          template={template}
        />
      </div>
    </div>
  );
};

export default ResumeBuilder;