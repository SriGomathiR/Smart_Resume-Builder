import React from 'react';

const StatsGrid = ({ resumes }) => {
  const now = new Date();
  const oneWeekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
  
  const recentlyUpdated = resumes.filter(resume => 
    new Date(resume.updatedAt) > oneWeekAgo
  ).length;
  
  const templatesUsed = new Set(resumes.map(resume => resume.template)).size;
  const totalDownloads = resumes.reduce((sum, resume) => sum + (resume.downloads || 0), 0);

  const stats = [
    { icon: '📄', number: resumes.length, label: 'Total Resumes' },
    { icon: '🔄', number: recentlyUpdated, label: 'Recently Updated' },
    { icon: '🎨', number: templatesUsed, label: 'Templates Used' },
    { icon: '⬇️', number: totalDownloads, label: 'Total Downloads' }
  ];

  return (
    <div className="stats-grid">
      {stats.map((stat, index) => (
        <div key={index} className="stat-card">
          <div className="stat-icon">{stat.icon}</div>
          <div className="stat-content">
            <div className="stat-number">{stat.number}</div>
            <div className="stat-label">{stat.label}</div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default StatsGrid;

